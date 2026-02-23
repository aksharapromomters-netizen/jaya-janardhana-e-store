import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, CreditCard, Banknote, Loader2 } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { useCart } from '@/lib/cart';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { orderService } from '@/services/orderService';
import { toast } from 'sonner';
import { z } from 'zod';

const checkoutSchema = z.object({
  name: z.string().min(2, 'Name is required').max(100),
  email: z.string().email('Valid email is required'),
  phone: z.string().regex(/^[0-9]{10}$/, 'Valid 10-digit phone number is required'),
  address: z.string().min(10, 'Full address is required').max(500),
  city: z.string().min(2, 'City is required').max(100),
  state: z.string().min(2, 'State is required').max(100),
  pincode: z.string().regex(/^[0-9]{6}$/, 'Valid 6-digit pincode is required'),
  notes: z.string().max(500).optional(),
  paymentMethod: z.enum(['cod', 'online']),
});

export default function Checkout() {
  const navigate = useNavigate();
  const { items, getTotal, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    notes: '',
    paymentMethod: 'cod' as 'cod' | 'online',
  });

  // PAYMENT GATEWAY INTEGRATION
  const startOnlinePayment = async (formData: any, amount: number): Promise<boolean> => {
    return new Promise(async (resolve) => {
      try {
        // Step 1: Create order from Netlify function
        const orderResponse = await fetch("/.netlify/functions/create-order", {
          method: "POST",
          body: JSON.stringify({ amount: amount * 100 }) // Convert to paise
        });

        const order = await orderResponse.json();

        const options = {
          key: import.meta.env.VITE_RAZORPAY_KEY_ID,
          amount: order.amount,
          currency: order.currency,
          order_id: order.id,
          name: "Jaya Janardhana",
          description: "Order Payment",
          handler: async function (response: any) {
            // Step 2: Verify payment server-side
            const verifyResponse = await fetch("/.netlify/functions/verify-order-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(response),
            });

            const result = await verifyResponse.json();

            if (result.success) {
              resolve(true);
            } else {
              resolve(false);
            }
          },
          theme: {
            color: "#6B1F1F"
          }
        };

        const rzp = new (window as any).Razorpay(options);
        rzp.on('payment.failed', function (response: any) {
          console.error("Payment failed", response.error);
          resolve(false);
        });
        rzp.open();
      } catch (error) {
        console.error("Error starting payment", error);
        resolve(false);
      }
    });
  };

  const total = getTotal();
  const shipping = total >= 500 ? 0 : 50;
  const grandTotal = total + shipping;

  const handleChange = (field: string, value: string) => {
    setForm({ ...form, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = checkoutSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        fieldErrors[issue.path[0]] = issue.message;
      });
      setErrors(fieldErrors);
      toast.error("Please fill in all required fields correctly.");
      return;
    }

    if (items.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    setLoading(true);

    try {
      // Check if any item is a custom kit
      const hasCustomKit = items.some((item) => item.isCustomKit);

      // Handle different payment methods
      if (form.paymentMethod === 'online') {
        // PAYMENT GATEWAY PLACEHOLDER
        // This will be replaced with actual Razorpay integration later
        const paymentSuccess = await startOnlinePayment(form, grandTotal);

        if (paymentSuccess) {
          // Prepare order data
          const orderData = {
            customer_name: form.name,
            customer_email: form.email,
            customer_phone: form.phone,
            shipping_address: form.address,
            city: form.city,
            state: form.state,
            pincode: form.pincode,
            total_amount: grandTotal,
            is_custom_kit: hasCustomKit,
            payment_method: form.paymentMethod,
            notes: form.notes || null,
          };

          // Prepare order items
          const orderItems = items.map((item) => ({
            product_id: item.isCustomKit ? null : item.productId,
            quantity: item.quantity,
            price: item.price,
            name: item.isCustomKit
              ? `Custom Kit: ${item.kitItems?.map(k => `${k.name}×${k.quantity}`).join(', ')} `
              : item.name,
            image_url: item.imageUrl || '',
          }));

          // Create order using service layer
          const order = await orderService.createOrder(orderData, orderItems);

          clearCart();
          navigate(`/order-success?id=${order.id}`);
        } else {
          toast.error('Payment failed. Please try again.');
        }
      } else {
        // For COD, create order immediately
        // Prepare order data
        const orderData = {
          customer_name: form.name,
          customer_email: form.email,
          customer_phone: form.phone,
          shipping_address: form.address,
          city: form.city,
          state: form.state,
          pincode: form.pincode,
          total_amount: grandTotal,
          is_custom_kit: hasCustomKit,
          payment_method: form.paymentMethod,
          notes: form.notes || null,
        };

        // Prepare order items
        const orderItems = items.map((item) => ({
          product_id: item.isCustomKit ? null : item.productId,
          quantity: item.quantity,
          price: item.price,
          name: item.isCustomKit
            ? `Custom Kit: ${item.kitItems?.map(k => `${k.name}×${k.quantity}`).join(', ')} `
            : item.name,
          image_url: item.imageUrl || '',
        }));

        // Create order using service layer
        const order = await orderService.createOrder(orderData, orderItems);

        clearCart();
        navigate(`/order-success?id=${order.id}`);
      }
    } catch (error) {
      console.error('Checkout error:', error);
      toast.error(error instanceof Error ? error.message : 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-16 text-center">
          <span className="text-6xl mb-4 block">🛒</span>
          <h1 className="font-display text-2xl font-bold text-foreground mb-4">
            Your Cart is Empty
          </h1>
          <Link to="/products">
            <Button className="btn-gold">Browse Products</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <Link
          to="/cart"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Cart
        </Link>

        <h1 className="font-display text-3xl font-bold text-foreground mb-8">
          Checkout
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Personal Details */}
              <div className="card-temple p-6">
                <h2 className="font-display text-xl font-semibold text-foreground mb-6">
                  Contact Information
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      className={errors.name ? 'border-destructive' : ''}
                    />
                    {errors.name && <p className="text-sm text-destructive mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className={errors.email ? 'border-destructive' : ''}
                    />
                    {errors.email && <p className="text-sm text-destructive mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone *</Label>
                    <Input
                      id="phone"
                      value={form.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="10-digit number"
                      className={errors.phone ? 'border-destructive' : ''}
                    />
                    {errors.phone && <p className="text-sm text-destructive mt-1">{errors.phone}</p>}
                  </div>
                </div>
              </div>

              {/* Shipping */}
              <div className="card-temple p-6">
                <h2 className="font-display text-xl font-semibold text-foreground mb-6">
                  Shipping Address
                </h2>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="address">Address *</Label>
                    <Textarea
                      id="address"
                      value={form.address}
                      onChange={(e) => handleChange('address', e.target.value)}
                      placeholder="House no, Street, Landmark"
                      className={errors.address ? 'border-destructive' : ''}
                    />
                    {errors.address && <p className="text-sm text-destructive mt-1">{errors.address}</p>}
                  </div>
                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="city">City *</Label>
                      <Input
                        id="city"
                        value={form.city}
                        onChange={(e) => handleChange('city', e.target.value)}
                        className={errors.city ? 'border-destructive' : ''}
                      />
                      {errors.city && <p className="text-sm text-destructive mt-1">{errors.city}</p>}
                    </div>
                    <div>
                      <Label htmlFor="state">State *</Label>
                      <Input
                        id="state"
                        value={form.state}
                        onChange={(e) => handleChange('state', e.target.value)}
                        className={errors.state ? 'border-destructive' : ''}
                      />
                      {errors.state && <p className="text-sm text-destructive mt-1">{errors.state}</p>}
                    </div>
                    <div>
                      <Label htmlFor="pincode">Pincode *</Label>
                      <Input
                        id="pincode"
                        value={form.pincode}
                        onChange={(e) => handleChange('pincode', e.target.value)}
                        placeholder="6-digit"
                        className={errors.pincode ? 'border-destructive' : ''}
                      />
                      {errors.pincode && <p className="text-sm text-destructive mt-1">{errors.pincode}</p>}
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="notes">Order Notes (Optional)</Label>
                    <Textarea
                      id="notes"
                      value={form.notes}
                      onChange={(e) => handleChange('notes', e.target.value)}
                      placeholder="Any special instructions..."
                    />
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="card-temple p-6">
                <h2 className="font-display text-xl font-semibold text-foreground mb-6">
                  Payment Method
                </h2>
                <RadioGroup
                  value={form.paymentMethod}
                  onValueChange={(v) => handleChange('paymentMethod', v)}
                  className="space-y-3"
                >
                  <div className="flex items-center space-x-3 p-4 border border-border rounded-lg hover:border-primary transition-colors cursor-pointer">
                    <RadioGroupItem value="cod" id="cod" />
                    <Label htmlFor="cod" className="flex items-center gap-3 cursor-pointer flex-1">
                      <Banknote className="h-5 w-5 text-secondary" />
                      <div>
                        <p className="font-medium">Cash on Delivery</p>
                        <p className="text-sm text-muted-foreground">Pay when you receive</p>
                      </div>
                    </Label>
                  </div>

                  <div className="flex items-center space-x-3 p-4 border border-border rounded-lg hover:border-primary transition-colors cursor-pointer">
                    <RadioGroupItem value="online" id="online" />
                    <Label htmlFor="online" className="flex items-center gap-3 cursor-pointer flex-1">
                      <CreditCard className="h-5 w-5 text-secondary" />
                      <div>
                        <p className="font-medium">Online Payment (UPI / Card / Netbanking)</p>
                        <p className="text-sm text-muted-foreground">Secure payment gateway (Coming soon)</p>
                      </div>
                    </Label>
                  </div>
                </RadioGroup>
              </div>
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="card-temple p-6 sticky top-24">
                <h2 className="font-display text-xl font-bold text-foreground mb-6">
                  Order Summary
                </h2>

                <div className="space-y-3 mb-6 max-h-48 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-muted-foreground truncate pr-2">
                        {item.name} × {item.quantity}
                      </span>
                      <span className="font-medium flex-shrink-0">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 border-t border-border pt-4 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">₹{total.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-medium">
                      {shipping === 0 ? 'Free' : `₹${shipping}`}
                    </span>
                  </div>
                  <div className="border-t border-border pt-3 flex justify-between">
                    <span className="font-semibold text-foreground">Total</span>
                    <span className="font-display text-xl font-bold text-primary">
                      ₹{grandTotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full btn-gold"
                  size="lg"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                      Placing Order...
                    </>
                  ) : (
                    'Place Order'
                  )}
                </Button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </Layout>
  );
}
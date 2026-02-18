import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { AdminLayout } from '@/components/admin/AdminLayout'; // Import AdminLayout
import { subscriptionService } from '@/services/subscriptionService';
import { orderService, OrderData, OrderItem } from '@/services/orderService';
import { productService } from '@/services/productService';
import { useToast } from '@/hooks/use-toast';

interface Subscription {
  id: string;
  customer_name: string;
  user_email: string;
  user_phone: string;
  shipping_address: string;
  city: string;
  state: string;
  pincode: string;
  plan_name: string;
  amount: number;
  interval: string;
  status: string;
  start_date: string;
  next_delivery_date: string;
  created_at: string;
}

interface SubscriptionKitItem {
  id: string;
  subscription_id: string;
  product_id: string;
  quantity: number;
  created_at: string;
}

interface Product {
  id: string;
  name: string;
  price: number;
  image_url: string | null;
}

export default function AdminSubscriptions() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    loadSubscriptions();
  }, []);

  const loadSubscriptions = async () => {
    try {
      const subs = await subscriptionService.getSubscriptions();
      setSubscriptions(subs as unknown as Subscription[]);
    } catch (error) {
      console.error('Error loading subscriptions:', error);
      toast({
        title: "Error",
        description: "Failed to load subscriptions",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Function to update subscription status
  const updateSubscriptionStatus = async (subscriptionId: string, newStatus: string) => {
    try {
      await subscriptionService.updateSubscriptionStatus(subscriptionId, newStatus);
      toast({
        title: "Success",
        description: `Subscription status updated to ${newStatus}`,
      });
      // Reload subscriptions to reflect the updated status
      loadSubscriptions();
    } catch (error) {
      console.error(`Error updating subscription status to ${newStatus}:`, error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : `Failed to update subscription status to ${newStatus}`,
        variant: "destructive",
      });
    }
  };

  const handlePauseSubscription = async (subscription: Subscription) => {
    await updateSubscriptionStatus(subscription.id, 'paused');
  };

  const handleResumeSubscription = async (subscription: Subscription) => {
    await updateSubscriptionStatus(subscription.id, 'active');
  };

  const handleCancelSubscription = async (subscription: Subscription) => {
    await updateSubscriptionStatus(subscription.id, 'cancelled');
  };

  const handleCreateDeliveryOrder = async (subscription: Subscription) => {
    try {
      // Get the subscription kit items
      const kitItems = await subscriptionService.getSubscriptionKitItems(subscription.id);
      
      // Prepare order data using subscription data
      const orderData: OrderData = {
        customer_name: subscription.customer_name,
        customer_email: subscription.user_email, // Map user_email to customer_email for order
        customer_phone: subscription.user_phone, // Map user_phone to customer_phone for order
        shipping_address: subscription.shipping_address,
        city: subscription.city,
        state: subscription.state,
        pincode: subscription.pincode,
        total_amount: subscription.amount,
        payment_method: 'subscription',
        notes: `Delivery order for subscription ${subscription.id}`
      };

      // Prepare order items from subscription kit items with product details
      const orderItemsPromises = kitItems.map(async (kitItem) => {
        // Fetch product details for each kit item
        const product = await productService.getProductById(kitItem.product_id);
        
        const orderItem: OrderItem = {
          product_id: kitItem.product_id,
          quantity: kitItem.quantity,
          price: product.price,
          name: product.name,
          image_url: product.image_url || ''
        };
        
        return orderItem;
      });

      const orderItems = await Promise.all(orderItemsPromises);

      // Create the order using the order service
      const orderResponse = await orderService.createOrder(orderData, orderItems);
      
      // Calculate new next delivery date (+30 days from current)
      const currentDate = new Date(subscription.next_delivery_date);
      const nextDeliveryDate = new Date(currentDate);
      nextDeliveryDate.setDate(currentDate.getDate() + 30);
      
      // Update the subscription's next delivery date
      await subscriptionService.updateNextDeliveryDate(
        subscription.id, 
        nextDeliveryDate.toISOString().split('T')[0] // Format as YYYY-MM-DD
      );
      
      toast({
        title: "Success",
        description: `Delivery order #${orderResponse.id} created successfully`,
      });
      
      // Reload subscriptions to reflect the updated next delivery date
      loadSubscriptions();
    } catch (error) {
      console.error('Error creating delivery order:', error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to create delivery order",
        variant: "destructive",
      });
    }
  };

  // Format date for display
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN');
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="container mx-auto py-6">
          <Card>
            <CardHeader>
              <CardTitle>Subscriptions</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Loading subscriptions...</p>
            </CardContent>
          </Card>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="container mx-auto py-6">
        <Card>
          <CardHeader>
            <CardTitle>Subscriptions</CardTitle>
          </CardHeader>
          <CardContent>
            {subscriptions.length === 0 ? (
              <p>No subscriptions found.</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User Email</TableHead>
                    <TableHead>User Phone</TableHead>
                    <TableHead>Plan Name</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Start Date</TableHead>
                    <TableHead>Next Delivery</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {subscriptions.map((subscription) => (
                    <TableRow key={subscription.id}>
                      <TableCell className="font-medium">{subscription.user_email}</TableCell>
                      <TableCell>{subscription.user_phone}</TableCell>
                      <TableCell>{subscription.plan_name}</TableCell>
                      <TableCell>₹{subscription.amount}</TableCell>
                      <TableCell>
                        <Badge 
                          variant={subscription.status === 'active' ? 'default' : 'secondary'}
                          className={
                            subscription.status === 'active' ? 'bg-green-500' : 
                            subscription.status === 'paused' ? 'bg-yellow-500' : 
                            subscription.status === 'cancelled' ? 'bg-red-500' : 'bg-gray-500'
                          }
                        >
                          {subscription.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{formatDate(subscription.start_date)}</TableCell>
                      <TableCell>{formatDate(subscription.next_delivery_date)}</TableCell>
                      <TableCell>
                        <div className="flex flex-col space-y-2">
                          <Button
                            onClick={() => handlePauseSubscription(subscription)}
                            disabled={subscription.status !== 'active'}
                            variant="outline"
                            size="sm"
                            className="text-orange-600 border-orange-600 hover:bg-orange-50"
                          >
                            Pause
                          </Button>
                          <Button
                            onClick={() => handleResumeSubscription(subscription)}
                            disabled={subscription.status !== 'paused'}
                            variant="outline"
                            size="sm"
                            className="text-green-600 border-green-600 hover:bg-green-50"
                          >
                            Resume
                          </Button>
                          <Button
                            onClick={() => handleCancelSubscription(subscription)}
                            disabled={subscription.status === 'cancelled'}
                            variant="outline"
                            size="sm"
                            className="text-red-600 border-red-600 hover:bg-red-50"
                          >
                            Cancel
                          </Button>
                          <Button
                            onClick={() => handleCreateDeliveryOrder(subscription)}
                            disabled={subscription.status !== 'active'}
                            variant="outline"
                            size="sm"
                          >
                            Create Delivery Order
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
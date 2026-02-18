import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle, Home, ShoppingBag } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';

export default function OrderSuccess() {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('id');

  return (
    <Layout>
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-lg mx-auto text-center">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>

          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Order Placed Successfully!
          </h1>

          <p className="text-muted-foreground mb-6">
            Thank you for your order. We've received your order and will process it shortly.
            {orderId && (
              <span className="block mt-2">
                Order ID: <strong className="text-foreground">{orderId.slice(0, 8).toUpperCase()}</strong>
              </span>
            )}
          </p>

          <div className="card-temple p-6 mb-8">
            <h3 className="font-display text-lg font-semibold text-foreground mb-4">
              What's Next?
            </h3>
            <ul className="text-left space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-secondary">📧</span>
                You'll receive an order confirmation email shortly
              </li>
              <li className="flex items-start gap-2">
                <span className="text-secondary">📦</span>
                We'll prepare and ship your items within 2-3 business days
              </li>
              <li className="flex items-start gap-2">
                <span className="text-secondary">🚚</span>
                Delivery typically takes 4-7 business days
              </li>
              <li className="flex items-start gap-2">
                <span className="text-secondary">📞</span>
                For any queries, contact us at +91 98765 43210
              </li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/">
              <Button variant="outline" className="w-full sm:w-auto">
                <Home className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <Link to="/products">
              <Button className="btn-gold w-full sm:w-auto">
                <ShoppingBag className="h-4 w-4 mr-2" />
                Continue Shopping
              </Button>
            </Link>
          </div>

          <p className="mt-12 text-xl">🙏 ॐ शान्तिः शान्तिः शान्तिः 🙏</p>
        </div>
      </div>
    </Layout>
  );
}

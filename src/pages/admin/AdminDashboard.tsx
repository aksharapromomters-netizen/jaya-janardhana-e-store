import { useQuery } from '@tanstack/react-query';
import { Package, ShoppingCart, TrendingUp, Clock } from 'lucide-react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { productService } from '@/services/productService';
import { orderService } from '@/services/orderService';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  const { data: stats } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: async () => {
      // Get all products to count them
      const allProducts = await productService.getAllProducts();
      const totalProducts = allProducts.length;
      
      // Get all orders
      const allOrders = await orderService.getOrders();
      const totalOrders = allOrders.length;
      const pendingOrders = allOrders.filter((o) => o.status === 'pending').length;
      const totalRevenue = allOrders.reduce((sum, o) => sum + (o.total_amount || 0), 0);
      
      // Get recent orders (last 5 by date)
      const recentOrders = allOrders
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        .slice(0, 5);

      return { totalProducts, totalOrders, pendingOrders, totalRevenue, recentOrders };
    },
  });

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Welcome to Jaya Janardhana Admin</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card-temple p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
              <Package className="h-6 w-6 text-secondary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Products</p>
              <p className="font-display text-2xl font-bold text-foreground">
                {stats?.totalProducts || 0}
              </p>
            </div>
          </div>
        </div>

        <div className="card-temple p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
              <ShoppingCart className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Orders</p>
              <p className="font-display text-2xl font-bold text-foreground">
                {stats?.totalOrders || 0}
              </p>
            </div>
          </div>
        </div>

        <div className="card-temple p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center">
              <Clock className="h-6 w-6 text-accent" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Pending</p>
              <p className="font-display text-2xl font-bold text-foreground">
                {stats?.pendingOrders || 0}
              </p>
            </div>
          </div>
        </div>

        <div className="card-temple p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Revenue</p>
              <p className="font-display text-2xl font-bold text-foreground">
                ₹{(stats?.totalRevenue || 0).toLocaleString('en-IN')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="card-temple p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-xl font-semibold text-foreground">Recent Orders</h2>
          <Link to="/admin/orders" className="text-sm text-primary hover:underline">
            View All →
          </Link>
        </div>

        {stats?.recentOrders && stats.recentOrders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Order ID</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Customer</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Amount</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentOrders.map((order: any) => (
                  <tr key={order.id} className="border-b border-border/50">
                    <td className="py-3 px-4 text-sm font-mono">
                      {order.id.slice(0, 8).toUpperCase()}
                    </td>
                    <td className="py-3 px-4 text-sm">{order.customer_name}</td>
                    <td className="py-3 px-4 text-sm font-medium">
                      ₹{order.total_amount?.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-medium rounded ${
                          order.status === 'delivered'
                            ? 'bg-green-100 text-green-700'
                            : order.status === 'shipped'
                            ? 'bg-blue-100 text-blue-700'
                            : order.status === 'cancelled'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-center text-muted-foreground py-8">No orders yet</p>
        )}
      </div>
    </AdminLayout>
  );
}

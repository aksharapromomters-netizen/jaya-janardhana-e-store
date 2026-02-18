import { supabase } from '@/integrations/supabase/client';

export interface OrderData {
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  shipping_address: string;
  city: string;
  state: string;
  pincode: string;
  total_amount: number;
  is_custom_kit?: boolean;
  payment_method?: string;
  notes?: string;
}

export interface OrderItem {
  product_id: string;
  quantity: number;
  price: number;
  name: string;
  image_url: string;
}

export interface OrderResponse {
  id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  shipping_address: string;
  city: string;
  state: string;
  pincode: string;
  total_amount: number;
  created_at: string;
  is_custom_kit?: boolean;
  payment_method?: string;
  notes?: string;
  status: string;
}

export interface OrderWithItems extends OrderResponse {
  order_items: OrderItemFromDB[];
}

// Database schema types
interface OrderItemFromDB {
  id: string;
  order_id: string;
  product_id: string | null;
  product_name: string;
  quantity: number;
  price: number;
  created_at: string;
}

interface OrderFromDB {
  id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  shipping_address: string;
  city: string;
  state: string;
  pincode: string;
  total_amount: number;
  created_at: string;
  is_custom_kit: boolean | null;
  payment_method: string;
  notes: string | null;
  status: string;
  updated_at: string;
}

// OrderService - Supabase implementation – replaceable later
export const orderService = {
  /**
   * Create a new order with order items
   */
  createOrder: async (
    orderData: OrderData,
    orderItems: OrderItem[]
  ): Promise<OrderResponse> => {
    // Insert the order
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        customer_name: orderData.customer_name,
        customer_email: orderData.customer_email,
        customer_phone: orderData.customer_phone,
        shipping_address: orderData.shipping_address,
        city: orderData.city,
        state: orderData.state,
        pincode: orderData.pincode,
        total_amount: orderData.total_amount,
        is_custom_kit: orderData.is_custom_kit || false,
        payment_method: orderData.payment_method || 'card',
        notes: orderData.notes || null,
        status: 'pending'
      })
      .select()
      .single();

    if (orderError) {
      throw new Error(`Failed to create order: ${orderError.message}`);
    }

    // Insert order items
    const orderItemsToInsert = orderItems.map(item => ({
      order_id: order.id,
      product_id: item.product_id,
      quantity: item.quantity,
      price: item.price,
      product_name: item.name,
    }));

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItemsToInsert);

    if (itemsError) {
      throw new Error(`Failed to create order items: ${itemsError.message}`);
    }

    return order as unknown as OrderResponse;
  },

  /**
   * Get all orders
   */
  getOrders: async () => {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data as unknown as OrderResponse[];
  },

  /**
   * Update order status
   */
  updateOrderStatus: async (orderId: string, status: string) => {
    const { error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', orderId);

    if (error) throw error;
  },

  /**
   * Get order by ID
   */
  getOrderById: async (orderId: string) => {
    const { data, error } = await supabase
      .from('orders')
      .select(`
        *,
        order_items (*)
      `)
      .eq('id', orderId)
      .single();

    if (error) throw error;
    return data as unknown as OrderWithItems;
  },

  /**
   * Get order items by order ID
   */
  getOrderItems: async (orderId: string) => {
    const { data, error } = await supabase
      .from('order_items')
      .select('*')
      .eq('order_id', orderId);

    if (error) throw error;
    return data as unknown as OrderItem[];
  }
};
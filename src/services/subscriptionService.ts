import { supabase } from '@/integrations/supabase/client';
import { productService } from './productService';

export interface SubscriptionData {
  customer_name: string;
  customer_email: string;  // Frontend still sends customer_email
  customer_phone: string;  // Frontend still sends customer_phone
  shipping_address: string;
  city: string;
  state: string;
  pincode: string;
}

export interface SubscriptionItem {
  product_id: string;
  quantity: number;
}

export interface SubscriptionResponse {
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

// Database schema types
interface SubscriptionFromDB {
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
  updated_at: string;
}

interface SubscriptionItemFromDB {
  id: string;
  subscription_id: string;
  product_id: string;
  quantity: number;
  created_at: string;
}

// SubscriptionService - Supabase implementation – replaceable later
export const subscriptionService = {
  /**
   * Create a new subscription with kit items
   */
  createSubscription: async (
    subscriptionData: SubscriptionData
  ): Promise<SubscriptionResponse> => {
    // Calculate next delivery date (current date + 30 days)
    const startDate = new Date();
    const nextDeliveryDate = new Date(startDate);
    nextDeliveryDate.setDate(startDate.getDate() + 30);

    // Insert the subscription with corrected column mappings
    const insertData = {
      user_email: subscriptionData.customer_email,  // Map customer_email to user_email
      user_phone: subscriptionData.customer_phone,  // Map customer_phone to user_phone
      shipping_address: subscriptionData.shipping_address,
      city: subscriptionData.city,
      state: subscriptionData.state,
      pincode: subscriptionData.pincode,
      plan_name: 'Monthly Pooja Kit',
      amount: 450,
      interval: 'monthly',
      status: 'active',
      start_date: startDate.toISOString().split('T')[0], // Format as YYYY-MM-DD
      next_delivery_date: nextDeliveryDate.toISOString().split('T')[0], // Format as YYYY-MM-DD
    };

    const { data: subscription, error: subscriptionError } = await supabase
      .from('subscriptions')
      .insert([insertData as any]) // Bypass type checking since actual DB may not have customer_name column
      .select()
      .single();

    if (subscriptionError) {
      throw new Error(`Failed to create subscription: ${subscriptionError.message}`);
    }

    // Fetch available products to use in the subscription kit
    // If we can't find specific products, we'll use any available products
    const { data: products, error: productsError } = await supabase
      .from('products')
      .select('id')
      .limit(4); // Limit to 4 products for the kit

    if (productsError) {
      console.warn('Failed to fetch products for subscription kit:', productsError);
      // If we can't fetch products, we'll use placeholder IDs and quantities
      // This is a fallback in case the database doesn't have products yet
    }

    // Define kit items based on available products or fallback to defaults
    let kitItems: SubscriptionItem[] = [];
    
    if (products && products.length > 0) {
      // Use available products
      kitItems = products.slice(0, 4).map((product, index) => ({
        product_id: product.id,
        quantity: index === 0 ? 2 : 1 // First item gets quantity 2, others get 1
      }));
    } else {
      // Fallback to placeholder product IDs (these will likely fail if products don't exist)
      // In a real scenario, you'd want to handle this differently
      kitItems = [
        { product_id: '1', quantity: 1 },
        { product_id: '2', quantity: 1 },
        { product_id: '3', quantity: 2 },
        { product_id: '4', quantity: 1 },
      ];
    }

    // Insert subscription kit items
    const kitItemsToInsert = kitItems.map(item => ({
      subscription_id: subscription.id,
      product_id: item.product_id,
      quantity: item.quantity,
    }));

    const { error: itemsError } = await supabase
      .from('subscription_kit_items')
      .insert(kitItemsToInsert);

    if (itemsError) {
      throw new Error(`Failed to create subscription kit items: ${itemsError.message}`);
    }

    return subscription as unknown as SubscriptionResponse;
  },

  /**
   * Get all subscriptions
   */
  getSubscriptions: async () => {
    const { data, error } = await supabase
      .from('subscriptions')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data as unknown as SubscriptionResponse[];
  },

  /**
   * Get subscription by ID
   */
  getSubscriptionById: async (subscriptionId: string) => {
    const { data, error } = await supabase
      .from('subscriptions')
      .select(`
        *,
        subscription_kit_items (*)
      `)
      .eq('id', subscriptionId)
      .single();

    if (error) throw error;
    return data as unknown as SubscriptionResponse & { subscription_kit_items: SubscriptionItemFromDB[] };
  },

  /**
   * Update subscription status
   */
  updateSubscriptionStatus: async (subscriptionId: string, status: string) => {
    const { error } = await supabase
      .from('subscriptions')
      .update({ status })
      .eq('id', subscriptionId);

    if (error) throw error;
  },

  /**
   * Update subscription next delivery date
   */
  updateNextDeliveryDate: async (subscriptionId: string, nextDeliveryDate: string) => {
    const { error } = await supabase
      .from('subscriptions')
      .update({ next_delivery_date: nextDeliveryDate })
      .eq('id', subscriptionId);

    if (error) throw error;
  },

  /**
   * Get subscription kit items by subscription ID
   */
  getSubscriptionKitItems: async (subscriptionId: string) => {
    const { data, error } = await supabase
      .from('subscription_kit_items')
      .select('*')
      .eq('subscription_id', subscriptionId);

    if (error) throw error;
    return data as unknown as SubscriptionItemFromDB[];
  }
};
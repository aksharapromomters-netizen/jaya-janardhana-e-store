import { supabase } from '@/integrations/supabase/client';
import { Database } from '@/integrations/supabase/types';

type Product = Database['public']['Tables']['products']['Row'];
type ProductInsert = Database['public']['Tables']['products']['Insert'];
type ProductUpdate = Database['public']['Tables']['products']['Update'];

// ProductService - Supabase implementation – replaceable later
export const productService = {
  /**
   * Get all products
   */
  getAllProducts: async (categoryId?: string) => {
    let query = supabase
      .from('products')
      .select('*')
      .eq('active', true)
      .order('featured', { ascending: false })
      .order('created_at', { ascending: false });

    if (categoryId) {
      query = query.eq('category_id', categoryId);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data as Product[];
  },

  /**
   * Get product by ID
   */
  getProductById: async (id: string) => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data as Product;
  },

  /**
   * Create a new product
   */
  createProduct: async (data: ProductInsert) => {
    const { error } = await supabase
      .from('products')
      .insert(data);

    if (error) throw error;
  },

  /**
   * Update an existing product
   */
  updateProduct: async (id: string, data: ProductUpdate) => {
    const { error } = await supabase
      .from('products')
      .update(data)
      .eq('id', id);

    if (error) throw error;
  },

  /**
   * Delete a product
   */
  deleteProduct: async (id: string) => {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }
};

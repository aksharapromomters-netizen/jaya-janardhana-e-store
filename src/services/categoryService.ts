import { supabase } from '@/integrations/supabase/client';
import { Database } from '@/integrations/supabase/types';

type Category = Database['public']['Tables']['categories']['Row'];
type CategoryInsert = Database['public']['Tables']['categories']['Insert'];

// CategoryService - Supabase implementation – replaceable later
export const categoryService = {
  /**
   * Get all categories
   */
  getCategories: async () => {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('name');

    if (error) throw error;
    return data as Category[];
  },

  /**
   * Create a new category
   */
  createCategory: async (data: CategoryInsert) => {
    const { error } = await supabase
      .from('categories')
      .insert(data);

    if (error) throw error;
  }
};

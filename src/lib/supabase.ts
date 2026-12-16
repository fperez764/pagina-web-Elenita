import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  db: { schema: 'tienda' },
});

export type Product = {
  id: string;
  slug: string;
  name_es: string;
  name_en: string;
  description_es: string;
  description_en: string;
  route: string;
  weight_kg: number;
  price_bs: number;
  price_usd: number;
  stock: number;
  images: string[] | null;
  featured: boolean;
  created_at: string;
};
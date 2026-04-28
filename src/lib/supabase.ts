import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database schema types (auto-generated from Supabase)
export type Database = {
  public: {
    Tables: {
      expenses: {
        Row: {
          id: string;
          title: string;
          amount: number;
          category: string;
          date: string;
          note: string | null;
          user_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          amount: number;
          category: string;
          date: string;
          note?: string | null;
          user_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          amount?: number;
          category?: string;
          date?: string;
          note?: string | null;
        };
      };
    };
  };
};

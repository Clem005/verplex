import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

// Null when the env vars are not set, so the site still runs without Supabase.
export const supabase: SupabaseClient | null =
  url && anonKey ? createClient(url, anonKey) : null;

export type Lead = {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  staff_count?: string;
  message?: string;
  consent: boolean;
  source: string;
};

export async function saveLead(lead: Lead): Promise<void> {
  if (!supabase) throw new Error('Supabase is not configured');
  const { error } = await supabase.from('leads').insert(lead);
  if (error) throw error;
}

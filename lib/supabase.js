import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured =
  !!url && !url.includes("YOUR-PROJECT") && !!anon && !anon.includes("YOUR-PUBLIC");

/* Server / generic client (anon key — used for public reads in Server Components) */
export function getServerClient() {
  if (!isSupabaseConfigured) return null;
  return createClient(url, anon, { auth: { persistSession: false } });
}

/* Browser singleton (persists auth session — used by login/admin client components) */
let _browser = null;
export function getBrowserClient() {
  if (!isSupabaseConfigured) return null;
  if (_browser) return _browser;
  _browser = createClient(url, anon);
  return _browser;
}

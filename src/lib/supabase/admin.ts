import { createClient } from "@supabase/supabase-js";
import type { SupabaseClient } from "@supabase/supabase-js";

// Server-only — never import this in client components
let _client: SupabaseClient | null = null;

export function getSupabaseAdmin(): SupabaseClient {
  if (_client) return _client;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error("Supabase admin credentials are not configured.");
  }

  _client = createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  return _client;
}

// Convenience alias — call getSupabaseAdmin() at runtime, not at module load
export const supabaseAdmin = {
  from: (...args: Parameters<SupabaseClient["from"]>) => getSupabaseAdmin().from(...args),
  auth: new Proxy({} as SupabaseClient["auth"], {
    get(_t, prop) {
      return (getSupabaseAdmin().auth as unknown as Record<string | symbol, unknown>)[prop];
    },
  }),
  storage: new Proxy({} as SupabaseClient["storage"], {
    get(_t, prop) {
      return (getSupabaseAdmin().storage as unknown as Record<string | symbol, unknown>)[prop];
    },
  }),
};

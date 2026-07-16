import { createClient as createSupabaseClient } from "@supabase/supabase-js";

// Server-side client using the service role key. BYPASSES RLS.
// Use ONLY in trusted server contexts (server components, route handlers, admin).
export function createServiceClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } }
  );
}

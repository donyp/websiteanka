import { createClient, SupabaseClient } from "@supabase/supabase-js";

const globalForSupabase = globalThis as unknown as {
  __ankaSupabase?: SupabaseClient;
};

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.SUPABASE_URL?.trim() &&
      process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  );
}

export function getSupabaseAdmin(): SupabaseClient {
  if (!isSupabaseConfigured()) {
    throw new Error(
      "Supabase belum dikonfigurasi. Isi SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY."
    );
  }

  if (!globalForSupabase.__ankaSupabase) {
    globalForSupabase.__ankaSupabase = createClient(
      process.env.SUPABASE_URL!.trim(),
      process.env.SUPABASE_SERVICE_ROLE_KEY!.trim(),
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      }
    );
  }

  return globalForSupabase.__ankaSupabase;
}

export const SUPABASE_STORE_TABLE = "site_store";
export const SUPABASE_STORE_ROW_ID = "main";
export const SUPABASE_UPLOADS_BUCKET =
  process.env.SUPABASE_STORAGE_BUCKET?.trim() || "uploads";

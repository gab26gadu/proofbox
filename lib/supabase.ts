import { createClient } from "@supabase/supabase-js"

/** URL del progetto senza slash finale, sempre con schema https */
function normalizeSupabaseUrl(url: string): string {
  const trimmed = url.trim().replace(/\/+$/, "")
  if (!trimmed) return trimmed
  if (!/^https?:\/\//i.test(trimmed)) {
    return `https://${trimmed}`
  }
  return trimmed
}

const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const rawKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!rawUrl || !rawKey) {
  throw new Error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY"
  )
}

export const supabase = createClient(
  normalizeSupabaseUrl(rawUrl),
  rawKey.trim(),
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  }
)

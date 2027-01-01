-- Jalankan SQL ini sekali di Supabase Dashboard -> SQL Editor

create table if not exists public.site_store (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- Aktifkan RLS agar anon key tidak bisa baca/tulis langsung dari browser;
-- server Next.js memakai SUPABASE_SERVICE_ROLE_KEY yang aman di server.
alter table public.site_store enable row level security;

-- Buat bucket publik untuk upload gambar & PDF (opsional, juga otomatis dibuat oleh API upload)
insert into storage.buckets (id, name, public)
values ('uploads', 'uploads', true)
on conflict (id) do nothing;

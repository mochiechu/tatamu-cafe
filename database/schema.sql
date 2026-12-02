-- TATAMU admin — jalankan SEKALI di Supabase: SQL Editor → New query → paste → Run.

-- ── Tabel ────────────────────────────────────────────────
create table if not exists public.menu_items (
  id         bigint generated always as identity primary key,
  kategori   text    not null,
  nama       text    not null,
  deskripsi  text    not null default '',
  harga      integer not null default 0 check (harga >= 0),   -- harga biasa / Hot
  harga_ice  integer not null default 0 check (harga_ice >= 0), -- harga Ice (0 = tidak ada)
  foto       text    not null default '',
  tag        text    not null default '',
  tersedia   boolean not null default true,
  urutan     integer not null default 0,
  created_at timestamptz not null default now()
);

-- Kalau tabel menu_items sudah terlanjur dibuat dari versi lama, jalankan ini sekali:
alter table public.menu_items add column if not exists harga_ice integer not null default 0 check (harga_ice >= 0);

create table if not exists public.posts (
  id          bigint generated always as identity primary key,
  slug        text   not null unique,
  judul       text   not null,
  kategori    text   not null default '',
  ringkasan   text   not null default '',
  foto        text   not null default '',
  menit_baca  integer not null default 3,
  isi         text   not null default '',
  terbit      boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table if not exists public.settings (
  key   text primary key,
  value text not null
);

-- Hak SQL diperlukan selain policy RLS, termasuk untuk project yang tabelnya dibuat manual.
grant usage on schema public to anon, authenticated;
grant select on table public.menu_items, public.posts, public.settings to anon, authenticated;
grant insert, update, delete on table public.menu_items, public.posts, public.settings to authenticated;
grant usage, select on all sequences in schema public to authenticated;

-- ── Keamanan (RLS) ───────────────────────────────────────
-- Pengunjung situs (anon) hanya boleh MEMBACA yang tampil publik.
-- Hanya akun yang sudah login (admin) boleh menambah / mengubah / menghapus.
alter table public.menu_items enable row level security;
alter table public.posts      enable row level security;
alter table public.settings   enable row level security;

drop policy if exists "menu publik baca"   on public.menu_items;
drop policy if exists "menu admin semua"   on public.menu_items;
drop policy if exists "posts publik baca"  on public.posts;
drop policy if exists "posts admin semua"  on public.posts;
drop policy if exists "settings publik baca" on public.settings;
drop policy if exists "settings admin semua" on public.settings;

create policy "menu publik baca"  on public.menu_items for select to anon using (tersedia = true);
create policy "menu admin semua"  on public.menu_items for all to authenticated using (true) with check (true);

create policy "posts publik baca" on public.posts for select to anon using (terbit = true);
create policy "posts admin semua" on public.posts for all to authenticated using (true) with check (true);

create policy "settings publik baca" on public.settings for select to anon, authenticated using (true);
create policy "settings admin semua" on public.settings for all to authenticated using (true) with check (true);

-- OPSIONAL (lebih ketat): batasi admin ke email tertentu saja. Ganti 'admin@contoh.com',
-- lalu ganti "using (true) with check (true)" di tiga policy "admin semua" di atas menjadi:
--   using ((auth.jwt() ->> 'email') = 'admin@contoh.com')
--   with check ((auth.jwt() ->> 'email') = 'admin@contoh.com')

-- ── Penyimpanan foto ─────────────────────────────────────
insert into storage.buckets (id, name, public)
values ('tatamu', 'tatamu', true)
on conflict (id) do nothing;

drop policy if exists "foto publik baca"  on storage.objects;
drop policy if exists "foto admin tulis"  on storage.objects;
drop policy if exists "foto admin ubah"   on storage.objects;
drop policy if exists "foto admin hapus"  on storage.objects;

create policy "foto publik baca" on storage.objects for select using (bucket_id = 'tatamu');
create policy "foto admin tulis" on storage.objects for insert to authenticated with check (bucket_id = 'tatamu');
create policy "foto admin ubah"  on storage.objects for update to authenticated using (bucket_id = 'tatamu');
create policy "foto admin hapus" on storage.objects for delete to authenticated using (bucket_id = 'tatamu');

-- ── Isi awal pengaturan ──────────────────────────────────
insert into public.settings (key, value) values
  ('wa_number', '6282137505030'),
  ('jam_buka',  '10'),
  ('jam_tutup', '23')
on conflict (key) do nothing;

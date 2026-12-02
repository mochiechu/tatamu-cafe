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

-- Isi menu bawaan admin hanya saat tabel masih kosong; data yang sudah dikelola tidak ditimpa.
do $$
begin
  if not exists (select 1 from public.menu_items) then
    insert into public.menu_items (kategori, nama, deskripsi, harga, harga_ice, tag, urutan) values
      ('Coffee', 'Affogato', '', 0, 18000, '', 10),
      ('Coffee', 'Americano', '', 15000, 18000, '', 20),
      ('Coffee', 'Berry Aerocano', '', 0, 26000, '', 30),
      ('Coffee', 'Cappuccino', '', 20000, 22000, '', 40),
      ('Coffee', 'Coffee Latte', '', 22000, 24000, '', 50),
      ('Coffee', 'Freezepresso', '', 0, 25000, '', 60),
      ('Coffee', 'Magic', 'Hanya panas', 24000, 0, '', 70),
      ('Coffee', 'Moccachino', '', 24000, 25000, '', 80),
      ('Manual Brew', 'V. Drip Coffee', '', 19000, 21000, '', 90),
      ('Manual Brew', 'V60 Tatamu Specialty', '', 25000, 27000, '', 100),
      ('Manual Brew', 'Kopi Tubruk', 'Hanya panas', 15000, 0, '', 110),
      ('Coffee Milk', 'Butterscotch', '', 0, 24000, '', 120),
      ('Coffee Milk', 'Caramel', '', 0, 24000, '', 130),
      ('Coffee Milk', 'Hazelnut', '', 0, 24000, '', 140),
      ('Coffee Milk', 'Irish Cream', '', 0, 24000, '', 150),
      ('Coffee Milk', 'Palm Sugar', '', 0, 24000, '', 160),
      ('Coffee Milk', 'Rumme', '', 0, 24000, '', 170),
      ('Coffee Milk', 'Tiramisu', '', 0, 24000, '', 180),
      ('Coffee Milk', 'Vanilla', '', 0, 24000, '', 190),
      ('Tea', 'Black Tea', '', 14000, 16000, '', 200),
      ('Tea', 'Green Tea', '', 15000, 16000, '', 210),
      ('Tea', 'Honey Ginger Tea', '', 15000, 17000, '', 220),
      ('Tea', 'Lemon Tea', '', 15000, 20000, '', 230),
      ('Tea', 'Lychee Tea', '', 15000, 20000, '', 240),
      ('Tea', 'Peach Tea', '', 0, 20000, '', 250),
      ('Tea', 'Strawberry Tea', '', 15000, 20000, '', 260),
      ('Tea', 'Wedang Uwuh', 'Hanya panas', 16000, 0, '', 270),
      ('Latte', 'Avocado', '', 0, 26000, '', 280),
      ('Latte', 'Chocolate', '', 24000, 26000, '', 290),
      ('Latte', 'Green Tea Latte', '', 0, 26000, '', 300),
      ('Latte', 'Matcha', '', 24000, 26000, '', 310),
      ('Latte', 'Red Velvet', '', 24000, 26000, '', 320),
      ('Latte', 'Taro', '', 24000, 26000, '', 330),
      ('Latte', 'Thai Tea', '', 0, 26000, '', 340),
      ('Juice & Smoothie', 'Banana Smoothie', '', 0, 21000, '', 350),
      ('Juice & Smoothie', 'Strawberry Smoothie', '', 0, 21000, '', 360),
      ('Juice & Smoothie', 'Honeydew Melon', '', 0, 21000, '', 370),
      ('Juice & Smoothie', 'Watermelon', '', 0, 21000, '', 380),
      ('Cream & Signature', 'Milkshake Vanilla Brule', '', 0, 27000, '', 390),
      ('Cream & Signature', 'Cappuccino Float', '', 0, 27000, '', 400),
      ('Cream & Signature', 'Chocolate Signature', '', 0, 28000, '', 410),
      ('Cream & Signature', 'Frappe Rumme Regal', '', 0, 29000, '', 420),
      ('Cream & Signature', 'Frappe Tiramisu', '', 0, 29000, '', 430),
      ('Cream & Signature', 'Tatamu Creamy Coffee', '', 0, 29000, 'Rekomendasi', 440),
      ('Cream & Signature', 'Caramel Macchiato', '', 0, 30000, 'Rekomendasi', 450),
      ('Cream & Signature', 'Cream & Lotus Biscoff', '', 0, 30000, 'Rekomendasi', 460),
      ('Cream & Signature', 'Mont Blanc', '', 0, 32000, 'Rekomendasi', 470),
      ('Cream & Signature', 'Coffee Butter', 'Hanya panas', 24000, 0, '', 480),
      ('Cream & Signature', 'Chocolate Butter', 'Hanya panas', 24000, 0, '', 490),
      ('Signature Mocktail', 'Coff-Mock', '', 0, 24000, '', 500),
      ('Signature Mocktail', 'Pina Colada', '', 0, 24000, '', 510),
      ('Signature Mocktail', 'Paradise Garden', '', 0, 25000, '', 520),
      ('Signature Mocktail', 'Refreshing Peach Pea', '', 0, 25000, '', 530),
      ('Signature Mocktail', 'Sunrise Margarita', '', 0, 25000, '', 540),
      ('Signature Mocktail', 'Blue Island', '', 0, 26000, '', 550),
      ('Signature Mocktail', 'Lycheeberry', '', 0, 26000, 'Rekomendasi', 560),
      ('Signature Mocktail', 'Poke Blast', '', 0, 34000, '', 570),
      ('Squash', 'Strawberry Squash', '', 0, 22000, '', 580),
      ('Squash', 'Lemon Squash', '', 0, 22000, '', 590),
      ('Squash', 'Lychee Squash', '', 0, 22000, '', 600),
      ('Squash', 'Peach Squash', '', 0, 22000, '', 610),
      ('Add On', 'Ice Cream Vanilla 1 Scoop', '', 4000, 0, '', 620),
      ('Add On', 'Whipped Cream', '', 4000, 0, '', 630),
      ('Add On', 'Popping Boba', '', 4000, 0, '', 640),
      ('Add On', 'Extra Shot', 'Tambahan untuk menu kopi', 5000, 0, '', 650),
      ('Add On', 'Extra Egg', 'Tambahan untuk menu makanan', 5000, 0, '', 660),
      ('Add On', 'Extra Rice', 'Tambahan untuk menu makanan', 6000, 0, '', 670),
      ('Appetizers', 'French Fries', '', 16000, 0, '', 680),
      ('Appetizers', 'Tempe Mendoan (5)', '', 16000, 0, '', 690),
      ('Appetizers', 'Onion Rings', '', 16000, 0, '', 700),
      ('Appetizers', 'Cireng (6)', '', 16000, 0, '', 710),
      ('Appetizers', 'Geblek (6)', '', 16000, 0, '', 720),
      ('Appetizers', 'Dimsum Siomay (3)', '', 17000, 0, '', 730),
      ('Appetizers', 'Dimsum Hakau (3)', '', 17000, 0, '', 740),
      ('Appetizers', 'Dimsum Siomay Special', '', 24000, 0, '', 750),
      ('Appetizers', 'Omelette Mie (3)', '', 17000, 0, '', 760),
      ('Appetizers', 'Jamur Crispy', '', 17000, 0, '', 770),
      ('Appetizers', 'Pisang Crispy (6)', '', 20000, 0, '', 780),
      ('Appetizers', 'Mix Platter', '', 22000, 0, '', 790),
      ('Appetizers', 'Rempah Chicken Wings (3)', '', 32000, 0, '', 800),
      ('Appetizers', 'Roti Crispy (3)', '', 17000, 0, '', 810),
      ('Appetizers', 'Churros (5)', '', 18000, 0, '', 820),
      ('Appetizers', 'Roti Bakar', '', 18000, 0, '', 830),
      ('Appetizers', 'Waffle', '', 22000, 0, '', 840),
      ('Main Course', 'Javanese Fried Rice', '', 25000, 0, '', 850),
      ('Main Course', 'Asian Fried Rice', '', 27000, 0, '', 860),
      ('Main Course', 'Tatamu Fried Rice', '', 30000, 0, 'Rekomendasi', 870),
      ('Main Course', 'Javanese Fried Noodle', '', 25000, 0, '', 880),
      ('Main Course', 'Asian Fried Noodle', '', 27000, 0, '', 890),
      ('Main Course', 'Tatamu Fried Noodle', '', 30000, 0, 'Rekomendasi', 900),
      ('Main Course', 'Rice Bowl Beef', 'Pilihan saus: BBQ / Blackpepper / Teriyaki', 30000, 0, '', 910),
      ('Main Course', 'Rice Bowl Chicken', 'Pilihan saus: BBQ / Blackpepper / Teriyaki', 26000, 0, '', 920),
      ('Main Course', 'Rice Bowl Chicken Katsu', 'Pedas', 27000, 0, 'Pedas', 930),
      ('Main Course', 'Spaghetti Bolognese', '', 27000, 0, '', 940),
      ('Main Course', 'Spaghetti Carbonara', '', 27000, 0, '', 950),
      ('Main Course', 'Spaghetti Aglio Olio', 'Pedas', 27000, 0, 'Pedas', 960),
      ('Main Course', 'Chicken Steak', '', 32000, 0, 'Rekomendasi', 970),
      ('Main Course', 'Tom Yum', 'Pedas', 32000, 0, 'Pedas', 980),
      ('Main Course', 'Tenderloin Steak', '', 112000, 0, '', 990),
      ('Main Course', 'Sirloin Steak', '', 112000, 0, '', 1000),
      ('Main Course', 'Rib Eye', '', 112000, 0, '', 1010),
      ('Main Course', 'Chicken Satay', '', 31000, 0, '', 1020),
      ('Main Course', 'Ayam Geprek', 'Pedas', 28000, 0, 'Rekomendasi', 1030),
      ('Main Course', 'Magelangan', '', 30000, 0, '', 1040),
      ('Main Course', 'Mie Godhog Spesial', '', 30000, 0, 'Rekomendasi', 1050);

    insert into public.settings (key, value) values
      ('menu_categories', '["Coffee","Manual Brew","Coffee Milk","Tea","Latte","Juice & Smoothie","Cream & Signature","Signature Mocktail","Squash","Add On","Appetizers","Main Course"]')
    on conflict (key) do nothing;
  end if;
end;
$$;

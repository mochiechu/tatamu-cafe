-- RESET DESTRUKTIF: jalankan sekali di Supabase SQL Editor untuk mulai ulang.
-- Menghapus semua menu, semua artikel (termasuk draf), dan kategori menu tersimpan.
-- Pengaturan kafe lain (WhatsApp dan jam buka) tidak diubah.
begin;

delete from public.menu_items;
delete from public.posts;
delete from public.settings
where key in ('menu_categories', 'menu_managed');

commit;

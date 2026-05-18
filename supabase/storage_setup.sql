insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "Public read product images" on storage.objects;
drop policy if exists "Public upload product images" on storage.objects;
drop policy if exists "Public update product images" on storage.objects;

create policy "Public read product images"
on storage.objects
for select
to public
using (bucket_id = 'product-images');

create policy "Public upload product images"
on storage.objects
for insert
to public
with check (bucket_id = 'product-images');

create policy "Public update product images"
on storage.objects
for update
to public
using (bucket_id = 'product-images')
with check (bucket_id = 'product-images');

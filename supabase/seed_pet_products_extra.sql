insert into public.products (
  id, name, origin, taste, category, brand, short_description, long_description, price, image
) values
('bird-food-11','Vitakraft African Parrot Mix','Quş yemi','Afrika tutuquşuları üçün toxum qarışığı.','Quş yemi','Vitakraft','Afrika tutuquşuları üçün toxum qarışığı.','Vitakraft African Parrot Mix iri tutuquşular üçün seçilmiş toxum, taxıl və meyvə notları ilə hazırlanıb. Gündəlik istifadədə balanslı qida dəstəyi verir.','13.40 AZN',''),
('bird-food-12','Versele-Laga Prestige Budgies','Quş yemi','Beciklər üçün premium toxum qarışığı.','Quş yemi','Versele-Laga','Beciklər üçün premium toxum qarışığı.','Prestige Budgies xırda tutuquşular üçün daha zəngin toxum balansı yaradan premium qarışıqdır. Gündəlik qidalanmada rahat seçim kimi uyğundur.','11.90 AZN',''),
('fish-food-11','TetraPro Energy Multi-Crisps','Balıq yemi','Enerji dəstəkli multi-crisps yem.','Balıq yemi','Tetra','Enerji dəstəkli multi-crisps yem.','TetraPro Energy Multi-Crisps dekorativ balıqlar üçün canlılıq və gündəlik aktivlik dəstəyi verən qarışıq crisps formatlı yemdir.','9.70 AZN',''),
('fish-food-12','Hikari Tropical Micro Pellets','Balıq yemi','Kiçik tropik balıqlar üçün micro pellet yem.','Balıq yemi','Hikari','Kiçik tropik balıqlar üçün micro pellet yem.','Hikari Tropical Micro Pellets xırda ölçülü tropik balıqların rahat qəbul etməsi üçün hazırlanmış yüngül pellet yemdir. Gündəlik istifadədə rahat dozalanır.','9.30 AZN','')
on conflict (id) do update set
  name = excluded.name,
  origin = excluded.origin,
  taste = excluded.taste,
  category = excluded.category,
  brand = excluded.brand,
  short_description = excluded.short_description,
  long_description = excluded.long_description,
  price = excluded.price,
  image = excluded.image;

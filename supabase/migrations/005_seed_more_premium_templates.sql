insert into public.templates (slug, name, category, style, color_tags, schema)
values
  ('editorial-blush', 'Editorial Blush', 'Wedding', 'Editorial', array['blush','ivory','charcoal'], '{"palette":"editorial-blush"}'),
  ('heritage-songket', 'Heritage Songket', 'Wedding', 'Traditional', array['gold','emerald','ivory'], '{"palette":"heritage-songket"}'),
  ('pearl-monogram', 'Pearl Monogram', 'Wedding', 'Luxury', array['pearl','champagne','white'], '{"palette":"pearl-monogram"}')
on conflict (slug) do nothing;

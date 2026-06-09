insert into public.templates (slug, name, category, style, color_tags, schema)
values
  ('elegant-jemputan-gold', 'Elegant Jemputan Gold', 'Wedding', 'Ornate', array['champagne','gold','stone'], '{"palette":"elegant-jemputan-gold","motif":"ornate"}')
on conflict (slug) do nothing;

insert into public.templates (slug, name, category, style, color_tags, schema)
values
  ('celestial-vow', 'Celestial Vow', 'Wedding', 'Modern', array['midnight','silver','white'], '{"palette":"celestial-vow","motif":"celestial"}'),
  ('terracotta-majlis', 'Terracotta Majlis', 'Wedding', 'Rustic', array['terracotta','cream','olive'], '{"palette":"terracotta-majlis","motif":"frame"}'),
  ('coastal-serenade', 'Coastal Serenade', 'Wedding', 'Destination', array['blue','sand','white'], '{"palette":"coastal-serenade","motif":"coastal"}'),
  ('botanical-mono', 'Botanical Mono', 'Wedding', 'Minimalist', array['black','white','green'], '{"palette":"botanical-mono","motif":"botanical"}'),
  ('royal-blue', 'Royal Blue', 'Wedding', 'Luxury', array['blue','gold','white'], '{"palette":"royal-blue","motif":"heritage"}'),
  ('watercolor-dawn', 'Watercolor Dawn', 'Wedding', 'Watercolor', array['peach','pink','cream'], '{"palette":"watercolor-dawn","motif":"editorial"}'),
  ('akad-minimal', 'Akad Minimal', 'Wedding', 'Islamic', array['white','sage','gold'], '{"palette":"akad-minimal","motif":"frame"}'),
  ('classic-script', 'Classic Script', 'Wedding', 'Classic', array['cream','black','champagne'], '{"palette":"classic-script","motif":"monogram"}')
on conflict (slug) do nothing;

-- NBEC service records
-- Run this once in Supabase SQL Editor.
-- Existing records are preserved (including their image URLs); missing services are added.
insert into public.services (id, name, carousel_image, icon_image, page_images)
values
  ('engineering-construction', 'Engineering & Construction', '', '', '{}'),
  ('architectural-structural', 'Architectural/Structural Engineering', '', '', '{}'),
  ('real-estate', 'Real Estate Development', '', '', '{}'),
  ('civil-electrical-mechanical', 'Civil, Electrical/Mechanical Engineering', '', '', '{}'),
  ('building-construction', 'Building Construction', '', '', '{}'),
  ('soil-engineering-surveying', 'Soil Engineering, Quantity/Land Surveying', '', '', '{}'),
  ('logistics-transport', 'Logistics/Transport', '', '', '{}'),
  ('environmental-risk', 'Environmental/Risk Management', '', '', '{}'),
  ('oil-gas-mining', 'Oil/Gas, Mining', '', '', '{}'),
  ('urban-planning', 'Urban Planning/Development', '', '', '{}'),
  ('import-cars-machines', 'Import of Cars/Heavy Duty Machines', '', '', '{}'),
  ('general-goods-services', 'General Goods/Services', '', '', '{}'),
  ('sales-hiring-equipment', 'Sales/Hiring of Cars, Trucks/Heavy Equipment', '', '', '{}'),
  ('manpower-consulting', 'Manpower Training/Development Consult.', '', '', '{}')
on conflict (id) do nothing;

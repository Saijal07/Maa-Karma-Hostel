-- Remove test/placeholder rooms
DELETE FROM rooms WHERE name IN ('Room 101', 'Test Room');

-- Seed all 18 hostel rooms (skip if already exist)
INSERT INTO rooms (name, type, capacity, price_per_month, amenities, is_available, floor, description)
SELECT * FROM (VALUES
  ('101', 'Office',  0, 0.00,     'Manager Office',                false, 1, 'Manager Office'),
  ('102', 'Triple',  3, 7000.00,  'WiFi, Fan, Study Table, Almirah', true,  1, 'Triple occupancy room'),
  ('103', 'Double',  2, 7500.00,  'WiFi, Fan, Study Table, Almirah', true,  1, 'Double occupancy room'),
  ('104', 'Single',  1, 12000.00, 'WiFi, Fan, Study Table, Almirah', true,  1, 'Single occupancy room'),
  ('105', 'Single',  1, 12000.00, 'WiFi, Fan, Study Table, Almirah', true,  1, 'Single occupancy room'),
  ('106', 'Double',  2, 7500.00,  'WiFi, Fan, Study Table, Almirah', true,  1, 'Double occupancy room'),
  ('107', 'Single',  1, 12000.00, 'WiFi, Fan, Study Table, Almirah', true,  2, 'Single occupancy room'),
  ('108', 'Double',  2, 7500.00,  'WiFi, Fan, Study Table, Almirah', true,  2, 'Double occupancy room'),
  ('109', 'Triple',  3, 7000.00,  'WiFi, Fan, Study Table, Almirah', true,  2, 'Triple occupancy room'),
  ('110', 'Single',  1, 12000.00, 'WiFi, Fan, Study Table, Almirah', true,  2, 'Single occupancy room'),
  ('111', 'Double',  2, 7500.00,  'WiFi, Fan, Study Table, Almirah', true,  2, 'Double occupancy room'),
  ('112', 'Double',  2, 7500.00,  'WiFi, Fan, Study Table, Almirah', true,  2, 'Double occupancy room'),
  ('113', 'Single',  1, 12000.00, 'WiFi, Fan, Study Table, Almirah', true,  3, 'Single occupancy room'),
  ('114', 'Single',  1, 12000.00, 'WiFi, Fan, Study Table, Almirah', true,  3, 'Single occupancy room'),
  ('115', 'Double',  2, 7500.00,  'WiFi, Fan, Study Table, Almirah', true,  3, 'Double occupancy room'),
  ('116', 'Double',  2, 7500.00,  'WiFi, Fan, Study Table, Almirah', true,  3, 'Double occupancy room'),
  ('117', 'Single',  1, 12000.00, 'WiFi, Fan, Study Table, Almirah', true,  3, 'Single occupancy room'),
  ('118', 'Double',  2, 7500.00,  'WiFi, Fan, Study Table, Almirah', true,  3, 'Double occupancy room')
) AS v(name, type, capacity, price_per_month, amenities, is_available, floor, description)
WHERE NOT EXISTS (SELECT 1 FROM rooms WHERE rooms.name = v.name);

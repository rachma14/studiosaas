CREATE TABLE IF NOT EXISTS studios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  owner_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  description TEXT,
  logo_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  studio_id UUID REFERENCES studios(id) ON DELETE CASCADE,
  client_name VARCHAR(255) NOT NULL,
  client_email VARCHAR(255),
  client_phone VARCHAR(50),
  booking_type VARCHAR(100) NOT NULL,
  booking_date DATE NOT NULL,
  booking_time TIME,
  status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  price DECIMAL(15,2),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  studio_id UUID REFERENCES studios(id) ON DELETE CASCADE,
  booking_id UUID REFERENCES bookings(id) ON DELETE SET NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'completed', 'on_hold', 'cancelled')),
  start_date DATE,
  end_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  studio_id UUID REFERENCES studios(id) ON DELETE CASCADE,
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  booking_id UUID REFERENCES bookings(id) ON DELETE SET NULL,
  session_date DATE NOT NULL,
  session_time TIME,
  duration_minutes INTEGER,
  location TEXT,
  status VARCHAR(50) DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'completed', 'cancelled')),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  studio_id UUID REFERENCES studios(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  activity_type VARCHAR(100) NOT NULL,
  description TEXT NOT NULL,
  metadata JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_bookings_studio_id ON bookings(studio_id);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
CREATE INDEX IF NOT EXISTS idx_bookings_date ON bookings(booking_date);
CREATE INDEX IF NOT EXISTS idx_projects_studio_id ON projects(studio_id);
CREATE INDEX IF NOT EXISTS idx_projects_status ON projects(status);
CREATE INDEX IF NOT EXISTS idx_sessions_studio_id ON sessions(studio_id);
CREATE INDEX IF NOT EXISTS idx_sessions_status ON sessions(status);
CREATE INDEX IF NOT EXISTS idx_activities_studio_id ON activities(studio_id);
CREATE INDEX IF NOT EXISTS idx_activities_created_at ON activities(created_at);

alter publication supabase_realtime add table studios;
alter publication supabase_realtime add table bookings;
alter publication supabase_realtime add table projects;
alter publication supabase_realtime add table sessions;
alter publication supabase_realtime add table activities;

INSERT INTO studios (name, owner_id, description) 
SELECT 'Studio Demo', id, 'Studio fotografi demo untuk testing'
FROM auth.users 
LIMIT 1
ON CONFLICT DO NOTHING;

INSERT INTO bookings (studio_id, client_name, client_email, booking_type, booking_date, status, price)
SELECT 
  s.id,
  'Budi & Sari',
  'budi.sari@email.com',
  'Pre-Wedding',
  '2024-01-15',
  'confirmed',
  5000000
FROM studios s
LIMIT 1
ON CONFLICT DO NOTHING;

INSERT INTO bookings (studio_id, client_name, client_email, booking_type, booking_date, status, price)
SELECT 
  s.id,
  'Keluarga Wijaya',
  'wijaya@email.com',
  'Family Portrait',
  '2024-01-18',
  'pending',
  2500000
FROM studios s
LIMIT 1
ON CONFLICT DO NOTHING;

INSERT INTO bookings (studio_id, client_name, client_email, booking_type, booking_date, status, price)
SELECT 
  s.id,
  'PT. Maju Jaya',
  'info@majujaya.com',
  'Corporate Event',
  '2024-01-20',
  'completed',
  15000000
FROM studios s
LIMIT 1
ON CONFLICT DO NOTHING;

INSERT INTO projects (studio_id, name, status, start_date)
SELECT 
  s.id,
  'Proyek Wedding Budi & Sari',
  'active',
  '2024-01-15'
FROM studios s
LIMIT 1
ON CONFLICT DO NOTHING;

INSERT INTO projects (studio_id, name, status, start_date)
SELECT 
  s.id,
  'Proyek Family Portrait Wijaya',
  'active',
  '2024-01-18'
FROM studios s
LIMIT 1
ON CONFLICT DO NOTHING;

INSERT INTO sessions (studio_id, project_id, session_date, status)
SELECT 
  s.id,
  p.id,
  '2024-01-20',
  'completed'
FROM studios s, projects p
WHERE p.studio_id = s.id
LIMIT 1
ON CONFLICT DO NOTHING;

INSERT INTO activities (studio_id, user_id, activity_type, description)
SELECT 
  s.id,
  u.id,
  'booking_created',
  'Booking baru dari Budi & Sari'
FROM studios s, auth.users u
WHERE s.owner_id = u.id
LIMIT 1
ON CONFLICT DO NOTHING;

INSERT INTO activities (studio_id, user_id, activity_type, description)
SELECT 
  s.id,
  u.id,
  'landing_page_published',
  'Landing page "Promo Wedding" dipublikasi'
FROM studios s, auth.users u
WHERE s.owner_id = u.id
LIMIT 1
ON CONFLICT DO NOTHING;

INSERT INTO activities (studio_id, user_id, activity_type, description)
SELECT 
  s.id,
  u.id,
  'session_completed',
  'Sesi foto keluarga Wijaya selesai'
FROM studios s, auth.users u
WHERE s.owner_id = u.id
LIMIT 1
ON CONFLICT DO NOTHING;
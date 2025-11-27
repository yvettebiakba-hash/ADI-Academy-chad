/*
  # ADI Academy Chad Website Schema

  1. New Tables
    - `carousel_slides`
      - `id` (uuid, primary key)
      - `slide_number` (integer, 1-4)
      - `title` (text)
      - `subtitle` (text)
      - `description` (text)
      - `image_url` (text)
      - `created_at` (timestamp)
    
    - `stats`
      - `id` (uuid, primary key)
      - `label` (text)
      - `value` (text)
      - `order_position` (integer)
      - `created_at` (timestamp)
    
    - `formations`
      - `id` (uuid, primary key)
      - `category` (text: 'numerique' or 'audiovisuel')
      - `title` (text)
      - `description` (text)
      - `image_url` (text)
      - `order_position` (integer)
      - `created_at` (timestamp)
    
    - `activities`
      - `id` (uuid, primary key)
      - `title` (text)
      - `description` (text)
      - `event_date` (text)
      - `images` (jsonb array of image urls)
      - `order_position` (integer)
      - `created_at` (timestamp)
    
    - `distinctions`
      - `id` (uuid, primary key)
      - `title` (text)
      - `description` (text)
      - `image_url` (text)
      - `date_received` (text)
      - `created_at` (timestamp)
    
    - `partners`
      - `id` (uuid, primary key)
      - `name` (text)
      - `description` (text)
      - `logo_url` (text)
      - `website` (text)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access
*/

CREATE TABLE IF NOT EXISTS carousel_slides (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slide_number integer NOT NULL,
  title text NOT NULL,
  subtitle text,
  description text,
  image_url text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS stats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  label text NOT NULL,
  value text NOT NULL,
  order_position integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS formations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL CHECK (category IN ('numerique', 'audiovisuel')),
  title text NOT NULL,
  description text,
  image_url text,
  order_position integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS activities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  event_date text,
  images jsonb DEFAULT '[]'::jsonb,
  order_position integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS distinctions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  image_url text,
  date_received text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS partners (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  logo_url text,
  website text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE carousel_slides ENABLE ROW LEVEL SECURITY;
ALTER TABLE stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE formations ENABLE ROW LEVEL SECURITY;
ALTER TABLE activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE distinctions ENABLE ROW LEVEL SECURITY;
ALTER TABLE partners ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to carousel_slides"
  ON carousel_slides FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public read access to stats"
  ON stats FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public read access to formations"
  ON formations FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public read access to activities"
  ON activities FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public read access to distinctions"
  ON distinctions FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public read access to partners"
  ON partners FOR SELECT
  TO public
  USING (true);

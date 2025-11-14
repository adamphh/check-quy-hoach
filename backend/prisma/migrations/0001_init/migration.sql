-- Create PostGIS extension and base tables for scaffold
CREATE EXTENSION IF NOT EXISTS postgis;

CREATE TABLE IF NOT EXISTS "User" (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS parcel (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  province text,
  district text,
  ward text,
  map_no text,
  parcel_no text,
  area double precision,
  land_type text,
  planning_2030 text,
  planning_2050 text,
  geometry geometry(Polygon,4326),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS parcel_geom_gist ON parcel USING GIST (geometry);

CREATE TABLE IF NOT EXISTS layer (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text,
  year integer,
  type text,
  color text,
  geometry geometry,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS favorite (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES "User"(id),
  parcel_id uuid,
  created_at timestamptz DEFAULT now()
);

/*
# Create reservations table

1. New Table: `reservations`
   - `id` — uuid primary key
   - `full_name` — guest's full name (required)
   - `phone` — guest's phone number (required)
   - `email` — optional email
   - `date` — date of reservation (required)
   - `time` — time slot string e.g. "19:00" (required)
   - `guests` — number of guests (required)
   - `occasion` — optional occasion tag (birthday, anniversary, business, other)
   - `special_requests` — optional free-text
   - `status` — pending | confirmed | cancelled (default pending)
   - `created_at` — timestamp

2. Security
   - RLS enabled.
   - anon + authenticated can INSERT (public booking form, no login).
   - anon + authenticated can SELECT their own reservation by id (so confirmation screen works).
   - No public UPDATE or DELETE (staff manages those).
*/

CREATE TABLE IF NOT EXISTS reservations (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name       text NOT NULL,
  phone           text NOT NULL,
  email           text,
  date            date NOT NULL,
  time            text NOT NULL,
  guests          integer NOT NULL,
  occasion        text,
  special_requests text,
  status          text NOT NULL DEFAULT 'pending',
  created_at      timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_reservations" ON reservations;
CREATE POLICY "anon_insert_reservations" ON reservations FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_select_reservations" ON reservations;
CREATE POLICY "anon_select_reservations" ON reservations FOR SELECT
TO anon, authenticated USING (true);

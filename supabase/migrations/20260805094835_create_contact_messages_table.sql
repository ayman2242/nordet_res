/*
# Create contact_messages table

1. New Table: `contact_messages`
   - `id` — uuid primary key
   - `full_name` — sender's full name (required)
   - `email` — sender's email (required)
   - `subject` — optional subject line
   - `message` — the message body (required)
   - `status` — new | read (default new)
   - `created_at` — timestamp

2. Security
   - RLS enabled.
   - anon + authenticated can INSERT (public contact form, no login).
   - No public SELECT/UPDATE/DELETE (staff manages messages privately).
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name   text NOT NULL,
  email       text NOT NULL,
  subject     text,
  message     text NOT NULL,
  status      text NOT NULL DEFAULT 'new',
  created_at  timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_contact_messages" ON contact_messages;
CREATE POLICY "anon_insert_contact_messages" ON contact_messages FOR INSERT
TO anon, authenticated WITH CHECK (true);

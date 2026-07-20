/*
# Create contact_messages table (public contact form, no auth)

## Purpose
Stores messages submitted by visitors through the portfolio's Contact form.
This is a single-tenant, no-auth public site: visitors are NOT signed in, so
the frontend talks to Supabase with the anon key. Only INSERT is exposed to
the public; reads/updates/deletes are not needed from the frontend (the
portfolio owner reviews messages in the Supabase dashboard, which uses the
service role and bypasses RLS).

## New Tables
- `contact_messages`
  - `id`          uuid, primary key, defaults to gen_random_uuid()
  - `name`        text, not null — sender's name
  - `email`       text, not null — sender's email (used to reply)
  - `subject`     text, not null — message subject line
  - `message`     text, not null — the body of the message
  - `created_at`  timestamptz, defaults to now() — submission timestamp
  - `is_read`     boolean, defaults to false — owner-side flag for inbox triage

## Security
- RLS enabled on `contact_messages`.
- One INSERT policy scoped `TO anon, authenticated` so anonymous visitors
  (the anon-key frontend) and any authenticated user can submit a message.
  `USING (true)` / `WITH CHECK (true)` is acceptable here because the table
  is intentionally public-write: anyone may submit a contact message. This
  is the documented single-tenant public-table exception.
- No SELECT/UPDATE/DELETE policies: the public cannot read, modify, or
  delete messages. Only the service role (dashboard) can, which bypasses RLS.

## Notes
1. Re-running this migration is safe: table and policy use IF NOT EXISTS /
   DROP IF EXISTS guards.
2. No user_id / auth.users linkage — this is a public contact form, not
   per-user data.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  is_read boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_insert_contact_messages" ON contact_messages;
CREATE POLICY "public_insert_contact_messages"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);

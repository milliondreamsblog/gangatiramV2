// Run once per environment with node --env-file=.env.local scripts/migrate-gangasagar.mjs
import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL);
await sql`
  CREATE TABLE IF NOT EXISTS gangasagar_offerings (
    id serial PRIMARY KEY,
    reference text NOT NULL UNIQUE,
    name text NOT NULL,
    whatsapp text NOT NULL,
    amount integer NOT NULL CHECK (amount = 101),
    screenshot bytea NOT NULL,
    screenshot_mime text NOT NULL,
    screenshot_filename text NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now(),
    status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'verified', 'fulfilled', 'review')),
    utr text UNIQUE,
    CHECK (status NOT IN ('verified','fulfilled') OR utr IS NOT NULL)
  )
`;
await sql`SELECT id, reference, amount, name, whatsapp, screenshot, screenshot_mime,
  screenshot_filename, created_at, status, utr FROM gangasagar_offerings LIMIT 0`;
console.log("Gangasagar offering schema ready.");

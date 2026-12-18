# Chi's Job sweep

A small CRM and job sweep for ESG roles (ESG consultant / specialist / manager), built on the same code as Productie Zwartboek.

- **Overview** — new roles from the last sweep, roles ready to apply for, applications awaiting a reply, follow-ups, assignments, closed and passed roles.
- **Pipeline**, **Consultancies & Firms**, **Target Companies**, **Network** — people and organisations to keep in touch with.
- **Freelance & Interim** / **Contract & Permanent** — jobs found by the sweep or added by hand.
- **Assignments** — booked work, pencils and time off on a year calendar.

## Setup
1. Create a Supabase project and run `supabase.sql` in its SQL editor.
2. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` on Vercel (or edit the defaults in `src/supabase.js`).
3. Deploy on Vercel from this repo (framework: Vite).

The app has no login: anyone with the site URL can read and edit the data.

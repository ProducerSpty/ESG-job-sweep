# Chi's Job sweep — notes for Claude

Job sweep + CRM for Chi, an ESG Consultant / ESG Specialist / ESG Manager (ESG reporting under CSRD/ESRS, EU Taxonomy, GRI, SFDR; audit / assurance readiness). Copied from Productie Zwartboek (Jurrien's film CRM, repo ProducerSpty/Productie-Zwartboek) on 18 Dec 2026. React + Vite (no TypeScript), Supabase, Vercel. Maintained by Jurrien for now.

## Data
One Supabase table `crm_data (key TEXT PRIMARY KEY, data JSONB)` (see `supabase.sql`). Keys are the same as in Productie Zwartboek, only the labels differ:

| Key | Shown as |
|---|---|
| `pipeline` | Pipeline (contacts: Radar / Reached out to me / Replied / Won / Archived) |
| `agencies` | Consultancies & Firms |
| `brands` | Target Companies |
| `crew` | Network |
| `jobs` | Freelance & Interim (`type: 'Freelance'`) and Contract & Permanent (`type: 'Contract'`) |
| `bookings` | Assignments & Availability |
| `lastSweep`, `bookingYears` | sweep / calendar metadata |

## "Run sweep Chi"
Full instructions are at the top of `src/sweep.js`. Search list: `sweepSearches()` in `src/sweep.js`, or `window.jobsweep.searches()` on the live app. Triggers: "Run sweep Chi" (all), "Run sweep Chi NL", "Run sweep Chi PL", "Run sweep Chi EU".

Focus: the Netherlands; English-speaking companies in Poland; companies that work with or for the EU (Brussels, Luxembourg, remote EU). Save roles with `await window.jobsweep.importSweep([...])` on the live app in Chrome. Report overdue pipeline contacts via `window.jobsweep.overdueContacts()` in chat; never write to the pipeline during a sweep.

LinkedIn's job search changed in Dec 2026 (AI search, redirects to /jobs/search-results/, ignores the contract filter) — see the notes in `src/sweep.js`.

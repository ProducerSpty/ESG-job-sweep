// Weekly keep-alive: Supabase pauses free projects after ~7 days without
// activity. Vercel Cron (see vercel.json) calls this once a week; it reads one
// row so the database counts as active. Read-only — it never changes data.
const SUPABASE_URL = process.env.VITE_SUPABASE_URL || 'https://aadvsbffgoueejrvuguy.supabase.co'
const SUPABASE_KEY = process.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_VsegCx8K8fsmowRKbziMOQ_pZHzWvSY'

export default async function handler(req, res) {
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/crm_data?select=key&limit=1`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
    })
    res.status(r.ok ? 200 : 502).json({ ok: r.ok, status: r.status, at: new Date().toISOString() })
  } catch (e) {
    res.status(502).json({ ok: false, error: String(e) })
  }
}

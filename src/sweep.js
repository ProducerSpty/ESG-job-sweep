/*
 * ===========================================================================
 *  SWEEP INSTRUCTIONS — "Run sweep Chi"
 * ===========================================================================
 *
 *  Chi's Job sweep: a job sweep + CRM for an ESG Consultant / ESG Specialist /
 *  ESG Manager. She helps companies report their ESG data (CSRD / ESRS, EU
 *  Taxonomy, GRI, SFDR) and prepare for sustainability audits / assurance.
 *  Copied from Productie Zwartboek (Jurrien's film CRM) on 18 Dec 2026.
 *  The same instructions live in CLAUDE.md — keep both in sync.
 *
 *  FOCUS (as stated 18 Dec 2026):
 *    - the Netherlands
 *    - Poland: English-speaking companies only (international firms, shared
 *      service centres, Big Four, consultancies)
 *    - companies that work with or for the EU (Brussels, Luxembourg, remote EU)
 *
 *  Run it with the Claude in Chrome extension in a Chrome signed in to
 *  LinkedIn. THE SEARCH LIST IS GENERATED: call sweepSearches() below (or
 *  window.jobsweep.searches() on the live app). Don't hand-type URLs.
 *
 *  TRIGGERS (SWEEP.triggers):
 *    "Run sweep Chi"     → everything: Netherlands, Poland, EU (~26 loads)
 *    "Run sweep Chi NL"  → Netherlands only
 *    "Run sweep Chi PL"  → Poland only
 *    "Run sweep Chi EU"  → Brussels / Luxembourg / EU-remote only
 *  FIRST RUN 18 Dec 2026 (past month, from Jurrien's LinkedIn): 24 roles saved.
 *  Job searches work well; the NL and Brussels/Luxembourg markets are rich.
 *  Post searches were weak (mostly old or off-topic posts) — they work better
 *  from an account whose network is in ESG. The remote filter (f_WT) is also
 *  dropped by the new search, so "EU · remote" returns on-site roles too.
 *  Polish-language ads (e.g. Cushman & Wakefield) usually need Polish: skip.
 *  All geoIds verified.
 *
 *  LINKEDIN'S NEW JOB SEARCH (Dec 2026) — learned on Jurrien's sweep:
 *    - /jobs/search/ now redirects to /jobs/search-results/ ("AI search"). It
 *      ranks by relevance and returns many loosely related jobs, so YOU do the
 *      filtering. The f_JT (contract) filter is dropped by the redirect, so a
 *      "contract" search returns every job type — read the type on the card or
 *      the job page. geoId and f_TPR (time window) still work.
 *    - Result cards: div[role="button"][componentkey] whose text contains
 *      "ago"; the 10-digit job id is the first /\d{10}/ in the card's HTML.
 *      The first line of <main> is "N results", the next one the location.
 *      Scroll the list a few times before reading.
 *    - Chrome tool: keep "=" out of returned text (it gets blocked); navigate
 *      can't be inside browser_batch — send navigate + read calls in sequence.
 *    - Job pages /jobs/view/<id>/ still work; read the text after "About the job".
 *
 *  1. JOB SEARCHES: every entry from sweepSearches(), past week.
 *  2. POST SEARCHES (people hiring): each country's postSearches, sorted by
 *     latest. Posts that describe a concrete role → save as a job (Freelance
 *     unless the post says otherwise), sourceUrl = post URL if exposed,
 *     otherwise the posts-search URL, notes = who posted + one-line summary.
 *     Ignore posts older than ~6 weeks.
 *  3. SAVE: open https://esg-job-sweep.vercel.app in Chrome and call
 *       await window.jobsweep.importSweep([{ role, company, type, location,
 *         sector, priority, sourceUrl, notes }, ...])
 *     It de-duplicates (LinkedIn job id, URL, company+role), sets isNew, and
 *     saves `jobs` + `lastSweep`. type: 'Freelance' for freelance / interim /
 *     ZZP / day-rate roles, 'Contract' for fixed-term AND permanent roles
 *     (start notes with "Permanent, full-time."). Note the language
 *     requirement — for Poland only keep roles that work in English.
 *     The sandbox can't reach Supabase; the browser can.
 *  4. REPORT overdue pipeline contacts (14+ days) from
 *     window.jobsweep.overdueContacts() — in chat only. NEVER write to the
 *     pipeline during a sweep.
 *  5. SKIP: interns, trainees, graduates, working students, junior and
 *     assistant roles; ESG *investment* roles (portfolio manager, fund ESG
 *     analyst, ESG ratings sales) unless they are about reporting; pure data
 *     engineering; EHS / health & safety officer roles; energy-auditor /
 *     building-installation roles; sales roles; anything not about corporate
 *     ESG reporting, sustainability strategy or assurance readiness.
 *     Priority guide: ★5 CSRD/ESG reporting lead or assurance-readiness role
 *     at a good firm in her focus area; ★4 ESG/sustainability manager or
 *     consultant with reporting in scope; ★3 related (sustainability manager,
 *     ESG analyst at a corporate); ★2 stretch.
 *
 *  REPORT FORMAT (chat): roles added grouped by area (NL / PL / EU) with
 *  stars, hiring posts worth a look, what was skipped and why, overdue
 *  contacts. Keep LinkedIn activity to these searches.
 * ===========================================================================
 */

// English titles. With LinkedIn's AI search, two compact groups are enough.
const EN = {
  roles:
    '"ESG Consultant" OR "ESG Specialist" OR "ESG Manager" OR "ESG Lead" OR "Head of ESG" OR "ESG Reporting Manager" OR "Sustainability Consultant" OR "Sustainability Manager" OR "ESG Analyst"',
  reporting:
    '"ESG Reporting" OR "Sustainability Reporting" OR CSRD OR ESRS OR "EU Taxonomy" OR "Non-Financial Reporting" OR "Sustainability Assurance" OR "ESG Assurance" OR "ESG Audit"',
}
// Dutch titles (Netherlands)
const NL =
  '"ESG specialist" OR "ESG adviseur" OR "ESG consultant" OR Duurzaamheidsadviseur OR Duurzaamheidsmanager OR Duurzaamheidsverslaggeving OR "CSRD specialist" OR "Adviseur duurzaamheid" OR "Specialist duurzaamheidsrapportage"'
// Polish titles — international companies in Poland often still use these
// titles for English-speaking roles; check the language requirement.
const PL =
  '"Specjalista ds. ESG" OR "Kierownik ds. ESG" OR "Konsultant ESG" OR "Raportowanie ESG" OR "Specjalista ds. zrównoważonego rozwoju" OR "Raportowanie niefinansowe"'

export const SWEEP = {
  trigger: 'Run sweep Chi',
  appUrl: 'https://esg-job-sweep.vercel.app',
  profile: 'ESG Consultant / ESG Specialist / ESG Manager — ESG reporting (CSRD/ESRS) and audit readiness',
  keywords: {
    english: [
      'ESG Consultant', 'ESG Specialist', 'ESG Manager', 'ESG Lead', 'Head of ESG', 'ESG Reporting Manager',
      'Sustainability Consultant', 'Sustainability Manager', 'ESG Analyst', 'ESG Reporting', 'Sustainability Reporting',
      'CSRD', 'ESRS', 'EU Taxonomy', 'Non-Financial Reporting', 'Sustainability Assurance', 'ESG Assurance', 'ESG Audit',
    ],
    dutch: ['ESG specialist', 'ESG adviseur', 'ESG consultant', 'Duurzaamheidsadviseur', 'Duurzaamheidsmanager',
      'Duurzaamheidsverslaggeving', 'CSRD specialist', 'Adviseur duurzaamheid', 'Specialist duurzaamheidsrapportage'],
    polish: ['Specjalista ds. ESG', 'Kierownik ds. ESG', 'Konsultant ESG', 'Raportowanie ESG',
      'Specjalista ds. zrównoważonego rozwoju', 'Raportowanie niefinansowe'],
  },
  countries: {
    Netherlands: {
      group: 'nl',
      geoId: '102890719',
      queries: { roles: EN.roles, reporting: EN.reporting, dutch: NL },
      // Amsterdam Area geoId (location=<name> is ignored by the new search and falls back to
      // the account's own location, e.g. Warsaw — found 18 Dec 2026). Country-wide covers the rest.
      cities: [{ name: 'Amsterdam Area', geoId: '90010383', queries: ['roles', 'reporting'] }],
      countryWide: true,
      postSearches: ['ESG specialist gezocht', 'CSRD consultant gezocht', 'duurzaamheidsadviseur gezocht', 'freelance ESG consultant'],
    },
    Poland: {
      group: 'pl',
      geoId: '105072130',
      queries: { roles: EN.roles, reporting: EN.reporting, polish: PL },
      cities: [
        { name: 'Warsaw', geoId: '105076658', queries: ['roles', 'reporting'] },
        { name: 'Kraków', geoId: '103263110', queries: ['roles'] },
        { name: 'Wrocław', geoId: '90009834', queries: ['roles'] }, // metropolitan area
      ],
      countryWide: true,
      postSearches: ['hiring ESG specialist Poland', 'szukamy specjalisty ESG'],
    },
    EU: {
      group: 'eu',
      // Companies that work with or for the EU: Brussels + Luxembourg, and remote roles across the EU
      geoId: '91000000', // "European Union" region (verified 18 Dec 2026)
      queries: { roles: EN.roles, reporting: EN.reporting },
      cities: [
        { name: 'Brussels', geoId: '90009604', queries: ['roles', 'reporting'] },
        { name: 'Luxembourg', geoId: '104042105', queries: ['roles'] }, // country (verified 18 Dec 2026)
      ],
      remoteOnly: true, // the region-wide search is remote roles only
      postSearches: ['hiring CSRD consultant', 'looking for ESG reporting consultant freelance'],
    },
  },
  triggers: {
    'Run sweep Chi': ['nl', 'pl', 'eu'],
    'Run sweep Chi NL': ['nl'],
    'Run sweep Chi PL': ['pl'],
    'Run sweep Chi EU': ['eu'],
  },
  // Not searched automatically — worth a manual look now and then
  localBoards: {
    Netherlands: ['Indeed NL', 'Nationale Vacaturebank', 'Werkzoeken.nl', 'Freelance.nl / Hoofdkraan (freelance & interim)'],
    Poland: ['pracuj.pl (filter: English)', 'justjoin.it is IT-only — skip', 'Antal / Hays Poland (ESG recruiters)'],
    EU: ['EPSO / EU Careers (EU institutions)', 'EuroBrussels', 'Eurobrussels-style boards for consultancies'],
  },
  timeWindow: { regular: 'r604800', firstPass: 'r2592000' },
  skip: [
    'junior', 'intern', 'internship', 'stage', 'stagiair', 'trainee', 'graduate', 'werkstudent', 'working student',
    'assistant', 'assistent', 'stażysta', 'staż', 'praktykant', 'asystent', 'praktyki',
  ],
  overdueDays: 14,
}

// Every LinkedIn search for a sweep, in order: [{ label, url }]
// groups: 'nl', 'pl', 'eu' (default: all)
export function sweepSearches({ firstPass = false, groups = ['nl', 'pl', 'eu'] } = {}) {
  const tpr = firstPass ? SWEEP.timeWindow.firstPass : SWEEP.timeWindow.regular
  const J = 'https://www.linkedin.com/jobs/search/?keywords='
  const P = 'https://www.linkedin.com/search/results/content/?keywords='
  const enc = encodeURIComponent
  const out = []
  for (const [area, c] of Object.entries(SWEEP.countries)) {
    if (!groups.includes(c.group)) continue
    for (const city of c.cities) {
      const where = city.geoId ? `&geoId=${city.geoId}` : `&location=${enc(city.location)}`
      const flag = city.verify ? ' · ⚠ verify geoId' : ''
      for (const qName of city.queries || Object.keys(c.queries)) {
        out.push({ label: `${city.name} · ${qName}${flag}`, url: `${J}${enc(c.queries[qName])}${where}&f_TPR=${tpr}` })
      }
    }
    if (c.countryWide || c.remoteOnly) {
      const flag = ''
      for (const [qName, q] of Object.entries(c.queries)) {
        if (c.remoteOnly) out.push({ label: `${area} · ${qName} · remote${flag}`, url: `${J}${enc(q)}&geoId=${c.geoId}&f_WT=2&f_TPR=${tpr}` })
        else out.push({ label: `${area} · ${qName} · country-wide`, url: `${J}${enc(q)}&geoId=${c.geoId}&f_TPR=${tpr}` })
      }
    }
    for (const phrase of c.postSearches) {
      out.push({ label: `${area} · posts · ${phrase}`, url: `${P}${enc(phrase)}&sortBy=%22date_posted%22` })
    }
  }
  return out
}

/* ---------------- helpers used by window.jobsweep (see App.jsx) ---------------- */

const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '')

// LinkedIn job id from a URL like /jobs/view/1234567890 or ?currentJobId=1234567890
export function linkedinJobId(url) {
  const m = String(url || '').match(/(?:jobs\/view\/|currentJobId=)(\d{6,})/)
  return m ? m[1] : ''
}

function cleanUrl(url) {
  return String(url || '').trim().replace(/[?#].*$/, '').replace(/\/$/, '').toLowerCase()
}

export function isDuplicateJob(candidate, existing) {
  const id = linkedinJobId(candidate.sourceUrl)
  const url = cleanUrl(candidate.sourceUrl)
  const key = norm(candidate.company) + '|' + norm(candidate.role)
  return existing.some((j) => {
    if (id && linkedinJobId(j.sourceUrl) === id) return true
    if (url && cleanUrl(j.sourceUrl) === url) return true
    return norm(j.company) && norm(j.role) && norm(j.company) + '|' + norm(j.role) === key
  })
}

const SKIP_RE = new RegExp('\\b(' + SWEEP.skip.join('|') + ')\\b', 'i')

// Turn raw sweep results into job records; returns { toAdd, duplicates, skipped, invalid }
export function prepareSweepJobs(raw, existing, { today, now, makeId }) {
  const toAdd = []
  const duplicates = []
  const skipped = []
  const invalid = []
  for (const r of raw || []) {
    const role = String(r.role || r.title || '').trim()
    if (!role) {
      invalid.push(r)
      continue
    }
    if (SKIP_RE.test(role)) {
      skipped.push(role)
      continue
    }
    const job = {
      id: makeId(),
      company: String(r.company || '').trim(),
      role,
      type: /contract/i.test(r.type) ? 'Contract' : 'Freelance',
      location: String(r.location || '').trim(),
      sector: String(r.sector || '').trim(),
      priority: Number(r.priority) || 0,
      status: 'New',
      sourceUrl: String(r.sourceUrl || r.url || '').trim(),
      notes: String(r.notes || '').trim(),
      dateAdded: today,
      isNew: true,
      sweep: 'Chi',
      createdAt: now,
      updatedAt: now,
      statusChangedAt: now,
    }
    if (isDuplicateJob(job, [...existing, ...toAdd])) {
      duplicates.push(`${job.role}${job.company ? ' @ ' + job.company : ''}`)
      continue
    }
    toAdd.push(job)
  }
  return { toAdd, duplicates, skipped, invalid }
}

// Pipeline contacts not contacted in `days`+ days (or never); archived ones ignored
export function overdueContacts(pipeline, today, days = SWEEP.overdueDays) {
  const dayMs = 86400000
  return (pipeline || [])
    .filter((r) => r.stage !== 'Archived')
    .map((r) => {
      const since = r.lastContact ? Math.round((new Date(today + 'T00:00:00') - new Date(r.lastContact + 'T00:00:00')) / dayMs) : null
      return { name: r.name, company: r.company || '', stage: r.stage, lastContact: r.lastContact || null, daysSince: since }
    })
    .filter((c) => c.daysSince === null || c.daysSince >= days)
    .sort((a, b) => (b.daysSince ?? 1e9) - (a.daysSince ?? 1e9))
}

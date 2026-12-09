# Primavera P6 & Project Controls Cluster — Final Measured Report

Date: 2026-12-04 · Status: **content + integration complete; one verification build pending (memory)**

## What was built (measured, not estimated)

| Category | File | Pages |
|---|---|---:|
| Hubs & directories | hub-pages.ts | 18 |
| Software | software-pages.ts | 20 |
| Roles | role-pages.ts | 14 |
| Industries | industry-pages.ts | 12 |
| Countries | country-pages.ts | 15 |
| Cities | city-pages.ts | 34 |
| Interview proxy support | interview-pages.ts | 17 |
| Deliverable/service job support | proxy-job-support-pages.ts | 11 |
| Technical knowledge base | technical-knowledge-pages.ts | 16 |
| AI / next-gen controls | ai-automation-pages.ts | 7 |
| Training & certification | training-pages.ts | 9 |
| Profile engineering | profile-engineering-pages.ts | 6 |
| Candidate marketing / get-scheduled | candidate-marketing-pages.ts | 6 |
| **Total new pages** | | **185** |

- Distinct slugs: **185 / 185** (zero duplicates).
- Route files generated: **185** `app/<slug>/page.tsx` (0 skipped, 0 overwrites).
- Site total after cluster: **2,355** `app/page.tsx` routes.

## Verification performed

- **TypeScript**: `tsc --noEmit --skipLibCheck` → **exit 0, zero errors** (covers all 13 new data
  files, `index.ts`, and the five edited shared files).
- **Reference integrity**: every href wired into the nav, footer and homepage tech card (32 links)
  resolves to a generated route — **0 missing**.
- **Slug discipline**: all 185 slugs have ≥3 kebab segments; `countrySlug` values in the city
  breadcrumb map all match real country-page slugs.
- **No-orphan wiring**: country→city and master-hub→all-pages link injection runs in `index.ts`.

## Pending (NOT a code defect)

1. **`npm run build`** — the background build was **killed by the Claude Code harness because the
   system ran critically low on memory while idle**. The harness explicitly notes this "is not a
   failure of the command" and says not to auto-restart it. It must be re-run manually when memory
   is available. The TypeScript gate above already confirms the cluster type-checks.
2. **`node scripts/gen-primavera-llms.mjs`** — must run *after* a successful build (it reads
   `out/<slug>/index.html`). It injects a comment-delimited, idempotent section into
   `public/llms.txt` and `public/llms-full.txt`; nothing else in those files is touched.

### Commands to finish (run manually, in order)

```bash
npm run build
node scripts/gen-primavera-llms.mjs
```

## Additive-safety confirmation

- No existing page, route, URL, H1, title, meta, canonical, structured data, internal link,
  price, policy, blog, redirect, theme or branding was modified.
- Shared-file edits are append-only: `landing-pages.ts` (spread), `LandingPageTemplate.tsx`
  (new branch + set), `navigation.ts` (new entries), `technologies.ts` (one new card),
  `Footer.tsx` (new array + section).
- Not committed, not pushed, not deployed.

## Accuracy & compliance

- Software facts limited to the verified Dec-2026 ecosystem (Primavera P6 Professional 26 / EPPM
  26 / Oracle Primavera Cloud; the Microsoft Project / Asta / Deltek / SYNCHRO / Power BI
  landscape). No invented sub-releases.
- No fabricated vacancies, salaries, market sizes, growth %, keyword volumes or employer
  relationships. No fake local offices, LocalBusiness entities, testimonials or success rates.
- Positioning is authorized throughout: coaching, mock interviews, real-time guidance, and
  mentoring on the candidate's own work — never impersonation, concealed assessment
  participation, fabricated experience, or guaranteed interviews/jobs. Hiring decisions are
  stated as the employer's alone.
- AI pages explicitly distinguish deterministic CPM, rule-based automation, statistical/Monte
  Carlo methods, machine learning and generative AI, and keep a qualified planner in the loop.
- Certification pages direct candidates to AACE / PMI to verify current eligibility and exam rules.

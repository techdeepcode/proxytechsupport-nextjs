# Primavera P6 Cluster — Interview-Vertical Extension: Final Report

Date: 2026-12-04 · Additive extension of the existing Primavera P6 / Project Controls cluster.
Interview search intent ONLY. India excluded. **Not committed / pushed / deployed.**

## Objective
The cluster's Job Support coverage was far broader than its interview coverage. This extension
broadens the **interview** vertical across the same countries, cities, roles, software and
technical specializations — without creating any new Job Support, Profile Engineering, Candidate
Marketing, Get-Interview-Scheduled, Resume, LinkedIn or Bootcamp pages.

## Audit (before)
18 interview pages existed (interview-proxy-support + 2 interview resources):
hub, P6 scheduler, Oracle Primavera Cloud, Asta, Deltek Acumen; 6 roles (planning engineer,
project scheduler, project controls engineer, data centre scheduler, EPC planning engineer, cost
control engineer); 5 countries (USA, UK, Saudi Arabia, UAE, Australia); technical-interview
exercises; planning-engineer scenario questions. (The 3 `get-interview-scheduled` pages are a
separate service and were left untouched.)

## Measured counts (interview-related only)

| Category | Existing | Newly added | Total |
|---|---:|---:|---:|
| Interview commercial pages (country/city/role/software/industry proxy support) | 16 | 74 | 90 |
| Interview technical resources (exercises + topic Q&A) | 2 | 10 | 12 |
| — Country interview pages | 5 | 11 | 16 |
| — City interview pages | 0 | 34 | 34 |
| — Role interview pages | 6 | 10 | 16 |
| — Software/tool interview pages | 4 | 9 | 13 |
| — Industry interview pages | 0 | 10 | 10 |
| — Technical-specialization interview Q&A | 2 | 10 | 12 |
| Interview hub | 1 | 0 | 1 |
| **Total new interview URLs** | | **84** | |

New countries (11): Canada, Ireland, Germany, Netherlands, Qatar, Oman, Singapore, Malaysia,
Switzerland, Denmark, New Zealand.
New cities (34): the complete existing Job Support city registry, mirrored with interview intent
and distinct local angles (10 USA, 3 Canada, 3 UK, 2 Ireland, 3 Saudi, 2 UAE, 1 Qatar, 4
Australia, 2 Germany, 2 Netherlands, 2 Malaysia).
New roles (10), software (9), industries (10), topic Q&A (10).

## New files (8)
- `data/primavera/interview-shared.ts` — builder + interview FAQ generators + spoke anchors.
- `data/primavera/interview-country-pages.ts` (11)
- `data/primavera/interview-city-pages.ts` (34, + breadcrumb map)
- `data/primavera/interview-role-pages.ts` (10)
- `data/primavera/interview-software-pages.ts` (9)
- `data/primavera/interview-industry-pages.ts` (10)
- `data/primavera/interview-topic-pages.ts` (10)
- 84 generated `app/<slug>/page.tsx` route files.

## Modified existing files (additive only) + reason
- `data/primavera/index.ts` — import + spread the 6 new arrays into `allPrimaveraClusterPages`;
  add interview-country→city link injection; add interview-hub sub-index loop; export
  `primaveraInterviewCityBreadcrumbMap`. (Required for sitemap + no-orphan discovery.)
- `components/LandingPageTemplate.tsx` — add an interview breadcrumb branch (nest interview pages
  under the interview hub; interview cities under their interview country) + import the interview
  city map. (Breadcrumbs for the new pages; does not alter non-interview rendering.)
- `components/Footer.tsx` — add 8 interview links to the existing Primavera footer section.
- `scripts/gen-primavera-cluster-pages.mjs` + `scripts/gen-primavera-llms.mjs` — upgraded to
  derive slugs from the compiled runtime array (handles template-literal slugs) and to cover the
  interview categories.
- `public/llms.txt` + `public/llms-full.txt` — regenerated cluster section (269 entries).

No homepage tech card added (the existing Primavera card is reused, per spec). `data/navigation.ts`
and `data/technologies.ts` were **not** changed in this extension.

## Validation
- TypeScript: `tsc --noEmit --skipLibCheck` → exit 0, zero errors.
- Route generation: 269 slugs, **84 created, 185 skipped** (existing preserved; idempotent).
- Production build: `npm run build` → **exit 0**; all sampled new interview pages rendered to `out/`.
- Orphans: runtime check over every page's related links → **0 orphans** among the 84 new pages.
- Duplicates: **0 duplicate slugs** across the 269-page cluster.
- Sitemap: new interview URLs present in `out/sitemap.xml` (auto-generated from `allLandingPages`).
- llms.txt / llms-full.txt: cluster section regenerated; robots.txt present and unchanged.
- Geographic exclusion: **no India** targeting anywhere in the cluster (verified).
- Site totals after extension: 2,439 `app/page.tsx` routes; 2,657 `out/` HTML pages.

## Compliance
- Interview intent only; no new job-support/profile/marketing/get-scheduled pages.
- Positioning is authorized throughout: mock interviews, interview coaching and real-time
  guidance; explicit "no impersonation, no covert assessment participation, no guaranteed
  selection; hiring decisions are the employer's alone." No fabricated employer assessment
  questions; no local-office claims; no invented salaries/vacancies/market stats.
- Software facts limited to the verified Dec-2026 ecosystem; no invented sub-release versions.

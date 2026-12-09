# Primavera P6 & Project Controls Cluster — Implementation Checklist

Additive global business vertical for Proxy Tech Support. STRICTLY ADDITIVE — no existing
page, route, metadata, content, branding or redirect is modified except narrowly-scoped
additive registrations (nav, homepage card, footer, breadcrumb branch, landing-pages spread).

DO NOT COMMIT / PUSH / DEPLOY.

## Architecture (mirrors data/kubernetes cluster)
- Page data: `data/primavera/*.ts` — compact `LandingPageConfig` objects via `p6Page()`/`relatedLinks()` in `shared.ts`.
- Aggregate: `data/primavera/index.ts` → `allPrimaveraClusterPages` (+ no-orphan hub wiring + city breadcrumb map).
- Register: import + spread into `data/landing-pages.ts` `allLandingPages` → auto-feeds `app/sitemap.ts`.
- Routes: `scripts/gen-primavera-cluster-pages.mjs` → `app/<slug>/page.tsx` (idempotent, never overwrites).
- LLM discovery: `scripts/gen-primavera-llms.mjs` → section in `public/llms.txt` + `public/llms-full.txt` (after build).
- Render: `components/LandingPageTemplate.tsx` (+ additive breadcrumb branch for this cluster).
- Rule: every slug must have ≥3 kebab segments (gen-script regex requirement).

## Progress
- [x] shared.ts (factory, highlights, FAQ generators, hub/spoke anchors, EXISTING links)
- [x] hub-pages.ts (18)
- [x] interview-pages.ts (17)
- [x] proxy-job-support-pages.ts (11)
- [x] profile-engineering-pages.ts (6)
- [x] candidate-marketing-pages.ts (6)
- [x] country-pages.ts (15)
- [x] city-pages.ts (34)
- [x] software-pages.ts (20)
- [x] role-pages.ts (14)
- [x] industry-pages.ts (12)
- [x] technical-knowledge-pages.ts (16)
- [x] ai-automation-pages.ts (7)
- [x] training-pages.ts (9)
- [x] index.ts + landing-pages.ts registration (allPrimaveraClusterPages spread after Kubernetes)
- [x] gen scripts + run page generation (185 app/<slug>/page.tsx created, 0 skipped)
- [x] shared integration — breadcrumb branch (LandingPageTemplate.tsx), nav (jobSupportLinks + interviewNavLinks), homepage tech card (technologies.ts), footer section (Footer.tsx)
- [x] TypeScript gate: `tsc --noEmit --skipLibCheck` → exit 0, zero errors
- [ ] `npm run build` — BLOCKED: background build killed by harness for low system memory (NOT a code failure). Re-run when memory frees up.
- [ ] `node scripts/gen-primavera-llms.mjs` — run AFTER a successful build (reads out/<slug>/index.html)
- [x] docs + final measured report (this folder)

## TOTAL: 185 additive pages across 13 data files (all slugs unique; all cross-links resolve to real routes).
Site total after cluster: 2,355 app/page.tsx routes.

## Fixed hub / spoke slugs (already referenced in shared.ts — DO NOT change)
Master hubs:
- project-controls-proxy-support            (broad master hub — cluster index)
- primavera-p6-proxy-support                 (Oracle Primavera ecosystem hub)
- primavera-p6-proxy-job-support             (core P6 job support service)
- planning-engineer-proxy-support
- project-scheduler-proxy-support
- construction-scheduling-proxy-support

Directory / category hubs:
- project-controls-software-job-support      (software directory)
- project-controls-roles-job-support         (roles directory)
- project-controls-proxy-support-countries   (countries directory)
- project-controls-proxy-support-cities      (cities directory)
- project-controls-industries-job-support    (industries directory)
- primavera-p6-technical-knowledge-base      (knowledge directory)
- primavera-p6-interview-proxy-support       (interview hub)
- primavera-p6-training-job-support          (training hub)
- ai-project-controls-job-support            (AI hub)
- project-controls-profile-engineering       (profile hub)
- project-controls-candidate-marketing       (candidate-marketing hub)
- project-controls-get-interview-scheduled   (get-scheduled hub)

Software spokes (software-pages.ts): primavera-p6-professional-job-support, primavera-p6-eppm-proxy-job-support,
oracle-primavera-cloud-proxy-job-support, primavera-unifier-job-support, microsoft-project-job-support,
asta-powerproject-job-support, deltek-acumen-fuse-job-support, synchro-4d-job-support, power-bi-project-controls-job-support (+ more).

Role spokes (role-pages.ts): planning-engineer-proxy-job-support, project-scheduler-proxy-job-support,
project-controls-engineer-proxy-job-support, data-center-scheduler-proxy-job-support (+ more).

Industry spokes (industry-pages.ts): data-center-scheduling-job-support, epc-project-scheduling-job-support,
oil-gas-project-planning-job-support (+ more).

Country spokes (country-pages.ts): usa-primavera-p6-proxy-job-support, uk-primavera-p6-proxy-job-support,
saudi-arabia-primavera-p6-proxy-job-support, uae-primavera-p6-proxy-job-support (+ more).

## Verified existing routes to cross-link (never duplicate/modify)
/interviews/2026-06-22-primavera-p6-scheduler-interview-questions-critical-path-baseline-wbs/,
/proxy-interview-support/, /proxy-job-support/, /get-interview-scheduled/,
/job-application-candidate-marketing/, /production-issue-support/, /struggling-in-job-developer-help/,
/interview-questions/, /knowledge-base/, /job-support-usa/, /job-support-uk/, /blog/.

## Accuracy & compliance guardrails
- Oracle Primavera P6 Professional 26 / P6 EPPM 26 / Oracle Primavera Cloud — do NOT invent sub-release versions.
- No fabricated job vacancies, salaries, market sizes, growth %, keyword volumes, employer relationships.
- No fake local offices / LocalBusiness entities / testimonials / success rates.
- Authorized positioning only: coaching, mock interviews, real-time guidance, mentoring on candidate's own work.
  Never advertise impersonation, concealed assessment participation, fabricated experience, or guaranteed outcomes.
- Distinguish observed Dec 2026 facts from 2027 forecasts.

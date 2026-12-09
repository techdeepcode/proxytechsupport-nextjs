# Primavera P6 & Project Controls Cluster — Architecture

A permanent, strictly-additive global business vertical for Proxy Tech Support covering Oracle
Primavera P6, Oracle Primavera Cloud, planning engineering, project scheduling, project
controls, construction scheduling, EVM, schedule risk, forensic/delay analysis, AI-powered
project controls, training and the full commercial funnel (job support, interview proxy support,
profile engineering, candidate marketing, get-interview-scheduled).

It mirrors the proven `data/kubernetes` cluster pattern exactly, so it inherits the same SEO,
metadata, breadcrumb, sitemap and llms behaviour as the rest of the site.

## File map

```
data/primavera/
  shared.ts                     Factory (p6Page, relatedLinks), highlight sets, 7 FAQ
                                generators, all hub/spoke anchor links, EXISTING-route links.
  hub-pages.ts            (18)  Master hub + ecosystem/service hubs + category directories.
  software-pages.ts       (20)  P6 Professional/EPPM, OPC, Unifier, MS Project, Asta, Acumen,
                                SYNCHRO, Power BI, Open Plan, Cobra, Safran, InEight, EcoSys…
  role-pages.ts           (14)  Planning Engineer, Scheduler, Controls Engineer, Data Centre
                                Scheduler, Cost Engineer, Delay Analyst, Lead/Manager…
  industry-pages.ts       (12)  Data centre, EPC, oil & gas/LNG, rail/metro, pharma, power,
                                mining, semiconductor, infrastructure, construction…
  country-pages.ts        (15)  USA, UK, Canada, Ireland, Germany, Netherlands, Saudi Arabia,
                                UAE, Qatar, Oman, Australia, Singapore, Malaysia, Switzerland, Denmark.
  city-pages.ts           (34)  City spokes nested under their country (breadcrumb map).
  interview-pages.ts      (17)  Software/role/country interview proxy support + exercises.
  proxy-job-support-pages (11)  Deliverable/service pages: recovery, baseline, update,
                                resource/cost loading, DCMA review, EVM, QSRA, forensic delay,
                                reporting, onboarding, negative-float troubleshooting.
  technical-knowledge-pages(16) Educational concept guides: CPM, float, relationships, WBS,
                                EPS/OBS/WBS/CBS, baselines/variance, EVM, DCMA, Monte Carlo,
                                delay methods, 4D BIM, line-of-balance, AWP, rolling-wave, P6→Power BI.
  ai-automation-pages.ts   (7)  AI/next-gen controls: automated health checks, risk prediction,
                                optimization, progress monitoring, digital twin, AI reporting, forecasting.
  training-pages.ts        (9)  P6 fundamentals/advanced, controls engineering, EVM, risk,
                                Power BI, AACE (PSP/CCP/EVP), PMI-SP, career transition.
  index.ts                      allPrimaveraClusterPages aggregate + no-orphan wiring +
                                primaveraCityBreadcrumbMap re-export.
scripts/
  gen-primavera-cluster-pages.mjs  Auto-discovers slugs → writes app/<slug>/page.tsx (idempotent).
  gen-primavera-llms.mjs           Injects an llms.txt / llms-full.txt section (run after build).
```

## Shared, narrowly-scoped additive integrations

| File | Change |
|------|--------|
| `data/landing-pages.ts` | Import + spread `...allPrimaveraClusterPages` into `allLandingPages` (feeds `app/sitemap.ts`). |
| `components/LandingPageTemplate.tsx` | `PRIMAVERA_CLUSTER_SLUGS` set + a breadcrumb branch (city pages nest under country via `primaveraCityBreadcrumbMap`) + hero-metrics-aside opt-in. |
| `data/navigation.ts` | 1 visible + 7 hidden entries in `jobSupportLinks`; 2 entries in `interviewNavLinks`. |
| `data/technologies.ts` | 1 homepage tech card (`primavera-project-controls`). |
| `components/Footer.tsx` | `primaveraClusterLinks` array + one rendered footer section. |

Nothing existing is removed, renamed or re-pointed. Every change only appends.

## Connected-graph / no-orphan design

- Each page carries contextual `relatedLinks` (2 geo + 2 tech/hub + 1 problem + 1 proxy + a blog
  link + additional hub/sibling links).
- `index.ts` appends every country's cities to that country page's related links, so every city
  has ≥2 contextual inbound links (country + master hub).
- `index.ts` appends every cluster page to the master hub's related links (deduped), so the whole
  cluster is reachable in one hop from `/project-controls-proxy-support/`.
- The master hub is linked site-wide via the Job Support nav dropdown, the homepage tech card, and
  the footer — so the cluster is reachable from every page.

## Slug rule

Every page slug has ≥3 kebab segments (two or more hyphens). The generator's discovery regex
(`/\bslug:\s*'([a-z0-9]+(?:-[a-z0-9]+){2,})'/g`) depends on this; it also prevents `countrySlug`
and related-link hrefs from being mistaken for page slugs.

import type { LandingPageConfig } from '../landing-pages';
import { primaveraHubPages, projectControlsMasterHub, interviewHub } from './hub-pages';
import { primaveraSoftwarePages } from './software-pages';
import { primaveraRolePages } from './role-pages';
import { primaveraIndustryPages } from './industry-pages';
import { primaveraCountryPages } from './country-pages';
import { primaveraCityPages, primaveraCityBreadcrumbMap as cityMap } from './city-pages';
import { primaveraInterviewPages } from './interview-pages';
import { primaveraProxyJobSupportPages } from './proxy-job-support-pages';
import { primaveraKnowledgePages } from './technical-knowledge-pages';
import { primaveraProfilePages } from './profile-engineering-pages';
import { primaveraCandidateMarketingPages } from './candidate-marketing-pages';
import { primaveraAiPages } from './ai-automation-pages';
import { primaveraTrainingPages } from './training-pages';
// ── Additive interview-vertical extension (interview intent only) ──────────────
import { primaveraInterviewCountryPages } from './interview-country-pages';
import { primaveraInterviewCityPages, primaveraInterviewCityBreadcrumbMap as interviewCityMap } from './interview-city-pages';
import { primaveraInterviewRolePages } from './interview-role-pages';
import { primaveraInterviewSoftwarePages } from './interview-software-pages';
import { primaveraInterviewIndustryPages } from './interview-industry-pages';
import { primaveraInterviewTopicPages } from './interview-topic-pages';

/**
 * Aggregate of the additive Primavera P6 + Oracle Primavera Cloud + Planning Engineering +
 * Project Scheduling + Project Controls global authority cluster. Consumed by
 * data/landing-pages.ts (spread into allLandingPages → sitemap) and by the generated
 * app/<slug>/page.tsx route files (find-by-slug).
 *
 * Positioning: real-time proxy job support, proxy interview assistance and career services for
 * the planning and project-controls profession worldwide — spanning commercial hubs, software,
 * roles, countries, cities, industries, technical knowledge, AI-powered controls, training and
 * interview resources, all cross-linked under the Primavera P6 & Project Controls master hub.
 *
 * Technical content reflects the verified ecosystem state through December 2026 (Oracle
 * Primavera P6 Professional 26 / P6 EPPM 26, Oracle Primavera Cloud; the wider Microsoft
 * Project / Asta / Deltek Acumen / SYNCHRO / Power BI landscape; CPM, DCMA 14-point, EVM,
 * Schedule Risk Analysis, forensic/delay analysis, 4D BIM and AWP methodology). Observed
 * December 2026 facts are stated as such; forward-looking 2027 statements are framed as
 * forecasts, never as fact.
 */
export const allPrimaveraClusterPages: LandingPageConfig[] = [
  ...primaveraHubPages,
  ...primaveraSoftwarePages,
  ...primaveraRolePages,
  ...primaveraIndustryPages,
  ...primaveraCountryPages,
  ...primaveraCityPages,
  ...primaveraInterviewPages,
  ...primaveraProxyJobSupportPages,
  ...primaveraKnowledgePages,
  ...primaveraProfilePages,
  ...primaveraCandidateMarketingPages,
  ...primaveraAiPages,
  ...primaveraTrainingPages,
  // ── Additive interview-vertical extension ──────────────────────────────────
  ...primaveraInterviewCountryPages,
  ...primaveraInterviewCityPages,
  ...primaveraInterviewRolePages,
  ...primaveraInterviewSoftwarePages,
  ...primaveraInterviewIndustryPages,
  ...primaveraInterviewTopicPages,
];

/** New interview pages added by the interview-vertical extension (used for hub/breadcrumb wiring). */
export const primaveraInterviewExtensionPages: LandingPageConfig[] = [
  ...primaveraInterviewCountryPages,
  ...primaveraInterviewCityPages,
  ...primaveraInterviewRolePages,
  ...primaveraInterviewSoftwarePages,
  ...primaveraInterviewIndustryPages,
  ...primaveraInterviewTopicPages,
];

export { primaveraCityBreadcrumbMap } from './city-pages';
export { primaveraInterviewCityBreadcrumbMap } from './interview-city-pages';

// ─── No-orphan guarantee ─────────────────────────────────────────────────────
// The Primavera P6 & Project Controls master hub (projectControlsMasterHub) acts as the
// cluster index: every cluster page is appended to its related-links so the whole cluster is
// reachable in one hop from the hub, and the hub is linked site-wide via Technologies/Services
// nav + footer. Combined with each page's own in-body contextual links (parents, siblings,
// related software/roles/countries/industries/knowledge + a commercial CTA), this makes the
// cluster a fully connected graph with zero orphans. Additive: existing curated hub links are
// preserved; we only append hrefs that are not already present.

function shortLabel(title: string): string {
  return title.split(' — ')[0].split(' | ')[0].trim();
}

// ─── Country → city contextual links ─────────────────────────────────────────
// Each parent country page links to its cities so every city has ≥2 contextual inbound links
// (its country + the master hub), not just the hub. Additive.
(() => {
  const countryBySlug = new Map(primaveraCountryPages.map((p) => [p.slug, p]));
  for (const city of primaveraCityPages) {
    const meta = cityMap[city.slug];
    if (!meta) continue;
    const parent = countryBySlug.get(meta.countrySlug);
    if (!parent?.relatedLinks) continue;
    const add = (parent.relatedLinks.additionalLinks ??= []);
    const href = `/${city.slug}/`;
    if (add.some((l) => l.href === href)) continue;
    add.push({ label: `${meta.city} Primavera P6 support`, href });
  }
})();

// ─── Interview country → interview city contextual links ──────────────────────
// Each interview country page links to its interview cities so every interview city has ≥2
// contextual inbound links (its country + the interview hub). Additive.
(() => {
  const countryBySlug = new Map(primaveraInterviewCountryPages.map((p) => [p.slug, p]));
  for (const city of primaveraInterviewCityPages) {
    const meta = interviewCityMap[city.slug];
    if (!meta) continue;
    const parent = countryBySlug.get(meta.countrySlug);
    if (!parent?.relatedLinks) continue;
    const add = (parent.relatedLinks.additionalLinks ??= []);
    const href = `/${city.slug}/`;
    if (add.some((l) => l.href === href)) continue;
    add.push({ label: `${meta.city} interview support`, href });
  }
})();

// ─── Interview hub sub-index ──────────────────────────────────────────────────
// The existing interview hub (primavera-p6-interview-proxy-support) becomes the index for the
// whole interview vertical: every new interview page is appended to its related links (deduped),
// so the interview cluster is reachable in one hop from the hub. Additive — existing hub links
// are preserved.
(() => {
  const rl = interviewHub.relatedLinks;
  if (!rl) return;
  const add = (rl.additionalLinks ??= []);
  const have = new Set<string>();
  for (const l of [
    ...(rl.geoLinks ?? []),
    ...(rl.techLinks ?? []),
    rl.problemLink,
    rl.proxyLink,
    ...(rl.blogLink ? [rl.blogLink] : []),
    ...add,
  ]) {
    if (l?.href) have.add(l.href);
  }
  have.add(`/${interviewHub.slug}/`);
  for (const p of primaveraInterviewExtensionPages) {
    const href = `/${p.slug}/`;
    if (have.has(href)) continue;
    add.push({ label: p.title.split(' | ')[0].split(' — ')[0].trim(), href });
    have.add(href);
  }
})();

// ─── Master hub cluster index ─────────────────────────────────────────────────
(() => {
  const rl = projectControlsMasterHub.relatedLinks;
  if (!rl) return;
  const add = (rl.additionalLinks ??= []);
  const have = new Set<string>();
  // Seed with every href already present anywhere in the hub's related links so we never duplicate.
  for (const l of [
    ...(rl.geoLinks ?? []),
    ...(rl.techLinks ?? []),
    rl.problemLink,
    rl.proxyLink,
    ...(rl.blogLink ? [rl.blogLink] : []),
    ...add,
  ]) {
    if (l?.href) have.add(l.href);
  }
  have.add(`/${projectControlsMasterHub.slug}/`);
  for (const p of allPrimaveraClusterPages) {
    const href = `/${p.slug}/`;
    if (have.has(href)) continue;
    add.push({ label: shortLabel(p.title), href });
    have.add(href);
  }
})();

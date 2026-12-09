import type { LandingPageConfig, LandingRelatedLink } from '../landing-pages';
import {
  p6Page,
  relatedLinks,
  marketingHighlights,
  p6MarketingFaqs,
  EXISTING,
  PC_MASTER_HUB_LINK,
  PROFILE_HUB_LINK,
  MARKETING_HUB_LINK,
  SCHEDULED_HUB_LINK,
  INTERVIEW_HUB_LINK,
  ROLES_HUB_LINK,
  PLANNING_ENGINEER_ROLE_LINK,
  PROJECT_SCHEDULER_ROLE_LINK,
  PC_ENGINEER_ROLE_LINK,
  DATACENTRE_SCHEDULER_ROLE_LINK,
  P6_PRO_LINK,
  USA_LINK,
  UK_LINK,
  KSA_LINK,
  UAE_LINK,
} from './shared';

/**
 * Profile Engineering cluster — resume/CV and LinkedIn optimization for planning and
 * project-controls professionals, positioned around GENUINE, demonstrable experience and the
 * real keywords recruiters and ATS filters screen for. Never fabricates employment, projects,
 * credentials or references.
 */

function profilePage(cfg: {
  slug: string;
  role: string;
  title: string;
  description: string;
  keywords: string[];
  h1: string;
  tagline: string;
  painIntro: string;
  heroVariant: string;
  covers: string[];
  geoLinks?: LandingRelatedLink[];
  extra?: LandingRelatedLink[];
}): LandingPageConfig {
  return p6Page({
    slug: cfg.slug,
    title: cfg.title,
    description: cfg.description,
    keywords: cfg.keywords,
    h1: cfg.h1,
    tagline: cfg.tagline,
    heroEyebrow: `${cfg.role} Profile Engineering`,
    painIntro: cfg.painIntro,
    heroVariant: cfg.heroVariant,
    highlights: marketingHighlights,
    faqs: p6MarketingFaqs(`${cfg.role}s`),
    useCasesSection: { title: `${cfg.role} Profile Engineering — What We Do`, cases: cfg.covers },
    proxySection: {
      title: `From Profile to Interviews and Offers`,
      intro: `A strong ${cfg.role.toLowerCase()} profile is the start. We connect it to candidate marketing to generate calls and to proxy interview support to convert them — one connected funnel, built on your genuine experience.`,
      points: [
        `Resume and LinkedIn engineered around genuine ${cfg.role.toLowerCase()} experience`,
        'ATS-friendly structure and the keywords recruiters actually search',
        'Candidate marketing and recruiter outreach to generate interview calls',
        'Proxy interview support to convert the interviews you win',
      ],
    },
    relatedLinks: relatedLinks({
      geoLinks: cfg.geoLinks ?? [USA_LINK, UK_LINK],
      techLinks: [P6_PRO_LINK, PROFILE_HUB_LINK],
      problemLink: MARKETING_HUB_LINK,
      proxyLink: INTERVIEW_HUB_LINK,
      additionalLinks: [PC_MASTER_HUB_LINK, SCHEDULED_HUB_LINK, ROLES_HUB_LINK, EXISTING.candidateMarketing, ...(cfg.extra ?? [])],
    }),
  });
}

export const planningEngineerProfile = profilePage({
  slug: 'planning-engineer-profile-engineering',
  role: 'Planning Engineer',
  title: 'Planning Engineer Profile Engineering — CV & LinkedIn | Proxy Tech Support',
  description:
    'Planning Engineer profile engineering — resume, CV and LinkedIn optimization built around genuine Primavera P6, progress-reporting and EPC/Gulf experience and the keywords planning recruiters search.',
  keywords: [
    'planning engineer profile engineering', 'planning engineer cv', 'planning engineer resume',
    'planning engineer linkedin optimization', 'planning engineer ats resume', 'senior planning engineer cv',
  ],
  h1: 'Planning Engineer Profile Engineering',
  tagline:
    'Resume, CV and LinkedIn engineered for planning-engineer roles — positioned around your genuine Primavera P6, progress-measurement and project experience and the keywords planning recruiters and ATS filters screen for.',
  painIntro:
    'Strong planning engineers often have weak CVs that bury the Primavera P6, progress and reporting impact recruiters look for. We fix that — truthfully.',
  heroVariant:
    'We position your genuine experience for the planning-engineer market — the right title variants for your target country, Primavera P6 and methodology keywords, quantified progress and reporting achievements, and a LinkedIn headline and summary that read at your real level. Especially effective for the Gulf, UK and EPC/energy markets.',
  covers: [
    'Primavera P6 and methodology keyword targeting',
    'Quantified progress, delay and reporting achievements',
    'Country-specific CV conventions (Gulf, UK, etc.)',
    'ATS-friendly structure and formatting',
    'LinkedIn headline, summary and skills ordering',
    'Target-role and seniority alignment',
  ],
  geoLinks: [KSA_LINK, UAE_LINK],
  extra: [PLANNING_ENGINEER_ROLE_LINK],
});

export const projectSchedulerProfile = profilePage({
  slug: 'project-scheduler-profile-engineering',
  role: 'Project Scheduler',
  title: 'Project Scheduler Profile Engineering — CV & LinkedIn | Proxy Tech Support',
  description:
    'Project Scheduler profile engineering — resume and LinkedIn optimization around genuine Primavera P6, IMS, DCMA and EVM experience and the keywords US and Canadian scheduler recruiters search.',
  keywords: [
    'project scheduler profile engineering', 'project scheduler resume', 'integrated master scheduler cv',
    'scheduler linkedin optimization', 'project scheduler ats resume', 'ims scheduler resume',
  ],
  h1: 'Project Scheduler Profile Engineering',
  tagline:
    'Resume and LinkedIn engineered for project-scheduler and integrated master scheduler roles — positioned around genuine Primavera P6, IMS, DCMA and EVM experience and the keywords US/Canadian recruiters search.',
  painIntro:
    'Scheduler resumes often read like generic project-management profiles and miss the DCMA/EVM/IMS signals US and Canadian recruiters screen for. We rebuild them around the real work.',
  heroVariant:
    'We position your genuine scheduling experience for the North American market — IMS, DCMA schedule quality, EVM integration, and quantified schedule impact — with ATS-friendly structure and a LinkedIn profile that surfaces for scheduler and controls searches.',
  covers: [
    'IMS, DCMA and EVM keyword targeting',
    'Quantified schedule-quality and delivery achievements',
    'US/Canadian resume conventions',
    'ATS-friendly structure and formatting',
    'LinkedIn headline, summary and skills ordering',
    'Scheduler vs controls-engineer positioning',
  ],
  geoLinks: [USA_LINK, UK_LINK],
  extra: [PROJECT_SCHEDULER_ROLE_LINK],
});

export const pcEngineerProfile = profilePage({
  slug: 'project-controls-engineer-profile-engineering',
  role: 'Project Controls Engineer',
  title: 'Project Controls Engineer Profile Engineering | Proxy Tech Support',
  description:
    'Project Controls Engineer profile engineering — resume and LinkedIn optimization around genuine schedule, cost, EVM and risk experience and the keywords project-controls recruiters search globally.',
  keywords: [
    'project controls engineer profile engineering', 'project controls resume', 'controls engineer cv',
    'project controls linkedin', 'cost schedule controls resume', 'project controls manager cv',
  ],
  h1: 'Project Controls Engineer Profile Engineering',
  tagline:
    'Resume and LinkedIn engineered for project-controls roles — positioned around genuine schedule, cost, EVM and risk experience and the keywords controls recruiters and ATS filters screen for.',
  painIntro:
    'Controls engineers often undersell the integrated schedule-and-cost impact that defines the role. We surface it — truthfully — so recruiters see the full picture.',
  heroVariant:
    'We position your genuine controls experience — integrated schedule and cost, EVM, risk, change control and reporting — with the keywords and quantified impact recruiters search, across consultancies, EPC, energy and infrastructure, at engineer-through-manager levels.',
  covers: [
    'Integrated schedule + cost + EVM + risk keywords',
    'Quantified controls impact and forecasting accuracy',
    'Country and sector-specific positioning',
    'ATS-friendly structure and formatting',
    'LinkedIn headline, summary and skills ordering',
    'Engineer vs specialist vs manager framing',
  ],
  geoLinks: [USA_LINK, KSA_LINK],
  extra: [PC_ENGINEER_ROLE_LINK],
});

export const dataCentreSchedulerProfile = profilePage({
  slug: 'data-center-scheduler-profile-engineering',
  role: 'Data Centre Scheduler',
  title: 'Data Centre Scheduler Profile Engineering | Proxy Tech Support',
  description:
    'Data Centre Scheduler profile engineering — resume and LinkedIn optimization around genuine mission-critical, MEP and commissioning scheduling experience and the keywords data-centre recruiters search.',
  keywords: [
    'data center scheduler profile engineering', 'data centre scheduler resume', 'mission critical scheduler cv',
    'data center scheduler linkedin', 'commissioning scheduler resume', 'hyperscale scheduler cv',
  ],
  h1: 'Data Centre Scheduler Profile Engineering',
  tagline:
    'Resume and LinkedIn engineered for data-centre and mission-critical scheduler roles — positioned around genuine MEP, long-lead and commissioning/IST experience and the keywords data-centre recruiters search.',
  painIntro:
    'With data-centre hiring red-hot, a profile that clearly signals mission-critical and commissioning experience stands out. We position yours — truthfully — to catch it.',
  heroVariant:
    'We surface your genuine data-centre experience — hyperscale/colocation builds, long-lead equipment, MEP density, Level 1–5 commissioning and IST — with the exact keywords mission-critical recruiters and ATS filters screen for, and a LinkedIn profile that ranks for data-centre scheduling searches.',
  covers: [
    'Mission-critical and commissioning keyword targeting',
    'Quantified data-centre delivery achievements',
    'Hyperscale/colocation and MEP positioning',
    'ATS-friendly structure and formatting',
    'LinkedIn headline, summary and skills ordering',
    'Positioning for the current data-centre hiring surge',
  ],
  geoLinks: [USA_LINK, UK_LINK],
  extra: [DATACENTRE_SCHEDULER_ROLE_LINK],
});

export const p6LinkedInOptimization = profilePage({
  slug: 'primavera-p6-linkedin-profile-optimization',
  role: 'Primavera P6 Professional',
  title: 'Primavera P6 LinkedIn Profile Optimization | Proxy Tech Support',
  description:
    'Primavera P6 LinkedIn profile optimization — headline, summary, skills and keyword positioning so planners and project-controls professionals surface in recruiter searches, built on genuine experience.',
  keywords: [
    'primavera p6 linkedin optimization', 'planner linkedin profile', 'project controls linkedin headline',
    'primavera p6 linkedin keywords', 'scheduler linkedin summary', 'planning engineer linkedin',
  ],
  h1: 'Primavera P6 LinkedIn Profile Optimization',
  tagline:
    'LinkedIn optimization for planners and project-controls professionals — headline, summary, skills and keyword positioning so you surface in recruiter searches, all built on your genuine experience.',
  painIntro:
    'Most planning and controls professionals are invisible to recruiters on LinkedIn because their profile misses the search terms. We fix the headline, summary and skills so you get found.',
  heroVariant:
    'We optimize the parts of LinkedIn recruiters actually search and read — a keyword-rich but honest headline, a summary that frames your Primavera P6 and controls experience, a correctly ordered skills section, and an experience section that reads at your real level — so you appear in planning and controls recruiter searches.',
  covers: [
    'Keyword-rich, honest headline',
    'Summary framing your genuine P6/controls experience',
    'Skills section ordering for recruiter search',
    'Experience bullets that read at your real level',
    'Open-to-work and recruiter-visibility settings',
    'Consistency with your CV and target roles',
  ],
  geoLinks: [USA_LINK, UAE_LINK],
  extra: [PROFILE_HUB_LINK],
});

export const costEngineerProfile = profilePage({
  slug: 'cost-control-engineer-profile-engineering',
  role: 'Cost Control Engineer',
  title: 'Cost Control Engineer Profile Engineering | Proxy Tech Support',
  description:
    'Cost Control Engineer profile engineering — resume and LinkedIn optimization around genuine budgeting, EVM, forecasting and cost-reporting experience and the keywords cost-controls recruiters search.',
  keywords: [
    'cost control engineer profile engineering', 'cost engineer resume', 'cost controller cv',
    'cost control linkedin', 'evm cost resume', 'cost engineer ats resume',
  ],
  h1: 'Cost Control Engineer Profile Engineering',
  tagline:
    'Resume and LinkedIn engineered for cost-control roles — positioned around genuine budgeting, commitments, EVM and forecasting experience and the keywords cost-controls recruiters and ATS filters screen for.',
  painIntro:
    'Cost engineers often under-represent the forecasting and EVM impact that recruiters prize. We surface it — truthfully — so your profile competes.',
  heroVariant:
    'We position your genuine cost-controls experience — CBS and budgets, commitments and actuals, EVM and EAC forecasting, cash flow and reporting — with the keywords and quantified impact recruiters search, across EPC, energy and construction markets.',
  covers: [
    'Budgeting, EVM and forecasting keyword targeting',
    'Quantified cost-control and forecasting-accuracy impact',
    'Country and sector-specific positioning',
    'ATS-friendly structure and formatting',
    'LinkedIn headline, summary and skills ordering',
    'Cost-engineer vs controls-engineer framing',
  ],
  geoLinks: [UAE_LINK, USA_LINK],
});

export const primaveraProfilePages: LandingPageConfig[] = [
  planningEngineerProfile,
  projectSchedulerProfile,
  pcEngineerProfile,
  dataCentreSchedulerProfile,
  p6LinkedInOptimization,
  costEngineerProfile,
];

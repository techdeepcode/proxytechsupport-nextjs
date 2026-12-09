import type { LandingPageConfig, LandingRelatedLink } from '../landing-pages';
import {
  p6Page,
  relatedLinks,
  marketingHighlights,
  p6MarketingFaqs,
  EXISTING,
  PC_MASTER_HUB_LINK,
  MARKETING_HUB_LINK,
  PROFILE_HUB_LINK,
  SCHEDULED_HUB_LINK,
  INTERVIEW_HUB_LINK,
  ROLES_HUB_LINK,
  PLANNING_ENGINEER_ROLE_LINK,
  PROJECT_SCHEDULER_ROLE_LINK,
  DATACENTRE_SCHEDULER_ROLE_LINK,
  P6_PRO_LINK,
  USA_LINK,
  UK_LINK,
  KSA_LINK,
  UAE_LINK,
} from './shared';

/**
 * Candidate Marketing + Get-Interview-Scheduled cluster. Active application support and
 * recruiter outreach for planning/controls professionals, by role and market. Research is
 * genuine; we never promise guaranteed interviews or employment.
 */

function marketingPage(cfg: {
  slug: string;
  entity: string;
  kind: 'marketing' | 'scheduled';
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
    heroEyebrow: cfg.kind === 'marketing' ? `${cfg.entity} Candidate Marketing` : `${cfg.entity} Get Interviews`,
    painIntro: cfg.painIntro,
    heroVariant: cfg.heroVariant,
    highlights: marketingHighlights,
    faqs: p6MarketingFaqs(cfg.entity),
    useCasesSection: { title: `${cfg.entity} — What We Do`, cases: cfg.covers },
    proxySection: {
      title: `A Connected Funnel: Profile → Calls → Offers`,
      intro: `Candidate marketing works best as part of a funnel. We pair it with profile engineering (so your ${cfg.entity.toLowerCase()} profile is ready) and proxy interview support (so you convert the calls) — all built on genuine experience, with no guaranteed-outcome promises.`,
      points: [
        `Profile engineering so your ${cfg.entity.toLowerCase()} profile is recruiter-ready`,
        'Targeted applications and genuine recruiter/employer outreach',
        'Application tracking and professional follow-ups',
        'Proxy interview support to convert the interviews you win',
      ],
    },
    relatedLinks: relatedLinks({
      geoLinks: cfg.geoLinks ?? [USA_LINK, UK_LINK],
      techLinks: [P6_PRO_LINK, PROFILE_HUB_LINK],
      problemLink: cfg.kind === 'marketing' ? SCHEDULED_HUB_LINK : MARKETING_HUB_LINK,
      proxyLink: INTERVIEW_HUB_LINK,
      additionalLinks: [PC_MASTER_HUB_LINK, ROLES_HUB_LINK, EXISTING.candidateMarketing, EXISTING.getScheduled, ...(cfg.extra ?? [])],
    }),
  });
}

export const planningEngineerMarketing = marketingPage({
  slug: 'planning-engineer-candidate-marketing',
  entity: 'Planning Engineer',
  kind: 'marketing',
  title: 'Planning Engineer Candidate Marketing | Proxy Tech Support',
  description:
    'Planning Engineer candidate marketing — targeted applications and recruiter outreach so your planning-engineer profile reaches contractors, consultancies and developers in the Gulf, UK and beyond.',
  keywords: [
    'planning engineer candidate marketing', 'planning engineer job application support', 'planning engineer recruiter outreach',
    'planning engineer job marketing', 'get planning engineer interviews', 'planning engineer job search support',
  ],
  h1: 'Planning Engineer Candidate Marketing',
  tagline:
    'Active candidate marketing for planning engineers — targeted applications, recruiter and employer research, and outreach so your profile reaches the contractors, consultancies and developers hiring in your market.',
  painIntro:
    'Planning-engineer roles move through agencies and direct employers fast, and applying into the void rarely works. We put your profile in front of the right people.',
  heroVariant:
    'We research the employers and agencies hiring planning engineers in your target market (especially the Gulf, UK and EPC/energy), run targeted applications and genuine outreach, and track and follow up — handing off to interview support when calls come. We research real requirements and never promise guaranteed interviews.',
  covers: [
    'Target-role and employer identification',
    'Recruiter and agency research for your market',
    'Targeted applications and genuine outreach',
    'Job-alert setup and application tracking',
    'Professional follow-ups and interview coordination',
    'Handoff into planning-engineer interview support',
  ],
  geoLinks: [KSA_LINK, UAE_LINK],
  extra: [PLANNING_ENGINEER_ROLE_LINK],
});

export const projectSchedulerMarketing = marketingPage({
  slug: 'project-scheduler-candidate-marketing',
  entity: 'Project Scheduler',
  kind: 'marketing',
  title: 'Project Scheduler Candidate Marketing | Proxy Tech Support',
  description:
    'Project Scheduler candidate marketing — targeted applications and recruiter outreach so your scheduler profile reaches construction, energy, defense and consulting employers in the USA, Canada and beyond.',
  keywords: [
    'project scheduler candidate marketing', 'scheduler job application support', 'scheduler recruiter outreach',
    'integrated master scheduler marketing', 'get scheduler interviews', 'scheduler job search support',
  ],
  h1: 'Project Scheduler Candidate Marketing',
  tagline:
    'Active candidate marketing for project schedulers and integrated master schedulers — targeted applications and outreach so your profile reaches construction, energy, defense and consulting employers.',
  painIntro:
    'Scheduler roles in North America run through both agencies and direct ATS pipelines. We make sure your profile actually reaches hiring managers.',
  heroVariant:
    'We research the employers and staffing firms hiring schedulers in your target market, run targeted applications and outreach, and track and follow up — handing off to interview support when calls come. We research real requirements and never promise guaranteed interviews.',
  covers: [
    'Target-role and employer identification',
    'Recruiter and staffing-firm research',
    'Targeted applications and outreach',
    'Job-alert setup and application tracking',
    'Professional follow-ups and interview coordination',
    'Handoff into scheduler interview support',
  ],
  geoLinks: [USA_LINK, UK_LINK],
  extra: [PROJECT_SCHEDULER_ROLE_LINK],
});

export const dataCentreSchedulerMarketing = marketingPage({
  slug: 'data-center-scheduler-candidate-marketing',
  entity: 'Data Centre Scheduler',
  kind: 'marketing',
  title: 'Data Centre Scheduler Candidate Marketing | Proxy Tech Support',
  description:
    'Data Centre Scheduler candidate marketing — targeted applications and recruiter outreach so your mission-critical scheduling profile reaches data-centre developers, GCs and MEP contractors.',
  keywords: [
    'data center scheduler candidate marketing', 'data centre scheduler job marketing', 'mission critical scheduler outreach',
    'data center scheduler recruiter', 'get data center scheduler interviews', 'hyperscale scheduler job search',
  ],
  h1: 'Data Centre Scheduler Candidate Marketing',
  tagline:
    'Active candidate marketing for data-centre and mission-critical schedulers — targeted applications and outreach so your profile reaches data-centre developers, general contractors and MEP specialists.',
  painIntro:
    'Data-centre hiring moves fast and through specific GCs, developers and MEP contractors. We get your mission-critical profile in front of them.',
  heroVariant:
    'We research the data-centre developers, general contractors and MEP specialists hiring in your target region (Northern Virginia, Dublin, the Nordics, APAC), run targeted applications and outreach, and track and follow up — handing off to interview support when calls come. Real research, no guaranteed-outcome promises.',
  covers: [
    'Data-centre developer, GC and MEP employer research',
    'Regional targeting (NoVA, Dublin, Nordics, APAC)',
    'Targeted applications and outreach',
    'Job-alert setup and application tracking',
    'Professional follow-ups and interview coordination',
    'Handoff into data-centre scheduler interview support',
  ],
  geoLinks: [USA_LINK, UK_LINK],
  extra: [DATACENTRE_SCHEDULER_ROLE_LINK],
});

export const pcMarketingUSA = marketingPage({
  slug: 'project-controls-candidate-marketing-usa',
  entity: 'USA Project Controls',
  kind: 'marketing',
  title: 'USA Project Controls Candidate Marketing | Proxy Tech Support',
  description:
    'USA project-controls candidate marketing — targeted applications and recruiter outreach so your scheduler or controls profile reaches US data-centre, EPC, federal and construction employers.',
  keywords: [
    'usa project controls candidate marketing', 'project controls job marketing usa', 'scheduler recruiter outreach usa',
    'get project controls interviews usa', 'project controls job search usa', 'us scheduler candidate marketing',
  ],
  h1: 'USA Project Controls Candidate Marketing',
  tagline:
    'Active candidate marketing for US planning and project-controls professionals — targeted applications and outreach to data-centre, EPC, federal and construction employers across all US markets.',
  painIntro:
    'The US market is huge and fragmented across sectors and regions. We focus your search on the employers actually hiring your profile and get you in front of them.',
  heroVariant:
    'We map the US employers and staffing firms hiring planners and controls engineers in your target sector and region — data centres, Gulf Coast EPC, federal/defense, construction — run targeted applications and outreach, and track and follow up, across all US time zones. Real research, no guarantees.',
  covers: [
    'US sector and regional employer mapping',
    'Staffing-firm and recruiter research',
    'Targeted applications and outreach',
    'Job-alert setup and application tracking',
    'Professional follow-ups and interview coordination',
    'Handoff into US project-controls interview support',
  ],
  geoLinks: [USA_LINK, UK_LINK],
});

export const planningEngineerScheduled = marketingPage({
  slug: 'planning-engineer-get-interview-scheduled',
  entity: 'Planning Engineer',
  kind: 'scheduled',
  title: 'Get Planning Engineer Interviews Scheduled | Proxy Tech Support',
  description:
    'Get planning-engineer interviews scheduled — combined profile engineering, candidate marketing and recruiter outreach to generate planning-engineer interview calls in the Gulf, UK and beyond.',
  keywords: [
    'get planning engineer interview scheduled', 'planning engineer interview calls', 'planning engineer get interviews',
    'planning engineer job search support', 'planning engineer recruiter outreach', 'planning engineer interview pipeline',
  ],
  h1: 'Get Planning Engineer Interviews Scheduled',
  tagline:
    'The top of the funnel for planning engineers — combined profile engineering, candidate marketing and recruiter outreach designed to generate real planning-engineer interview calls.',
  painIntro:
    'Strong Primavera P6 skills are worthless if no one calls. We combine an engineered profile with active marketing to get planning-engineer interviews on your calendar.',
  heroVariant:
    'We start from your genuine experience, engineer your profile for the planning-engineer market, then run targeted applications and recruiter outreach to the contractors, consultancies and developers hiring — especially in the Gulf and UK. When interviews come, we hand off to planning-engineer proxy interview support. No guaranteed-interview promises.',
  covers: [
    'Profile engineering around genuine experience',
    'Target-role and market identification',
    'Targeted applications and recruiter outreach',
    'Job-alert setup and application tracking',
    'Professional follow-ups and interview coordination',
    'Handoff into planning-engineer interview support',
  ],
  geoLinks: [KSA_LINK, UAE_LINK],
  extra: [PLANNING_ENGINEER_ROLE_LINK],
});

export const projectControlsScheduledUSA = marketingPage({
  slug: 'project-controls-get-interview-scheduled-usa',
  entity: 'USA Project Controls',
  kind: 'scheduled',
  title: 'Get USA Project Controls Interviews Scheduled | Proxy Tech Support',
  description:
    'Get US project-controls interviews scheduled — combined profile engineering, candidate marketing and recruiter outreach to generate scheduler and controls interview calls across US data-centre, EPC and federal markets.',
  keywords: [
    'get project controls interview scheduled usa', 'us scheduler interview calls', 'get us controls interviews',
    'project controls interview pipeline usa', 'us scheduler job search', 'project controls get interviews usa',
  ],
  h1: 'Get USA Project Controls Interviews Scheduled',
  tagline:
    'The top of the funnel for US planning and project-controls professionals — combined profile engineering, candidate marketing and recruiter outreach to generate real scheduler and controls interview calls.',
  painIntro:
    'The US controls market is competitive and fragmented. We combine an engineered profile with active marketing to get interviews on your calendar in your target sector.',
  heroVariant:
    'We engineer your profile for the US controls market, then run targeted applications and recruiter outreach to the data-centre, EPC, federal/defense and construction employers hiring, across all US time zones. When interviews come, we hand off to US project-controls proxy interview support. No guarantees.',
  covers: [
    'Profile engineering for the US controls market',
    'US sector and regional targeting',
    'Targeted applications and recruiter outreach',
    'Job-alert setup and application tracking',
    'Professional follow-ups and interview coordination',
    'Handoff into US project-controls interview support',
  ],
  geoLinks: [USA_LINK, UK_LINK],
});

export const primaveraCandidateMarketingPages: LandingPageConfig[] = [
  planningEngineerMarketing,
  projectSchedulerMarketing,
  dataCentreSchedulerMarketing,
  pcMarketingUSA,
  planningEngineerScheduled,
  projectControlsScheduledUSA,
];

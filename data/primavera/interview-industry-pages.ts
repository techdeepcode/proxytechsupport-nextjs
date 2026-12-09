import type { LandingPageConfig, LandingRelatedLink } from '../landing-pages';
import {
  interviewPage,
  interviewIndustryFaqs,
  relatedLinks,
  EXISTING,
  PC_MASTER_HUB_LINK,
  INTERVIEW_HUB_LINK,
  KNOWLEDGE_HUB_LINK,
  P6_SCHEDULER_INTERVIEW_LINK,
  PLANNING_ENGINEER_INTERVIEW_LINK,
  PC_ENGINEER_INTERVIEW_LINK,
  TECH_EXERCISES_LINK,
} from './interview-shared';

/**
 * Additive industry-level INTERVIEW proxy support pages for the Primavera P6 / project-controls
 * cluster. Extends interview coverage across the sectors the Job Support cluster serves, with
 * original sector-specific interview workflows. Interview intent only.
 */

type IndustryDef = {
  slug: string;
  industry: string;
  focus: string;            // one-line sector emphasis (reused in FAQs)
  title: string;
  h1: string;
  tagline: string;
  painIntro: string;
  heroVariant: string;
  cases: string[];
  keywords: string[];
  jobHref: string;
  jobLabel: string;
};

const INDUSTRY_DEFS: IndustryDef[] = [
  {
    slug: 'data-center-scheduling-interview-proxy-support',
    industry: 'Data Centre & Mission-Critical Construction',
    focus: 'Data-centre and mission-critical interviews revolve around fast-track MEP, long-lead electrical gear, and Level 1–5 commissioning/IST on hyperscale and colocation builds.',
    title: 'Data Centre Scheduling Interview Proxy Support | Proxy Tech Support',
    h1: 'Data Centre & Mission-Critical Scheduling Interview Proxy Support',
    tagline:
      'Real-time interview support and mock interviews for data-centre and mission-critical scheduling roles — hyperscale/colocation delivery, MEP density, long-lead procurement and Level 1–5 commissioning.',
    painIntro:
      'Data-centre hiring is red-hot and interviews are specific: MEP sequencing, generator/switchgear long-leads, and the commissioning/IST run-in that defines go-live.',
    heroVariant:
      'We prepare you for data-centre scheduling interviews — hyperscale and colocation delivery, MEP-dense fast-track sequencing, long-lead electrical procurement, and Level 1–5 commissioning and integrated systems testing — with mock interviews and discreet real-time guidance.',
    cases: [
      'Hyperscale / colocation delivery sequencing',
      'MEP-dense fast-track scheduling',
      'Long-lead generator/switchgear procurement',
      'Level 1–5 commissioning and IST',
      'Go-live milestone and interface scenarios',
      'Primavera P6 mission-critical schedule exercises',
    ],
    keywords: ['data center scheduling interview proxy support', 'data centre scheduler interview questions', 'mission critical scheduler interview', 'hyperscale commissioning interview'],
    jobHref: '/data-center-scheduling-job-support/', jobLabel: 'Data centre scheduling job support',
  },
  {
    slug: 'oil-gas-project-controls-interview-proxy-support',
    industry: 'Oil & Gas and LNG',
    focus: 'Oil & gas and LNG interviews emphasise large EPC, turnarounds/shutdowns, long-lead procurement and mechanical completion across upstream, midstream and downstream.',
    title: 'Oil & Gas Project Controls Interview Proxy Support | Proxy Tech Support',
    h1: 'Oil & Gas & LNG Project Controls Interview Proxy Support',
    tagline:
      'Real-time interview support and mock interviews for oil & gas and LNG planning and controls roles — EPC sequencing, turnarounds, mechanical completion and long-lead procurement.',
    painIntro:
      'Oil & gas interviews test heavy-industry EPC reality: turnaround/shutdown planning, mechanical completion, long-lead equipment and progress/cost discipline under PMC/owner scrutiny.',
    heroVariant:
      'We prepare you for oil & gas and LNG interviews — upstream/midstream/downstream EPC, LNG liquefaction/export, turnaround and shutdown planning, mechanical completion and systems handover, and owner/PMC reporting — with mock interviews and discreet real-time guidance.',
    cases: [
      'Upstream / midstream / downstream EPC scenarios',
      'LNG liquefaction and export-terminal sequencing',
      'Turnaround and shutdown planning questions',
      'Mechanical completion and systems handover',
      'Long-lead procurement and interface topics',
      'Progress, cost and EVM reporting scenarios',
    ],
    keywords: ['oil gas project controls interview proxy support', 'lng scheduler interview questions', 'turnaround planner interview', 'oil gas planning engineer interview'],
    jobHref: '/oil-gas-project-planning-job-support/', jobLabel: 'Oil & gas project planning job support',
  },
  {
    slug: 'epc-project-controls-interview-proxy-support',
    industry: 'EPC & Industrial Plant',
    focus: 'EPC interviews emphasise engineering–procurement–construction integration, the path of construction, advanced work packaging and mechanical completion on major capital projects.',
    title: 'EPC Project Controls Interview Proxy Support | Proxy Tech Support',
    h1: 'EPC & Industrial Plant Project Controls Interview Proxy Support',
    tagline:
      'Real-time interview support and mock interviews for EPC planning and project-controls roles — E/P/C integration, path of construction, advanced work packaging and mechanical completion.',
    painIntro:
      'EPC interviews test how engineering, procurement and construction interlock: the path of construction, long-lead procurement gates, AWP, and mechanical completion.',
    heroVariant:
      'We prepare you for EPC project-controls interviews — engineering/procurement/construction integration, the path of construction, advanced work packaging (CWP/EWP/IWP), long-lead procurement gates, and mechanical completion and commissioning handover — with mock interviews and discreet real-time guidance.',
    cases: [
      'Engineering–procurement–construction integration',
      'Path of construction and sequencing logic',
      'Advanced work packaging (CWP/EWP/IWP) questions',
      'Long-lead procurement gates and interfaces',
      'Mechanical completion and handover topics',
      'Progress, cost and EVM reporting scenarios',
    ],
    keywords: ['epc project controls interview proxy support', 'epc planning engineer interview questions', 'advanced work packaging interview', 'industrial plant scheduler interview'],
    jobHref: '/epc-project-scheduling-job-support/', jobLabel: 'EPC project scheduling job support',
  },
  {
    slug: 'rail-metro-infrastructure-interview-proxy-support',
    industry: 'Rail, Metro & Transport Infrastructure',
    focus: 'Rail and metro interviews emphasise possessions and access windows, multidisciplinary interfaces, systems integration and long linear-asset delivery under public scrutiny.',
    title: 'Rail & Metro Infrastructure Interview Proxy Support | Proxy Tech Support',
    h1: 'Rail, Metro & Transport Infrastructure Interview Proxy Support',
    tagline:
      'Real-time interview support and mock interviews for rail, metro and transport-infrastructure planning roles — possessions, interfaces, systems integration and linear scheduling.',
    painIntro:
      'Rail/metro interviews test possessions and access-window planning, dense multidisciplinary interfaces, systems integration, and the governance of major public programmes.',
    heroVariant:
      'We prepare you for rail and metro interviews — possession and access-window planning, multidisciplinary interface management, systems integration and testing, linear/location-based scheduling, and public-programme governance — with mock interviews and discreet real-time guidance.',
    cases: [
      'Possessions and access-window planning',
      'Multidisciplinary interface management',
      'Systems integration and testing sequencing',
      'Linear / location-based scheduling questions',
      'Public-programme governance and reporting',
      'Primavera P6 infrastructure-schedule exercises',
    ],
    keywords: ['rail metro infrastructure interview proxy support', 'rail scheduler interview questions', 'metro planning engineer interview', 'infrastructure scheduler interview'],
    jobHref: '/rail-metro-infrastructure-scheduling-job-support/', jobLabel: 'Rail & metro infrastructure scheduling job support',
  },
  {
    slug: 'nuclear-energy-project-controls-interview-proxy-support',
    industry: 'Nuclear Energy',
    focus: 'Nuclear interviews emphasise rigorous configuration control, outage planning, regulatory/quality assurance and the exacting documentation nuclear programmes demand.',
    title: 'Nuclear Energy Project Controls Interview Proxy Support | Proxy Tech Support',
    h1: 'Nuclear Energy Project Controls Interview Proxy Support',
    tagline:
      'Real-time interview support and mock interviews for nuclear planning and controls roles — new-build and refurbishment, outage planning, configuration control and regulatory assurance.',
    painIntro:
      'Nuclear interviews are the most rigorous in the sector: configuration control, outage planning, quality/regulatory assurance and exhaustive documentation on top of core scheduling.',
    heroVariant:
      'We prepare you for nuclear project-controls interviews — new-build and refurbishment programmes, outage planning, rigorous configuration and change control, quality/regulatory assurance, and defensible EVM/reporting — with mock interviews and discreet real-time guidance.',
    cases: [
      'New-build and refurbishment programme scenarios',
      'Outage planning and critical-path questions',
      'Configuration and change-control rigour',
      'Quality and regulatory-assurance topics',
      'EVM and defensible reporting scenarios',
      'Primavera P6 nuclear-schedule exercises',
    ],
    keywords: ['nuclear energy project controls interview proxy support', 'nuclear scheduler interview questions', 'outage planner interview', 'nuclear planning engineer interview'],
    jobHref: '/nuclear-energy-project-controls-job-support/', jobLabel: 'Nuclear energy project controls job support',
  },
  {
    slug: 'renewable-energy-project-controls-interview-proxy-support',
    industry: 'Renewable Energy (Wind, Solar & Storage)',
    focus: 'Renewable-energy interviews emphasise offshore/onshore wind, solar and battery storage — weather windows, marine installation, repetitive linear delivery and grid connection.',
    title: 'Renewable Energy Project Controls Interview Proxy Support | Proxy Tech Support',
    h1: 'Renewable Energy (Wind, Solar & Storage) Interview Proxy Support',
    tagline:
      'Real-time interview support and mock interviews for renewable-energy planning roles — offshore/onshore wind, solar and battery storage, weather windows and grid connection.',
    painIntro:
      'Renewables interviews test weather-window and marine-installation logic, repetitive/linear delivery for solar and wind farms, and grid-connection milestones.',
    heroVariant:
      'We prepare you for renewable-energy interviews — offshore and onshore wind installation, utility-scale solar and battery storage, weather-window and vessel/crane planning, repetitive/linear scheduling and line-of-balance, and grid-connection milestones — with mock interviews and discreet real-time guidance.',
    cases: [
      'Offshore / onshore wind installation sequencing',
      'Utility-scale solar and battery-storage delivery',
      'Weather-window, vessel and crane planning',
      'Repetitive / line-of-balance scheduling',
      'Grid-connection milestone and interface topics',
      'Schedule-risk (Monte Carlo) scenarios',
    ],
    keywords: ['renewable energy project controls interview proxy support', 'offshore wind scheduler interview questions', 'solar scheduler interview', 'renewables planning engineer interview'],
    jobHref: '/renewable-energy-planning-job-support/', jobLabel: 'Renewable energy planning job support',
  },
  {
    slug: 'pharmaceutical-facility-project-controls-interview-proxy-support',
    industry: 'Pharmaceutical & Life Sciences',
    focus: 'Pharma/life-sciences interviews emphasise GMP facility delivery, cleanroom construction, validation/qualification (C&Q) and strict regulatory sequencing.',
    title: 'Pharmaceutical Facility Project Controls Interview Proxy Support | Proxy Tech Support',
    h1: 'Pharmaceutical & Life Sciences Project Controls Interview Proxy Support',
    tagline:
      'Real-time interview support and mock interviews for pharma and life-sciences planning roles — GMP facilities, cleanroom construction, commissioning/qualification and validation sequencing.',
    painIntro:
      'Pharma interviews test GMP facility delivery: cleanroom construction, commissioning-qualification-validation (CQV), and the regulatory sequencing that gates production.',
    heroVariant:
      'We prepare you for pharma and life-sciences interviews — GMP facility and cleanroom delivery, long-lead process equipment, commissioning/qualification/validation (CQV), and regulatory and handover sequencing — with mock interviews and discreet real-time guidance.',
    cases: [
      'GMP facility and cleanroom delivery sequencing',
      'Long-lead process-equipment questions',
      'Commissioning, qualification and validation (CQV)',
      'Regulatory and handover-gate topics',
      'Interface and tie-in scenarios',
      'Primavera P6 pharma-schedule exercises',
    ],
    keywords: ['pharmaceutical facility project controls interview proxy support', 'pharma scheduler interview questions', 'gmp facility scheduler interview', 'life sciences planning engineer interview'],
    jobHref: '/pharmaceutical-facility-planning-job-support/', jobLabel: 'Pharmaceutical facility planning job support',
  },
  {
    slug: 'semiconductor-fab-project-controls-interview-proxy-support',
    industry: 'Semiconductor & Advanced Manufacturing',
    focus: 'Semiconductor fab interviews emphasise cleanroom and tool-install sequencing, hook-up, ultra-fast schedules and dense interface management on fab megaprojects.',
    title: 'Semiconductor Fab Project Controls Interview Proxy Support | Proxy Tech Support',
    h1: 'Semiconductor Fab & Advanced Manufacturing Interview Proxy Support',
    tagline:
      'Real-time interview support and mock interviews for semiconductor fab and advanced-manufacturing planning roles — cleanroom build, tool install and hook-up, and ultra-fast delivery.',
    painIntro:
      'Fab interviews are about extreme pace and interfaces: cleanroom construction, tool move-in and hook-up, and the compressed schedules fab megaprojects run to.',
    heroVariant:
      'We prepare you for semiconductor and advanced-manufacturing interviews — fab and cleanroom construction, tool move-in/install and hook-up, ultra-fast milestone sequencing, dense interface and constraint management, and manpower-ramp planning — with mock interviews and discreet real-time guidance.',
    cases: [
      'Fab and cleanroom construction sequencing',
      'Tool move-in, install and hook-up topics',
      'Ultra-fast milestone and constraint questions',
      'Dense interface and coordination management',
      'Manpower-ramp and resource scenarios',
      'Primavera P6 fab-schedule exercises',
    ],
    keywords: ['semiconductor fab project controls interview proxy support', 'semiconductor scheduler interview questions', 'fab tool install scheduler interview', 'advanced manufacturing planner interview'],
    jobHref: '/semiconductor-fab-scheduling-job-support/', jobLabel: 'Semiconductor fab scheduling job support',
  },
  {
    slug: 'mining-project-controls-interview-proxy-support',
    industry: 'Mining & Minerals Processing',
    focus: 'Mining interviews emphasise remote-site logistics, minerals-processing plant delivery, shutdowns and the harsh, access-constrained environments mining projects run in.',
    title: 'Mining Project Controls Interview Proxy Support | Proxy Tech Support',
    h1: 'Mining & Minerals Processing Interview Proxy Support',
    tagline:
      'Real-time interview support and mock interviews for mining and minerals-processing planning roles — remote-site logistics, processing-plant delivery, shutdowns and ramp-up.',
    painIntro:
      'Mining interviews test remote and logistics-heavy delivery: processing-plant construction, shutdown planning, and scheduling around access, weather and camp constraints.',
    heroVariant:
      'We prepare you for mining and minerals interviews — remote-site mobilisation and logistics, minerals-processing plant construction, shutdown/turnaround planning, ramp-up, and owner/EPCM reporting — with mock interviews and discreet real-time guidance.',
    cases: [
      'Remote-site mobilisation and logistics scenarios',
      'Minerals-processing plant delivery questions',
      'Shutdown and turnaround planning topics',
      'Ramp-up and commissioning sequencing',
      'Owner/EPCM reporting and cost topics',
      'Schedule-risk and recovery scenarios',
    ],
    keywords: ['mining project controls interview proxy support', 'mining scheduler interview questions', 'minerals processing planner interview', 'mining planning engineer interview'],
    jobHref: '/mining-project-controls-job-support/', jobLabel: 'Mining project controls job support',
  },
  {
    slug: 'commercial-construction-project-controls-interview-proxy-support',
    industry: 'Commercial & High-Rise Construction',
    focus: 'Commercial and high-rise interviews emphasise buildable sequencing, floor-cycle and fit-out logic, logistics in dense sites, and fast-track delivery.',
    title: 'Commercial Construction Project Controls Interview Proxy Support | Proxy Tech Support',
    h1: 'Commercial & High-Rise Construction Interview Proxy Support',
    tagline:
      'Real-time interview support and mock interviews for commercial and high-rise construction planning roles — floor cycles, fit-out, logistics and fast-track delivery.',
    painIntro:
      'Commercial/high-rise interviews test buildable sequencing: floor-cycle logic, fit-out and handover, dense-site logistics, and fast-track phasing.',
    heroVariant:
      'We prepare you for commercial and high-rise interviews — superstructure floor-cycle logic, envelope and fit-out sequencing, dense-site logistics and tower-crane planning, fast-track phasing, and handover — with mock interviews and discreet real-time guidance.',
    cases: [
      'Superstructure floor-cycle sequencing',
      'Envelope, MEP and fit-out logic',
      'Dense-site logistics and crane planning',
      'Fast-track phasing and milestone topics',
      'Handover and snagging/close-out scenarios',
      'Primavera P6 and/or Asta construction exercises',
    ],
    keywords: ['commercial construction project controls interview proxy support', 'high rise scheduler interview questions', 'commercial construction planner interview', 'building scheduler interview'],
    jobHref: '/commercial-construction-scheduling-job-support/', jobLabel: 'Commercial construction scheduling job support',
  },
];

function industryInterviewPage(d: IndustryDef): LandingPageConfig {
  const jobLink: LandingRelatedLink = { label: d.jobLabel, href: d.jobHref };
  return interviewPage({
    slug: d.slug,
    title: d.title,
    description:
      `${d.industry} interview proxy support — real-time interview guidance and mock interviews for planning and project-controls roles in ${d.industry.toLowerCase()}, with original sector-specific scenarios. Authorized preparation only; no guaranteed selection.`,
    keywords: d.keywords,
    h1: d.h1,
    tagline: d.tagline,
    painIntro: d.painIntro,
    heroVariant: d.heroVariant,
    faqs: interviewIndustryFaqs(d.industry, d.focus),
    useCasesTitle: `${d.industry} Interviews — What We Prepare You For`,
    cases: d.cases,
    proxyTitle: `${d.industry} Mock Interviews & Live Guidance`,
    proxyIntro:
      `We calibrate a mock interview to ${d.industry.toLowerCase()} roles and the employer format, then provide discreet real-time guidance during your live round — always authorized coaching, never impersonation or covert assessment participation.`,
    proxyPoints: [
      `Mock interviews with ${d.industry.toLowerCase()} scenarios`,
      'Live, discreet guidance on technical and scenario questions',
      'Primavera P6 practical-exercise preparation',
      'Confidential, authorized, no guaranteed-outcome promises',
    ],
    relatedLinks: relatedLinks({
      geoLinks: [PLANNING_ENGINEER_INTERVIEW_LINK, PC_ENGINEER_INTERVIEW_LINK],
      techLinks: [P6_SCHEDULER_INTERVIEW_LINK, jobLink],
      problemLink: INTERVIEW_HUB_LINK,
      proxyLink: EXISTING.proxyInterviewSupport,
      additionalLinks: [PC_MASTER_HUB_LINK, KNOWLEDGE_HUB_LINK, TECH_EXERCISES_LINK],
    }),
  });
}

export const primaveraInterviewIndustryPages: LandingPageConfig[] = INDUSTRY_DEFS.map(industryInterviewPage);

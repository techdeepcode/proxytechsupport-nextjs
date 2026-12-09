import type { LandingPageConfig, LandingRelatedLink } from '../landing-pages';
import {
  interviewPage,
  interviewTopicFaqs,
  relatedLinks,
  EXISTING,
  PC_MASTER_HUB_LINK,
  INTERVIEW_HUB_LINK,
  KNOWLEDGE_HUB_LINK,
  P6_SCHEDULER_INTERVIEW_LINK,
  PLANNING_ENGINEER_INTERVIEW_LINK,
  TECH_EXERCISES_LINK,
  SCENARIO_QUESTIONS_LINK,
} from './interview-shared';

/**
 * Additive technical-specialization INTERVIEW question pages for the Primavera P6 /
 * project-controls cluster. Each page pairs with an existing knowledge-base guide (the concept
 * explainer) but serves distinct interview-preparation intent. We use genuine, widely-taught
 * methods and realistic scenarios only — never fabricated or leaked employer assessment questions.
 */

type TopicDef = {
  slug: string;
  topic: string;
  summary: string;          // one-line what-it-is for FAQs
  title: string;
  h1: string;
  tagline: string;
  painIntro: string;
  heroVariant: string;
  cases: string[];
  keywords: string[];
  guideLinks: LandingRelatedLink[];
};

const TOPIC_DEFS: TopicDef[] = [
  {
    slug: 'critical-path-method-interview-questions',
    topic: 'Critical Path Method',
    summary: 'The Critical Path Method (CPM) is the forward/backward-pass calculation that finds the longest path of dependent activities and the minimum project duration.',
    title: 'Critical Path Method (CPM) Interview Questions & Proxy Support | Proxy Tech Support',
    h1: 'Critical Path Method (CPM) Interview Questions & Proxy Support',
    tagline:
      'Interview preparation and real-time support for Critical Path Method questions — forward/backward pass by hand, critical vs longest path, and reading the critical path in Primavera P6.',
    painIntro:
      'CPM is the single most-tested planning topic. Interviewers want you to calculate it by hand and reason about it — not just recite a definition.',
    heroVariant:
      'We prepare you for CPM interview questions — hand-calculating the forward and backward pass, deriving early/late dates and float, distinguishing critical path from longest path, and explaining how Primavera P6 computes it — with worked examples, mock interviews and discreet real-time guidance.',
    cases: [
      'Forward and backward pass by hand',
      'Early/late dates and float derivation',
      'Critical path vs longest path',
      'How Primavera P6 calculates and displays it',
      'Common CPM traps and gotchas',
      'Live technical-round guidance',
    ],
    keywords: ['critical path method interview questions', 'cpm interview questions primavera p6', 'forward backward pass interview', 'critical path interview proxy support'],
    guideLinks: [{ label: 'Critical Path Method (CPM) guide', href: '/critical-path-method-primavera-p6-guide/' }],
  },
  {
    slug: 'earned-value-management-interview-questions',
    topic: 'Earned Value Management',
    summary: 'Earned Value Management (EVM) integrates scope, schedule and cost using PV/EV/AC and the CPI/SPI indices to measure performance and forecast outcomes.',
    title: 'Earned Value Management (EVM) Interview Questions & Proxy Support | Proxy Tech Support',
    h1: 'Earned Value Management (EVM) Interview Questions & Proxy Support',
    tagline:
      'Interview preparation and real-time support for EVM questions — PV/EV/AC, CPI/SPI, EAC/ETC/VAC and S-curves, with the worked numbers interviewers expect.',
    painIntro:
      'EVM interview questions reward people who understand the arithmetic, not just the acronyms. We drill the formulas and their interpretation with worked numbers.',
    heroVariant:
      'We prepare you for EVM interview questions — defining PV/EV/AC, computing SV/CV and the CPI/SPI indices, forecasting with EAC/ETC/VAC, and reading S-curves and earned schedule — with worked examples, mock interviews and discreet real-time guidance.',
    cases: [
      'PV, EV and AC with a worked example',
      'SV/CV and the CPI/SPI indices',
      'EAC/ETC/VAC forecasting formulas',
      'S-curves and earned schedule',
      'Interpretation and judgement questions',
      'Live technical-round guidance',
    ],
    keywords: ['earned value management interview questions', 'evm interview questions', 'cpi spi eac interview', 'earned value interview proxy support'],
    guideLinks: [{ label: 'Earned Value Management guide', href: '/earned-value-management-evm-guide/' }],
  },
  {
    slug: 'dcma-14-point-schedule-interview-questions',
    topic: 'The DCMA 14-Point Assessment',
    summary: 'The DCMA 14-point assessment is a set of schedule-quality checks (logic, float, constraints, CPLI, BEI and more) used to judge whether a schedule is sound.',
    title: 'DCMA 14-Point Schedule Interview Questions & Proxy Support | Proxy Tech Support',
    h1: 'DCMA 14-Point Schedule Quality Interview Questions & Proxy Support',
    tagline:
      'Interview preparation and real-time support for DCMA 14-point questions — what each check tests, typical thresholds, and how to improve a schedule rather than game the metric.',
    painIntro:
      'Schedule-quality interviews (especially IMS/government roles) probe the DCMA checks in detail — and whether you understand what each one really catches.',
    heroVariant:
      'We prepare you for DCMA 14-point interview questions — logic, leads/lags, relationship types, hard constraints, high/negative float, high duration, invalid dates, resources, missed tasks, the critical-path test, CPLI and BEI — with thresholds, interpretation and honest limits, plus mock interviews and discreet real-time guidance.',
    cases: [
      'What each of the 14 checks tests',
      'Typical thresholds and interpretation',
      'CPLI and BEI questions',
      'Fixing causes vs gaming the metric',
      'Tools (Acumen Fuse) and workflow questions',
      'Live technical-round guidance',
    ],
    keywords: ['dcma 14 point interview questions', 'dcma schedule assessment interview', 'cpli bei interview questions', 'schedule quality interview proxy support'],
    guideLinks: [{ label: 'DCMA 14-point assessment guide', href: '/dcma-14-point-assessment-guide/' }],
  },
  {
    slug: 'schedule-risk-analysis-interview-questions',
    topic: 'Schedule Risk Analysis',
    summary: 'Schedule risk analysis runs a Monte Carlo simulation over duration uncertainty and risk events to produce a probabilistic range of completion dates (P50/P80).',
    title: 'Schedule Risk Analysis Interview Questions & Proxy Support | Proxy Tech Support',
    h1: 'Schedule Risk Analysis (Monte Carlo) Interview Questions & Proxy Support',
    tagline:
      'Interview preparation and real-time support for schedule-risk questions — three-point estimates, risk events, correlation, and reading P50/P80 and sensitivity.',
    painIntro:
      'QSRA interview questions test whether you can build a credible risk model and interpret it — not just name a tool. Correlation and inputs are where candidates slip.',
    heroVariant:
      'We prepare you for schedule-risk interview questions — three-point estimates and distributions, discrete risk events, why correlation matters, running the Monte Carlo simulation, and reading tornado/sensitivity and P50/P80 completion — with mock interviews and discreet real-time guidance.',
    cases: [
      'Three-point estimates and distributions',
      'Discrete risk events and the risk register',
      'Correlation and its effect on results',
      'Running and validating the simulation',
      'P50/P80 and sensitivity interpretation',
      'Live technical-round guidance',
    ],
    keywords: ['schedule risk analysis interview questions', 'monte carlo schedule risk interview', 'qsra interview questions', 'p50 p80 interview proxy support'],
    guideLinks: [{ label: 'Monte Carlo schedule risk guide', href: '/monte-carlo-schedule-risk-analysis-guide/' }],
  },
  {
    slug: 'delay-analysis-interview-questions',
    topic: 'Delay Analysis',
    summary: 'Delay analysis methods (time impact analysis, windows, as-planned vs as-built, collapsed as-built) quantify the effect of events on a project’s completion.',
    title: 'Delay Analysis Interview Questions & Proxy Support | Proxy Tech Support',
    h1: 'Delay Analysis & Forensic Scheduling Interview Questions & Proxy Support',
    tagline:
      'Interview preparation and real-time support for delay-analysis questions — method selection, concurrency, and extension-of-time reasoning aligned to recognised protocols.',
    painIntro:
      'Delay/forensic interviews test methodology judgement: which method the records support, how concurrency works, and how to build a defensible position.',
    heroVariant:
      'We prepare you for delay-analysis interview questions — time impact analysis, windows/watershed, as-planned vs as-built, collapsed as-built, concurrency, and extension-of-time reasoning aligned to recognised delay protocols — with mock interviews and discreet real-time guidance.',
    cases: [
      'Choosing a method for the available records',
      'Time impact analysis and windows',
      'As-planned vs as-built and collapsed as-built',
      'Concurrency and entitlement reasoning',
      'Extension-of-time and disruption questions',
      'Live technical-round guidance',
    ],
    keywords: ['delay analysis interview questions', 'forensic scheduling interview questions', 'time impact analysis interview', 'extension of time interview proxy support'],
    guideLinks: [{ label: 'Delay analysis methods guide', href: '/delay-analysis-methods-guide/' }],
  },
  {
    slug: 'resource-cost-loading-interview-questions',
    topic: 'Resource & Cost Loading',
    summary: 'Resource and cost loading assigns resources and cost to activities to produce histograms, S-curves and cash flow that reconcile with the schedule.',
    title: 'Resource & Cost Loading Interview Questions & Proxy Support | Proxy Tech Support',
    h1: 'Resource & Cost Loading Interview Questions & Proxy Support',
    tagline:
      'Interview preparation and real-time support for resource/cost-loading questions — assignments and spreading, leveling, histograms, S-curves and cash flow in Primavera P6.',
    painIntro:
      'Resource/cost-loading interviews test whether you can make histograms and S-curves reconcile — and handle leveling without wrecking the critical path.',
    heroVariant:
      'We prepare you for resource- and cost-loading interview questions — resource/role setup and spreading, cost loading against the CBS, manpower histograms, planned/earned/actual S-curves, and resource leveling trade-offs — with mock interviews and discreet real-time guidance.',
    cases: [
      'Resource/role setup, assignment and spreading',
      'Cost loading against the CBS',
      'Manpower histograms and S-curves',
      'Resource leveling vs smoothing trade-offs',
      'Making curves reconcile with the schedule',
      'Live technical-round guidance',
    ],
    keywords: ['resource cost loading interview questions', 'resource loading interview primavera p6', 's-curve histogram interview', 'resource leveling interview proxy support'],
    guideLinks: [{ label: 'Resource & cost loading support', href: '/primavera-p6-resource-cost-loading-support/' }],
  },
  {
    slug: 'baseline-schedule-updating-interview-questions',
    topic: 'Baselines & Schedule Updating',
    summary: 'Baselining captures the approved schedule; updating statuses progress against it (data date, actuals, remaining durations) to measure variance.',
    title: 'Baseline & Schedule Updating Interview Questions & Proxy Support | Proxy Tech Support',
    h1: 'Baseline & Schedule Updating Interview Questions & Proxy Support',
    tagline:
      'Interview preparation and real-time support for baselining and updating questions — data date, actuals and remaining durations, out-of-sequence progress and variance.',
    painIntro:
      'Updating interviews probe the mechanics everyone claims to know but many get wrong: the data date, out-of-sequence progress, and retained-logic vs progress-override.',
    heroVariant:
      'We prepare you for baseline and updating interview questions — setting and maintaining baselines, the data date, statusing actuals and remaining durations, out-of-sequence progress (retained logic vs progress override), and variance analysis — with mock interviews and discreet real-time guidance.',
    cases: [
      'Setting and maintaining baselines',
      'Data date and statusing actuals',
      'Remaining duration and percent-complete methods',
      'Out-of-sequence: retained logic vs progress override',
      'Baseline variance analysis',
      'Live technical-round guidance',
    ],
    keywords: ['baseline schedule updating interview questions', 'schedule update interview primavera p6', 'data date interview questions', 'out of sequence progress interview'],
    guideLinks: [{ label: 'Baselines & variance analysis guide', href: '/baseline-variance-analysis-guide/' }],
  },
  {
    slug: '4d-bim-scheduling-interview-questions',
    topic: '4D BIM Scheduling',
    summary: '4D BIM links a construction schedule to a 3D model so the build sequence can be simulated, reviewed and coordinated visually.',
    title: '4D BIM Scheduling Interview Questions & Proxy Support | Proxy Tech Support',
    h1: '4D BIM Scheduling Interview Questions & Proxy Support',
    tagline:
      'Interview preparation and real-time support for 4D BIM questions — linking schedule to model, building simulations, and where 4D genuinely adds value, in SYNCHRO/Navisworks.',
    painIntro:
      '4D interviews test how you connect a P6 schedule to a model and use the simulation — and whether you can separate 4D’s real value from the hype.',
    heroVariant:
      'We prepare you for 4D BIM interview questions — linking P6 activities to model elements, building and playing the construction simulation, keeping 4D in sync with updates, and where 4D adds genuine value (sequencing, clash-in-time) — with mock interviews and discreet real-time guidance.',
    cases: [
      'Linking schedule activities to model elements',
      'Building and playing the simulation',
      'Keeping 4D in sync with updates',
      'Where 4D adds value vs is over-sold',
      'SYNCHRO vs Navisworks questions',
      'Live technical-round guidance',
    ],
    keywords: ['4d bim scheduling interview questions', '4d planner interview questions', 'synchro 4d interview', '4d bim interview proxy support'],
    guideLinks: [{ label: '4D BIM scheduling guide', href: '/4d-bim-scheduling-guide/' }],
  },
  {
    slug: 'wbs-schedule-logic-interview-questions',
    topic: 'WBS & Schedule Logic',
    summary: 'The WBS decomposes scope, and schedule logic (FS/SS/FF/SF relationships with leads/lags) connects activities into a sound, buildable network.',
    title: 'WBS & Schedule Logic Interview Questions & Proxy Support | Proxy Tech Support',
    h1: 'WBS & Schedule Logic Interview Questions & Proxy Support',
    tagline:
      'Interview preparation and real-time support for WBS and logic questions — decomposition, relationship types (FS/SS/FF/SF), leads/lags and clean, buildable networks.',
    painIntro:
      'Fundamentals interviews start here: a sound WBS and clean logic. Interviewers quickly spot candidates who overuse SS/FF or hide time in lags.',
    heroVariant:
      'We prepare you for WBS and logic interview questions — decomposition and the 100% rule, WBS vs activity codes vs EPS, the four relationship types, leads/lags and why large lags are a smell, and building a clean critical path — with mock interviews and discreet real-time guidance.',
    cases: [
      'WBS decomposition and the 100% rule',
      'WBS vs activity codes vs EPS',
      'FS/SS/FF/SF relationship types',
      'Leads, lags and open-end issues',
      'Building a clean, buildable network',
      'Live technical-round guidance',
    ],
    keywords: ['wbs schedule logic interview questions', 'wbs interview questions primavera p6', 'activity relationships interview', 'schedule logic interview proxy support'],
    guideLinks: [
      { label: 'WBS development guide', href: '/wbs-development-primavera-p6-guide/' },
      { label: 'Activity relationships (FS/SS/FF/SF) guide', href: '/schedule-logic-relationships-fs-ss-ff-sf-guide/' },
    ],
  },
  {
    slug: 'primavera-p6-advanced-interview-questions',
    topic: 'Advanced Primavera P6',
    summary: 'Advanced Primavera P6 interview topics span enterprise data, resource/cost loading, global change, multi-project scheduling and data exchange.',
    title: 'Advanced Primavera P6 Interview Questions & Proxy Support | Proxy Tech Support',
    h1: 'Advanced Primavera P6 Interview Questions & Proxy Support',
    tagline:
      'Interview preparation and real-time support for advanced Primavera P6 questions — enterprise data, global change, multi-project scheduling, data exchange and performance.',
    painIntro:
      'Senior P6 interviews move past basics into enterprise data, global change, multi-project work and data exchange — the things that separate experienced users.',
    heroVariant:
      'We prepare you for advanced Primavera P6 interview questions — EPS/OBS and enterprise data, global change and advanced layouts/filters, multi-project and portfolio scheduling, XER/XML data exchange, and performance/troubleshooting — with mock interviews and discreet real-time guidance.',
    cases: [
      'Enterprise data (EPS/OBS) and coding',
      'Global change and advanced layouts/filters',
      'Multi-project and portfolio scheduling',
      'XER/XML data exchange and integrity',
      'Performance and troubleshooting questions',
      'Live technical-round guidance',
    ],
    keywords: ['advanced primavera p6 interview questions', 'primavera p6 interview questions senior', 'p6 global change interview', 'primavera p6 advanced interview proxy support'],
    guideLinks: [{ label: 'EPS/OBS/WBS/CBS enterprise structure guide', href: '/eps-obs-wbs-cbs-enterprise-structure-guide/' }],
  },
];

function topicInterviewPage(d: TopicDef): LandingPageConfig {
  return interviewPage({
    slug: d.slug,
    title: d.title,
    description:
      `${d.topic} interview questions and proxy support — how the topic is tested, worked examples, and real-time guidance for live technical rounds. Genuine methods and realistic scenarios only; no fabricated employer assessment questions and no guaranteed selection.`,
    keywords: d.keywords,
    h1: d.h1,
    tagline: d.tagline,
    heroEyebrow: 'Interview Questions & Proxy Support',
    painIntro: d.painIntro,
    heroVariant: d.heroVariant,
    faqs: interviewTopicFaqs(d.topic, d.summary),
    useCasesTitle: `${d.topic} Interview Questions — What We Cover`,
    cases: d.cases,
    proxyTitle: `${d.topic}: Mock Interviews & Live Guidance`,
    proxyIntro:
      `We drill ${d.topic.toLowerCase()} with worked examples in a mock interview, then provide discreet real-time guidance in your live technical round — genuine methods only, never leaked or fabricated employer questions.`,
    proxyPoints: [
      `Worked ${d.topic.toLowerCase()} examples and hand-calculations`,
      'Mock interviews calibrated to role and seniority',
      'Live, discreet guidance in technical rounds',
      'Confidential, authorized, no guaranteed-outcome promises',
    ],
    relatedLinks: relatedLinks({
      geoLinks: [P6_SCHEDULER_INTERVIEW_LINK, PLANNING_ENGINEER_INTERVIEW_LINK],
      techLinks: [TECH_EXERCISES_LINK, SCENARIO_QUESTIONS_LINK],
      problemLink: INTERVIEW_HUB_LINK,
      proxyLink: EXISTING.proxyInterviewSupport,
      additionalLinks: [PC_MASTER_HUB_LINK, KNOWLEDGE_HUB_LINK, ...d.guideLinks],
    }),
  });
}

export const primaveraInterviewTopicPages: LandingPageConfig[] = TOPIC_DEFS.map(topicInterviewPage);

import type { LandingPageConfig, LandingRelatedLink } from '../landing-pages';
import {
  p6Page,
  relatedLinks,
  interviewHighlights,
  p6KnowledgeFaqs,
  PC_MASTER_HUB_LINK,
  TRAINING_HUB_LINK,
  KNOWLEDGE_HUB_LINK,
  INTERVIEW_HUB_LINK,
  P6_JOB_HUB_LINK,
  PROFILE_HUB_LINK,
  P6_PRO_LINK,
  OPC_LINK,
  POWERBI_LINK,
  ACUMEN_LINK,
  USA_LINK,
  UK_LINK,
} from './shared';

/**
 * Training & certification cluster — practical, project-based learning pathways and mentoring,
 * plus certification preparation. We only describe training we can genuinely deliver, state
 * certification requirements conservatively (verify current exam rules with the awarding body),
 * and never imply guaranteed exam passes or jobs.
 */

function trainingPage(cfg: {
  slug: string;
  topic: string;
  summary: string;
  title: string;
  description: string;
  keywords: string[];
  h1: string;
  tagline: string;
  painIntro: string;
  heroVariant: string;
  sections: string[];
  techLinks?: LandingRelatedLink[];
  extra?: LandingRelatedLink[];
}): LandingPageConfig {
  return p6Page({
    slug: cfg.slug,
    title: cfg.title,
    description: cfg.description,
    keywords: cfg.keywords,
    h1: cfg.h1,
    tagline: cfg.tagline,
    heroEyebrow: 'Training & Mentoring',
    painIntro: cfg.painIntro,
    heroVariant: cfg.heroVariant,
    highlights: interviewHighlights,
    faqs: p6KnowledgeFaqs(cfg.topic, cfg.summary),
    useCasesSection: { title: `${cfg.topic} — Learning Pathway`, cases: cfg.sections },
    proxySection: {
      title: `Learn It, Then Apply It on a Real Project`,
      intro: `Our training is project-based and connects straight to real work — you can move from learning ${cfg.topic.toLowerCase()} into supported delivery on your own schedule, and into interview coaching when you are ready for the next role.`,
      points: [
        'Hands-on, project-based learning — not slideware',
        `One-to-one mentoring on ${cfg.topic.toLowerCase()}`,
        'A path into supported delivery on your real project',
        'Interview coaching and profile engineering when you are ready',
      ],
    },
    relatedLinks: relatedLinks({
      geoLinks: [USA_LINK, UK_LINK],
      techLinks: cfg.techLinks ?? [P6_PRO_LINK, OPC_LINK],
      problemLink: TRAINING_HUB_LINK,
      proxyLink: INTERVIEW_HUB_LINK,
      additionalLinks: [PC_MASTER_HUB_LINK, P6_JOB_HUB_LINK, KNOWLEDGE_HUB_LINK, PROFILE_HUB_LINK, ...(cfg.extra ?? [])],
    }),
  });
}

export const p6Fundamentals = trainingPage({
  slug: 'primavera-p6-fundamentals-training',
  topic: 'Primavera P6 Fundamentals',
  summary: 'Primavera P6 fundamentals training covers building and maintaining a schedule end to end — WBS, activities, logic, calendars, baselines and updates.',
  title: 'Primavera P6 Fundamentals Training & Mentoring | Proxy Tech Support',
  description:
    'Primavera P6 fundamentals training — a practical, project-based pathway covering WBS, activities, logic, calendars, baselines, updates and reporting, with one-to-one mentoring.',
  keywords: [
    'primavera p6 fundamentals training', 'primavera p6 basics course', 'learn primavera p6',
    'p6 training mentoring', 'primavera p6 beginner training', 'p6 schedule training',
  ],
  h1: 'Primavera P6 Fundamentals Training & Mentoring',
  tagline:
    'A practical, project-based pathway through Primavera P6 fundamentals — building a schedule end to end from WBS and logic to baselines, updates and reporting — with one-to-one mentoring.',
  painIntro:
    'Most P6 courses teach buttons, not scheduling. Our fundamentals pathway teaches you to build and maintain a real schedule, mentored by practising planners.',
  heroVariant:
    'You build a real schedule as you learn — setting up the WBS and activity coding, adding logic and calendars, creating a baseline, running updates, and producing basic reports — so you finish able to work on a live project, not just pass a quiz.',
  sections: [
    'Navigating Primavera P6 and setting up a project',
    'WBS, activities and activity coding',
    'Logic, relationships, calendars and constraints',
    'Baselines and the critical path',
    'Schedule updates and progress',
    'Basic layouts, filters and reports',
  ],
  techLinks: [P6_PRO_LINK, OPC_LINK],
});

export const p6Advanced = trainingPage({
  slug: 'advanced-primavera-p6-training',
  topic: 'Advanced Primavera P6',
  summary: 'Advanced Primavera P6 training covers resource and cost loading, EPPM enterprise data, advanced analysis, and reporting for complex projects.',
  title: 'Advanced Primavera P6 Training & Mentoring | Proxy Tech Support',
  description:
    'Advanced Primavera P6 training — resource and cost loading, EPPM enterprise data, advanced analysis, global change and reporting for complex projects, with one-to-one mentoring.',
  keywords: [
    'advanced primavera p6 training', 'primavera p6 advanced course', 'p6 resource cost loading training',
    'p6 eppm training', 'advanced p6 mentoring', 'primavera p6 expert training',
  ],
  h1: 'Advanced Primavera P6 Training & Mentoring',
  tagline:
    'A practical advanced pathway through Primavera P6 — resource and cost loading, EPPM enterprise data, global change, advanced analysis and reporting for complex, multi-project environments.',
  painIntro:
    'Once the basics are solid, the hard parts are resource/cost loading, enterprise data and advanced analysis. We mentor you through them on realistic project scenarios.',
  heroVariant:
    'This pathway builds on fundamentals: resource and cost loading with histograms and S-curves, EPPM enterprise structures and coding, global change and advanced layouts, schedule quality and variance analysis, and reporting for complex, multi-project environments.',
  sections: [
    'Resource and cost loading, histograms and S-curves',
    'EPPM enterprise data, EPS/OBS and coding',
    'Global change and advanced layouts/filters',
    'Schedule quality and variance analysis',
    'Multi-project and portfolio techniques',
    'Advanced reporting and data exchange',
  ],
  techLinks: [P6_PRO_LINK, POWERBI_LINK],
});

export const pcEngineeringTraining = trainingPage({
  slug: 'project-controls-engineering-training',
  topic: 'Project Controls Engineering',
  summary: 'Project controls engineering training covers the integrated schedule, cost, EVM and risk discipline that defines the project-controls role.',
  title: 'Project Controls Engineering Training & Mentoring | Proxy Tech Support',
  description:
    'Project controls engineering training — a practical pathway across schedule, cost, EVM, risk, change and reporting, mentored by practising project-controls engineers.',
  keywords: [
    'project controls engineering training', 'project controls course', 'learn project controls',
    'cost schedule controls training', 'project controls mentoring', 'project controls career training',
  ],
  h1: 'Project Controls Engineering Training & Mentoring',
  tagline:
    'A practical pathway into project controls — integrated schedule, cost, EVM, risk, change and reporting — mentored by practising project-controls engineers on realistic scenarios.',
  painIntro:
    'Project controls is broader than scheduling, and few courses teach the integration. We mentor you across the whole discipline so you can own cost-and-schedule together.',
  heroVariant:
    'This pathway covers how schedule and cost integrate, EVM end to end, change and trend management, schedule risk, and the integrated reporting a controls engineer produces — built around realistic project data so you can step into a controls role.',
  sections: [
    'The project-controls discipline and its deliverables',
    'Schedule and cost integration',
    'Earned Value Management end to end',
    'Change, trend and contingency management',
    'Schedule risk fundamentals',
    'Integrated project-controls reporting',
  ],
  techLinks: [P6_PRO_LINK, POWERBI_LINK],
  extra: [KNOWLEDGE_HUB_LINK],
});

export const evmTraining = trainingPage({
  slug: 'earned-value-management-training',
  topic: 'Earned Value Management',
  summary: 'Earned Value Management training teaches EVM from PV/EV/AC through CPI/SPI and EAC forecasting, with worked examples.',
  title: 'Earned Value Management (EVM) Training | Proxy Tech Support',
  description:
    'Earned Value Management training — a practical pathway through PV/EV/AC, CPI/SPI, EAC/ETC/VAC forecasting, S-curves and earned schedule, with worked examples and mentoring.',
  keywords: [
    'earned value management training', 'evm course', 'learn earned value',
    'evm cpi spi training', 'eac forecasting course', 'evm mentoring',
  ],
  h1: 'Earned Value Management (EVM) Training',
  tagline:
    'A practical EVM pathway — PV/EV/AC, CPI/SPI, EAC/ETC/VAC forecasting, S-curves and earned schedule — taught with worked examples so the arithmetic and interpretation both click.',
  painIntro:
    'EVM is simple maths wrapped in jargon, and most people memorise formulas without understanding them. We teach it so you can actually use and defend it.',
  heroVariant:
    'You work through EVM with real numbers — establishing a performance-measurement baseline, measuring earned value, computing the indices, forecasting with EAC/ETC/VAC, reading S-curves, and using earned schedule — so you can set up and run EVM on a live project.',
  sections: [
    'PV, EV and AC with worked numbers',
    'Schedule and cost variance and the indices',
    'EAC, ETC and VAC forecasting methods',
    'S-curves and reporting',
    'Earned schedule',
    'Setting up EVM on a real project',
  ],
  techLinks: [POWERBI_LINK, P6_PRO_LINK],
  extra: [KNOWLEDGE_HUB_LINK],
});

export const riskTraining = trainingPage({
  slug: 'schedule-risk-analysis-training',
  topic: 'Schedule Risk Analysis',
  summary: 'Schedule risk analysis training teaches Monte Carlo risk from uncertainty and risk events through correlation to P50/P80 completion forecasts.',
  title: 'Schedule Risk Analysis (Monte Carlo) Training | Proxy Tech Support',
  description:
    'Schedule risk analysis training — a practical pathway through Monte Carlo risk: three-point estimates, risk events, correlation, simulation and P50/P80 forecasts, using Acumen Risk or Safran Risk.',
  keywords: [
    'schedule risk analysis training', 'monte carlo schedule risk course', 'qsra training',
    'acumen risk training', 'safran risk course', 'schedule risk mentoring',
  ],
  h1: 'Schedule Risk Analysis (Monte Carlo) Training',
  tagline:
    'A practical pathway through quantitative schedule risk analysis — three-point estimates, risk events, correlation, Monte Carlo simulation and P50/P80 forecasts — using Acumen Risk or Safran Risk.',
  painIntro:
    'QSRA is increasingly required but poorly understood. We teach you to build and interpret a risk model that stands up, not just press the simulate button.',
  heroVariant:
    'You learn to prepare a schedule for risk, apply duration uncertainty and discrete risk events, set correlation sensibly, run the Monte Carlo simulation, and interpret sensitivity and P50/P80 results — on realistic data, in Acumen Risk or Safran Risk.',
  sections: [
    'Preparing a schedule for risk analysis',
    'Three-point estimates and distributions',
    'Discrete risk events and the risk register',
    'Correlation and why it matters',
    'Running the Monte Carlo simulation',
    'Interpreting sensitivity and P50/P80 results',
  ],
  techLinks: [ACUMEN_LINK, P6_PRO_LINK],
  extra: [KNOWLEDGE_HUB_LINK],
});

export const powerBiTraining = trainingPage({
  slug: 'power-bi-project-controls-training',
  topic: 'Power BI for Project Controls',
  summary: 'Power BI for project controls training teaches extracting Primavera P6 data, modelling it in Power Query, writing DAX and building dashboards that reconcile.',
  title: 'Power BI for Project Controls Training | Proxy Tech Support',
  description:
    'Power BI for project controls training — a practical pathway from extracting Primavera P6 data through Power Query and DAX to building schedule, progress and EVM dashboards that reconcile.',
  keywords: [
    'power bi project controls training', 'power bi primavera p6 course', 'project controls dashboard training',
    'dax project controls', 'power query p6 training', 'power bi scheduling course',
  ],
  h1: 'Power BI for Project Controls Training',
  tagline:
    'A practical pathway to project-controls dashboards in Power BI — extracting Primavera P6 data, modelling it in Power Query, writing DAX for schedule/EVM metrics, and building dashboards that reconcile.',
  painIntro:
    'Everyone wants Power BI dashboards; few can build one that reconciles with the schedule. We teach the full workflow, P6 to dashboard.',
  heroVariant:
    'You learn to extract P6 data (XER/XML, database or API), shape it cleanly in Power Query, build a sound data model, write DAX for progress, critical-path and EVM measures, and design dashboards that tie back exactly to the source schedule.',
  sections: [
    'Extracting Primavera P6 data into Power BI',
    'Power Query data shaping and modelling',
    'DAX for schedule, progress and EVM metrics',
    'Dashboard design for project controls',
    'Reconciling dashboards to the schedule',
    'Publishing and refreshing responsibly',
  ],
  techLinks: [POWERBI_LINK, P6_PRO_LINK],
  extra: [KNOWLEDGE_HUB_LINK],
});

export const aaceCertification = trainingPage({
  slug: 'aace-psp-ccp-certification-support',
  topic: 'AACE PSP, CCP & EVP Certification',
  summary: 'AACE certifications (PSP, CCP, EVP) recognise planning/scheduling, cost and earned-value expertise; preparation covers the AACE recommended practices and the exam structure.',
  title: 'AACE PSP, CCP & EVP Certification Support | Proxy Tech Support',
  description:
    'AACE certification support — preparation and mentoring for the Planning & Scheduling Professional (PSP), Certified Cost Professional (CCP) and Earned Value Professional (EVP) exams, with current-requirements guidance.',
  keywords: [
    'aace psp certification support', 'aace ccp certification', 'aace evp certification',
    'planning scheduling professional exam', 'aace certification prep', 'psp exam mentoring',
  ],
  h1: 'AACE PSP, CCP & EVP Certification Support',
  tagline:
    'Preparation and mentoring for AACE certifications — Planning & Scheduling Professional (PSP), Certified Cost Professional (CCP) and Earned Value Professional (EVP) — built around the AACE recommended practices.',
  painIntro:
    'AACE certifications carry real weight in project controls, but the exams are demanding and the recommended practices are extensive. We help you prepare methodically.',
  heroVariant:
    'We help you prepare for PSP, CCP and EVP — mapping the body of knowledge, working through the AACE recommended practices and calculations, and practising the technical paper — and we point you to the AACE site to verify current eligibility, exam format and fees, which you should always confirm directly. We never imply a guaranteed pass.',
  sections: [
    'Choosing the right AACE certification for your path',
    'PSP: planning & scheduling body of knowledge',
    'CCP: cost engineering body of knowledge',
    'EVP: earned-value body of knowledge',
    'Working the recommended practices and calculations',
    'Verifying current eligibility and exam rules with AACE',
  ],
  techLinks: [P6_PRO_LINK, ACUMEN_LINK],
});

export const pmiSpCertification = trainingPage({
  slug: 'pmi-sp-certification-support',
  topic: 'PMI-SP Scheduling Certification',
  summary: 'The PMI Scheduling Professional (PMI-SP) certification recognises schedule-development and -maintenance expertise within the PMI framework.',
  title: 'PMI-SP Scheduling Professional Certification Support | Proxy Tech Support',
  description:
    'PMI-SP certification support — preparation and mentoring for the PMI Scheduling Professional exam, covering schedule development, maintenance and analysis within the PMI framework, with current-requirements guidance.',
  keywords: [
    'pmi-sp certification support', 'pmi scheduling professional exam', 'pmi sp prep',
    'scheduling professional certification', 'pmi sp mentoring', 'pmi sp study support',
  ],
  h1: 'PMI-SP Scheduling Professional Certification Support',
  tagline:
    'Preparation and mentoring for the PMI Scheduling Professional (PMI-SP) exam — schedule development, maintenance, analysis and control within the PMI framework.',
  painIntro:
    'PMI-SP is valued where the PMI framework dominates. We help you prepare for its scheduling-focused exam methodically.',
  heroVariant:
    'We help you prepare for PMI-SP — mapping the scheduling domains, aligning your practical experience to PMI terminology, and practising exam-style questions — and we point you to PMI to verify current eligibility, exam content outline and fees, which you should confirm directly. We never imply a guaranteed pass.',
  sections: [
    'The PMI-SP domains and exam structure',
    'Aligning practical experience to PMI terminology',
    'Schedule development and maintenance focus',
    'Schedule analysis and control',
    'Exam-style practice',
    'Verifying current eligibility and rules with PMI',
  ],
  techLinks: [P6_PRO_LINK, OPC_LINK],
});

export const careerTransition = trainingPage({
  slug: 'project-controls-career-transition-training',
  topic: 'Project Controls Career Transition',
  summary: 'Project controls career-transition training helps engineers and planners move into planning, scheduling and project-controls roles using their genuine background.',
  title: 'Project Controls Career Transition Training | Proxy Tech Support',
  description:
    'Project controls career-transition training — a practical pathway for engineers and planners moving into planning, scheduling and project-controls roles, with mentoring, skills and profile support.',
  keywords: [
    'project controls career transition training', 'move into project controls', 'become a planning engineer',
    'career change project controls', 'transition to scheduling', 'project controls entry training',
  ],
  h1: 'Project Controls Career Transition Training',
  tagline:
    'A practical pathway for engineers and professionals moving into planning, scheduling and project controls — building the real skills, applying them on realistic projects, and positioning your genuine background for the move.',
  painIntro:
    'Plenty of capable engineers want to move into project controls but do not know the path. We give you a realistic one — skills, practice and positioning — without overselling.',
  heroVariant:
    'We map a realistic transition: the core Primavera P6 and controls skills you need, practice on realistic project scenarios, and honest positioning of your existing engineering or site background for planning and controls roles — connecting into profile engineering and interview coaching when you are ready. We never promise a guaranteed job.',
  sections: [
    'Mapping a realistic transition path',
    'Core Primavera P6 and scheduling skills',
    'Project-controls fundamentals',
    'Practice on realistic project scenarios',
    'Positioning your existing background honestly',
    'Into profile engineering and interview coaching',
  ],
  techLinks: [P6_PRO_LINK, OPC_LINK],
  extra: [PROFILE_HUB_LINK],
});

export const primaveraTrainingPages: LandingPageConfig[] = [
  p6Fundamentals,
  p6Advanced,
  pcEngineeringTraining,
  evmTraining,
  riskTraining,
  powerBiTraining,
  aaceCertification,
  pmiSpCertification,
  careerTransition,
];

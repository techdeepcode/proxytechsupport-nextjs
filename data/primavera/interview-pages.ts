import type { LandingPageConfig, LandingRelatedLink } from '../landing-pages';
import {
  p6Page,
  relatedLinks,
  interviewHighlights,
  p6InterviewFaqs,
  EXISTING,
  PC_MASTER_HUB_LINK,
  INTERVIEW_HUB_LINK,
  KNOWLEDGE_HUB_LINK,
  PROFILE_HUB_LINK,
  MARKETING_HUB_LINK,
  SCHEDULED_HUB_LINK,
  P6_JOB_HUB_LINK,
  PLANNING_ENGINEER_ROLE_LINK,
  PROJECT_SCHEDULER_ROLE_LINK,
  PC_ENGINEER_ROLE_LINK,
  DATACENTRE_SCHEDULER_ROLE_LINK,
  P6_PRO_LINK,
  OPC_LINK,
  ASTA_LINK,
  ACUMEN_LINK,
  USA_LINK,
  UK_LINK,
  KSA_LINK,
  UAE_LINK,
} from './shared';

/**
 * Dedicated interview-related cluster — SEPARATE from technical job support. Covers the
 * proxy-interview / interview-proxy search space by software, role, country and stage.
 * Each page accurately describes authorized interview coaching, mock interviews, practical
 * exercises and real-time guidance; none advertise impersonation or guaranteed selection.
 * All link to profile engineering / candidate marketing / get-scheduled so the funnel closes.
 */

function interviewPage(cfg: {
  slug: string;
  entity: string;
  title: string;
  description: string;
  keywords: string[];
  h1: string;
  tagline: string;
  painIntro: string;
  heroVariant: string;
  topics: string[];
  geoLinks?: LandingRelatedLink[];
  techLinks: LandingRelatedLink[];
  extra?: LandingRelatedLink[];
}): LandingPageConfig {
  return p6Page({
    slug: cfg.slug,
    title: cfg.title,
    description: cfg.description,
    keywords: cfg.keywords,
    h1: cfg.h1,
    tagline: cfg.tagline,
    heroEyebrow: `${cfg.entity} Interview Support`,
    painIntro: cfg.painIntro,
    heroVariant: cfg.heroVariant,
    highlights: interviewHighlights,
    faqs: p6InterviewFaqs(cfg.entity),
    useCasesSection: { title: `${cfg.entity} Interview Topics & Exercises We Cover`, cases: cfg.topics },
    proxySection: {
      title: `Get the ${cfg.entity} Interview, Then Clear It`,
      intro: `Interview coaching only pays off if the calls come. We pair ${cfg.entity} interview preparation and real-time proxy assistance with profile engineering and candidate marketing so the whole funnel works — all on authorized, confidential terms.`,
      points: [
        `Live, discreet proxy interview assistance during ${cfg.entity} technical rounds`,
        'Mock interviews and practical Primavera P6 exercise practice beforehand',
        'Profile engineering and candidate marketing to generate interview calls',
        'Preparation and guidance only — employers make all hiring decisions',
      ],
    },
    relatedLinks: relatedLinks({
      geoLinks: cfg.geoLinks ?? [USA_LINK, UK_LINK],
      techLinks: cfg.techLinks,
      problemLink: KNOWLEDGE_HUB_LINK,
      proxyLink: EXISTING.proxyInterviewSupport,
      additionalLinks: [INTERVIEW_HUB_LINK, PC_MASTER_HUB_LINK, PROFILE_HUB_LINK, MARKETING_HUB_LINK, SCHEDULED_HUB_LINK, ...(cfg.extra ?? [])],
    }),
  });
}

// ─── Software-specific interview resources ───────────────────────────────────

export const p6SchedulerInterview = interviewPage({
  slug: 'primavera-p6-scheduler-interview-proxy-support',
  entity: 'Primavera P6 Scheduler',
  title: 'Primavera P6 Scheduler Interview Proxy Support | Proxy Tech Support',
  description:
    'Primavera P6 scheduler interview proxy support — real-time, discreet coaching and live assistance on CPM, float, baselines, updates, resource/cost loading, EVM and practical P6 exercises for scheduler interviews.',
  keywords: [
    'primavera p6 scheduler interview proxy support', 'primavera p6 interview proxy', 'p6 scheduler interview questions',
    'primavera p6 proxy interview', 'primavera p6 technical interview', 'p6 scheduler mock interview',
  ],
  h1: 'Primavera P6 Scheduler Interview Proxy Support',
  tagline:
    'Real-time, discreet interview coaching and live assistance for Primavera P6 scheduler interviews — CPM and float, baselines and variance, resource/cost loading, EVM, and the practical P6 exercises interviewers actually set.',
  painIntro:
    'Primavera P6 scheduler interviews test whether you can build and defend a schedule, not just recite definitions. We prepare you for the scenarios and hand-calculations — and support you discreetly in the live round.',
  heroVariant:
    'This complements our existing Primavera P6 scheduler interview-questions resource with live, role-calibrated support. We cover forward/backward pass by hand, critical vs longest path, diagnosing negative float, building a short WBS and logic network, baseline variance, and resource/cost loading — exactly as asked in P6 scheduler interviews.',
  topics: [
    'CPM: forward/backward pass, early/late dates, total and free float by hand',
    'Critical path vs longest path and multiple float paths',
    'Diagnosing and fixing negative float and open ends',
    'Building a WBS, activity coding and a logic network',
    'Baselines, data date, updates and variance analysis',
    'Resource and cost loading, histograms and S-curves',
  ],
  geoLinks: [USA_LINK, UK_LINK],
  techLinks: [P6_PRO_LINK, OPC_LINK],
  extra: [EXISTING.p6InterviewArticle, EXISTING.interviewQuestions],
});

export const opcInterview = interviewPage({
  slug: 'oracle-primavera-cloud-interview-proxy-support',
  entity: 'Oracle Primavera Cloud',
  title: 'Oracle Primavera Cloud Interview Proxy Support | Proxy Tech Support',
  description:
    'Oracle Primavera Cloud interview proxy support — real-time coaching and live assistance on OPC scheduling, portfolio and resource planning, integrated risk and P6-to-cloud topics for Primavera Cloud interviews.',
  keywords: [
    'oracle primavera cloud interview proxy support', 'primavera cloud interview', 'opc interview questions',
    'oracle primavera cloud proxy interview', 'primavera cloud technical interview', 'opc vs p6 interview',
  ],
  h1: 'Oracle Primavera Cloud Interview Proxy Support',
  tagline:
    'Real-time coaching and live assistance for Oracle Primavera Cloud interviews — cloud scheduling, portfolio and resource planning, integrated risk, and P6-to-Primavera-Cloud topics.',
  painIntro:
    'As organisations evaluate Oracle Primavera Cloud, interviews increasingly probe OPC capability and how it differs from P6. We prepare you to answer accurately and confidently.',
  heroVariant:
    'We cover OPC scheduling and workspaces, portfolio and capacity planning, integrated schedule risk, and realistic P6-vs-OPC comparison — carefully, without overstating cloud parity. Live proxy assistance is calibrated to the exact role and company.',
  topics: [
    'OPC scheduling, workspaces and project structure',
    'Portfolio, capacity and resource planning in the cloud',
    'Integrated schedule risk analysis',
    'Accurate P6 vs Oracle Primavera Cloud comparison',
    'Reporting and dashboards in OPC',
    'Migration and interoperability considerations',
  ],
  geoLinks: [USA_LINK, UAE_LINK],
  techLinks: [OPC_LINK, P6_PRO_LINK],
});

export const astaInterview = interviewPage({
  slug: 'asta-powerproject-interview-proxy-support',
  entity: 'Asta Powerproject',
  title: 'Asta Powerproject Interview Proxy Support | Proxy Tech Support',
  description:
    'Asta Powerproject interview proxy support — real-time coaching and live assistance on construction bar-chart planning, logic, progress, line-of-balance and 4D for Asta Powerproject interviews in UK/EU construction.',
  keywords: [
    'asta powerproject interview proxy support', 'asta powerproject interview', 'elecosoft asta interview',
    'asta powerproject proxy interview', 'construction planner interview uk', 'asta technical interview',
  ],
  h1: 'Asta Powerproject Interview Proxy Support',
  tagline:
    'Real-time coaching and live assistance for Asta Powerproject interviews — construction bar-chart planning, logic and constraints, progress and baselines, line-of-balance and 4D, as asked across UK and European construction.',
  painIntro:
    'Much of UK and European construction plans in Asta Powerproject, and interviews reflect that. We prepare you for Asta-specific and general construction-planning questions, and support you live.',
  heroVariant:
    'We cover Asta bar-chart planning and logic, progress and reschedule, resource and cost, line-of-balance/location-based planning, and 4D/BIM links — plus the construction-sequencing reasoning UK and EU interviewers probe. Guidance is calibrated to the contractor and seniority.',
  topics: [
    'Bar-chart planning, logic and constraints in Asta',
    'Progress, baselines and reschedule',
    'Resource and cost in Powerproject',
    'Line-of-balance and location-based planning',
    'Buildable construction sequencing reasoning',
    '4D/BIM-linked scheduling concepts',
  ],
  geoLinks: [UK_LINK, UAE_LINK],
  techLinks: [ASTA_LINK, P6_PRO_LINK],
});

export const acumenInterview = interviewPage({
  slug: 'deltek-acumen-interview-proxy-support',
  entity: 'Deltek Acumen',
  title: 'Deltek Acumen Fuse & Risk Interview Proxy Support | Proxy Tech Support',
  description:
    'Deltek Acumen interview proxy support — real-time coaching and live assistance on schedule quality (Fuse/DCMA) and Monte Carlo schedule risk (Acumen Risk) for project-controls and risk interviews.',
  keywords: [
    'deltek acumen interview proxy support', 'acumen fuse interview', 'acumen risk interview',
    'dcma 14 point interview', 'schedule risk interview questions', 'acumen proxy interview',
  ],
  h1: 'Deltek Acumen (Fuse & Risk) Interview Proxy Support',
  tagline:
    'Real-time coaching and live assistance for Deltek Acumen interviews — schedule quality and DCMA 14-point analysis in Fuse, and Monte Carlo schedule risk and P50/P80 in Acumen Risk.',
  painIntro:
    'Project-controls and risk roles increasingly expect Acumen fluency — reading Fuse metrics and running defensible Acumen Risk analyses. We prepare you for both and support you live.',
  heroVariant:
    'We cover Acumen Fuse schedule-quality metrics and DCMA 14-point interpretation, and Acumen Risk Monte Carlo — uncertainty, risk events, correlation and P50/P80 — with the judgement interviewers look for (improving the schedule, not gaming the score).',
  topics: [
    'Acumen Fuse metrics and DCMA 14-point interpretation',
    'Translating Fuse findings into real schedule fixes',
    'Monte Carlo schedule risk in Acumen Risk',
    'Duration uncertainty, risk events and correlation',
    'P50/P80 completion and contingency reasoning',
    'Communicating risk results to stakeholders',
  ],
  geoLinks: [USA_LINK, UK_LINK],
  techLinks: [ACUMEN_LINK, P6_PRO_LINK],
  extra: [KNOWLEDGE_HUB_LINK],
});

// ─── Role-specific interview resources ───────────────────────────────────────

export const planningEngineerInterview = interviewPage({
  slug: 'planning-engineer-interview-proxy-support',
  entity: 'Planning Engineer',
  title: 'Planning Engineer Interview Proxy Support | Proxy Tech Support',
  description:
    'Planning Engineer interview proxy support — real-time coaching and live assistance on Primavera P6 scheduling, progress measurement, delay/variance and client reporting scenarios for planning-engineer interviews.',
  keywords: [
    'planning engineer interview proxy support', 'planning engineer interview proxy', 'planning engineer proxy interview',
    'planning engineer interview questions', 'senior planning engineer interview', 'planning engineer mock interview',
  ],
  h1: 'Planning Engineer Interview Proxy Support',
  tagline:
    'Real-time coaching and live assistance for planning-engineer interviews — Primavera P6 scheduling, progress and manpower, delay and variance, and the client-reporting scenarios that define the role.',
  painIntro:
    'Planning-engineer interviews — especially in the Gulf, UK and EPC/energy — are scenario-heavy and progress-focused. We prepare you for the real questions and support you discreetly in the live round.',
  heroVariant:
    'We cover baseline and look-ahead scheduling, progress measurement and manpower histograms, delay notifications and variance, recovery planning, and the client/management reporting scenarios interviewers use. Guidance is calibrated to planning-engineer and senior planning-engineer levels.',
  topics: [
    'Baseline, Level 3/4 and look-ahead scheduling scenarios',
    'Progress measurement and manpower histograms',
    'Delay notification, variance and recovery questions',
    'Client and management reporting scenarios',
    'Interface and multi-discipline coordination',
    'Scenario and hand-calculation questions',
  ],
  geoLinks: [KSA_LINK, UAE_LINK],
  techLinks: [P6_PRO_LINK, OPC_LINK],
  extra: [PLANNING_ENGINEER_ROLE_LINK],
});

export const projectSchedulerInterview = interviewPage({
  slug: 'project-scheduler-interview-proxy-support',
  entity: 'Project Scheduler',
  title: 'Project Scheduler Interview Proxy Support | Proxy Tech Support',
  description:
    'Project Scheduler interview proxy support — real-time coaching and live assistance on IMS development, DCMA schedule quality, EVM and critical-path scenarios for scheduler and integrated master scheduler interviews.',
  keywords: [
    'project scheduler interview proxy support', 'project scheduler interview proxy', 'integrated master scheduler interview',
    'ims interview questions', 'scheduler proxy interview', 'project scheduler mock interview',
  ],
  h1: 'Project Scheduler Interview Proxy Support',
  tagline:
    'Real-time coaching and live assistance for project-scheduler and integrated master scheduler interviews — IMS development, DCMA schedule quality, EVM integration and critical-path scenarios.',
  painIntro:
    'US and Canadian scheduler interviews lean on DCMA-style quality questions and schedule scenarios. We prepare you for exactly that and support you discreetly in the live round.',
  heroVariant:
    'We cover integrated master schedule development and maintenance, DCMA 14-point quality, schedule-cost integration and EVM, re-baselining and change, and the scenario questions (negative float, out-of-sequence, recovery) that scheduler interviews use.',
  topics: [
    'Integrated master schedule (IMS) development and maintenance',
    'DCMA 14-point schedule-quality questions',
    'Schedule-cost integration and EVM',
    'Baseline management, change and re-baselining',
    'Critical-path, variance and look-ahead scenarios',
    'Out-of-sequence, negative float and recovery questions',
  ],
  geoLinks: [USA_LINK, UK_LINK],
  techLinks: [P6_PRO_LINK, ACUMEN_LINK],
  extra: [PROJECT_SCHEDULER_ROLE_LINK],
});

export const pcEngineerInterview = interviewPage({
  slug: 'project-controls-engineer-interview-proxy-support',
  entity: 'Project Controls Engineer',
  title: 'Project Controls Engineer Interview Proxy Support | Proxy Tech Support',
  description:
    'Project Controls Engineer interview proxy support — real-time coaching and live assistance across schedule, cost, EVM, risk and reporting scenarios for project-controls engineer and specialist interviews.',
  keywords: [
    'project controls engineer interview proxy support', 'project controls interview proxy', 'project controls interview questions',
    'controls engineer proxy interview', 'cost and schedule interview', 'project controls mock interview',
  ],
  h1: 'Project Controls Engineer Interview Proxy Support',
  tagline:
    'Real-time coaching and live assistance for project-controls engineer and specialist interviews — the integrated schedule, cost, EVM, risk and reporting scenarios that define the controls role.',
  painIntro:
    'Controls-engineer interviews expect you to connect schedule and cost and defend the numbers. We prepare you across the full controls scope and support you live.',
  heroVariant:
    'We cover schedule and critical path, cost loading and budgets, EVM (PV/EV/AC, CPI/SPI, EAC), change and trend management, schedule risk, and the integrated reporting scenarios interviewers use — calibrated to controls-engineer, specialist and lead levels.',
  topics: [
    'Schedule development, updates and critical path',
    'Cost loading, budgets and forecasting',
    'EVM — PV/EV/AC, CPI/SPI, EAC/ETC/VAC',
    'Change control and trend management',
    'Schedule risk and contingency',
    'Integrated schedule-and-cost reporting scenarios',
  ],
  geoLinks: [USA_LINK, KSA_LINK],
  techLinks: [P6_PRO_LINK, ACUMEN_LINK],
  extra: [PC_ENGINEER_ROLE_LINK, KNOWLEDGE_HUB_LINK],
});

export const dataCentreSchedulerInterview = interviewPage({
  slug: 'data-center-scheduler-interview-proxy-support',
  entity: 'Data Centre Scheduler',
  title: 'Data Centre Scheduler Interview Proxy Support | Proxy Tech Support',
  description:
    'Data Centre Scheduler interview proxy support — real-time coaching and live assistance on long-lead equipment, MEP sequencing and L1–L5 commissioning/IST scenarios for mission-critical scheduler interviews.',
  keywords: [
    'data center scheduler interview proxy support', 'data centre scheduler interview', 'mission critical scheduler interview',
    'data center commissioning interview', 'hyperscale scheduler interview', 'data center scheduler proxy interview',
  ],
  h1: 'Data Centre Scheduler Interview Proxy Support',
  tagline:
    'Real-time coaching and live assistance for data-centre and mission-critical scheduler interviews — long-lead equipment, MEP density, and Level 1–5 commissioning / integrated systems testing scenarios.',
  painIntro:
    'Data-centre scheduler interviews probe whether you understand the commissioning-driven critical path and long-lead equipment risk. We prepare you for the sector-specific scenarios and support you live.',
  heroVariant:
    'We cover hyperscale/colocation build sequencing, long-lead electrical/mechanical procurement, MEP installation density, the Level 1–5 commissioning and IST sequence that drives go-live, and the handover milestones interviewers ask about — calibrated to mission-critical employers.',
  topics: [
    'Hyperscale/colocation build sequencing scenarios',
    'Long-lead equipment procurement risk',
    'MEP installation density and coordination',
    'Level 1–5 commissioning and integrated systems testing',
    'Energisation, witnessing and handover milestones',
    'Recovery scenarios on a commissioning-driven critical path',
  ],
  geoLinks: [USA_LINK, UK_LINK],
  techLinks: [P6_PRO_LINK, OPC_LINK],
  extra: [DATACENTRE_SCHEDULER_ROLE_LINK],
});

export const epcPlanningInterview = interviewPage({
  slug: 'epc-planning-engineer-interview-proxy-support',
  entity: 'EPC Planning Engineer',
  title: 'EPC Planning Engineer Interview Proxy Support | Proxy Tech Support',
  description:
    'EPC Planning Engineer interview proxy support — real-time coaching and live assistance on engineering-procurement-construction sequencing, long-lead procurement and mechanical completion scenarios for EPC interviews.',
  keywords: [
    'epc planning engineer interview proxy support', 'epc planning engineer interview', 'epc scheduler interview',
    'mechanical completion interview', 'epc proxy interview', 'epc planning mock interview',
  ],
  h1: 'EPC Planning Engineer Interview Proxy Support',
  tagline:
    'Real-time coaching and live assistance for EPC planning-engineer interviews — integrated engineering, procurement and construction sequencing, long-lead procurement, and mechanical-completion/commissioning scenarios.',
  painIntro:
    'EPC interviews probe how you connect engineering, procurement and construction into one schedule and manage long-lead risk. We prepare you for the integrated scenarios and support you live.',
  heroVariant:
    'We cover engineering-deliverable and IFC tracking, vendor-document and long-lead procurement sequencing, fabrication and construction, and the mechanical-completion / pre-commissioning / commissioning path to handover — the scenarios EPC contractors and owners ask about.',
  topics: [
    'Integrated engineering-procurement-construction sequencing',
    'Engineering deliverables and IFC tracking',
    'Vendor documents and long-lead procurement',
    'Fabrication, logistics and construction sequencing',
    'Mechanical completion and commissioning scenarios',
    'Interface and progress-measurement questions',
  ],
  geoLinks: [KSA_LINK, UAE_LINK],
  techLinks: [P6_PRO_LINK, ACUMEN_LINK],
});

export const costControlInterview = interviewPage({
  slug: 'cost-control-engineer-interview-proxy-support',
  entity: 'Cost Control Engineer',
  title: 'Cost Control Engineer Interview Proxy Support | Proxy Tech Support',
  description:
    'Cost Control Engineer interview proxy support — real-time coaching and live assistance on budgets, commitments, EVM, EAC forecasting and cost reporting scenarios for cost-controls interviews.',
  keywords: [
    'cost control engineer interview proxy support', 'cost engineer interview', 'cost controller interview',
    'evm cost interview questions', 'eac forecasting interview', 'cost control proxy interview',
  ],
  h1: 'Cost Control Engineer Interview Proxy Support',
  tagline:
    'Real-time coaching and live assistance for cost-control engineer interviews — budgets and CBS, commitments and actuals, EVM, EAC forecasting and cost reporting, tied back to the schedule.',
  painIntro:
    'Cost-controls interviews test whether you can track, forecast and explain cost against schedule. We prepare you for the numbers and the scenarios and support you live.',
  heroVariant:
    'We cover cost breakdown structure and budgets, commitments and actuals, trend and change, EVM (CPI/SPI, TCPI) and EAC/ETC forecasting, cash flow, and cost-reporting scenarios — calibrated to cost-engineer and cost-controller roles.',
  topics: [
    'Budgets and cost breakdown structure (CBS)',
    'Commitments, actuals and accruals',
    'Trend and change management',
    'EVM — CPI/SPI, TCPI and interpretation',
    'EAC/ETC forecasting methods',
    'Cash-flow and cost-reporting scenarios',
  ],
  geoLinks: [UAE_LINK, USA_LINK],
  techLinks: [P6_PRO_LINK, ACUMEN_LINK],
  extra: [KNOWLEDGE_HUB_LINK],
});

// ─── Country-specific interview market coverage ──────────────────────────────

export const p6InterviewUSA = interviewPage({
  slug: 'primavera-p6-interview-proxy-support-usa',
  entity: 'USA Primavera P6',
  title: 'Primavera P6 Interview Proxy Support USA | Proxy Tech Support',
  description:
    'Primavera P6 interview proxy support for the USA — real-time coaching and live assistance for Project Scheduler, Integrated Master Scheduler and Project Controls interviews across US data centre, EPC and federal programmes.',
  keywords: [
    'primavera p6 interview proxy usa', 'project scheduler interview usa', 'integrated master scheduler interview usa',
    'project controls interview usa', 'data center scheduler interview usa', 'p6 proxy interview usa',
  ],
  h1: 'Primavera P6 Interview Proxy Support — USA',
  tagline:
    'Real-time coaching and live assistance for US planning and project-controls interviews — DCMA-quality, EVM and scenario questions for scheduler, IMS and controls roles across data centre, EPC and federal programmes.',
  painIntro:
    'US scheduler and controls interviews expect DCMA-style quality reasoning and EVM fluency, often with practical P6 exercises. We prepare you to US expectations across all time zones and support you live.',
  heroVariant:
    'We align to US titles (Project Scheduler, Integrated Master Scheduler, Project Controls Specialist) and formats — DCMA 14-point, EVM on federal/large commercial work, and data-centre commissioning scenarios. Guidance is calibrated to the employer and seniority, across all US time zones.',
  topics: [
    'DCMA 14-point schedule-quality questions',
    'EVM for federal and large commercial programmes',
    'Integrated master schedule scenarios',
    'Data-centre commissioning sequencing',
    'Practical Primavera P6 exercises',
    'Behavioral and stakeholder questions US employers ask',
  ],
  geoLinks: [USA_LINK, UK_LINK],
  techLinks: [P6_PRO_LINK, ACUMEN_LINK],
  extra: [EXISTING.p6InterviewArticle],
});

export const p6InterviewUK = interviewPage({
  slug: 'primavera-p6-interview-proxy-support-uk',
  entity: 'UK Primavera P6',
  title: 'Primavera P6 Interview Proxy Support UK | Proxy Tech Support',
  description:
    'Primavera P6 interview proxy support for the UK — real-time coaching and live assistance for Planner, Senior Planner and Project Controls interviews across UK infrastructure, nuclear and data centre programmes.',
  keywords: [
    'primavera p6 interview proxy uk', 'planner interview uk', 'senior planner interview uk',
    'project controls interview uk', 'programme planner interview', 'p6 proxy interview uk',
  ],
  h1: 'Primavera P6 Interview Proxy Support — UK',
  tagline:
    'Real-time coaching and live assistance for UK planning interviews — Planner, Senior Planner, Programme Planner and Project Controls roles across major infrastructure, nuclear and data-centre programmes.',
  painIntro:
    'UK planning interviews often cover both Primavera P6 and Asta Powerproject, NEC-style programme thinking, and major-programme scenarios. We prepare you to UK expectations and support you live.',
  heroVariant:
    'We align to UK titles and formats — Planner/Senior/Programme Planner and Project Controls Engineer — across rail, nuclear, water and data-centre programmes, including Asta Powerproject where relevant and NEC/programme-management reasoning.',
  topics: [
    'Primavera P6 and Asta Powerproject questions',
    'Major-programme and NEC programme reasoning',
    'Infrastructure and nuclear scheduling scenarios',
    'Data-centre construction sequencing',
    'Progress, baseline and variance questions',
    'Behavioral and stakeholder questions UK employers ask',
  ],
  geoLinks: [UK_LINK, USA_LINK],
  techLinks: [P6_PRO_LINK, ASTA_LINK],
});

export const p6InterviewSaudi = interviewPage({
  slug: 'primavera-p6-interview-proxy-support-saudi-arabia',
  entity: 'Saudi Arabia Planning Engineer',
  title: 'Planning Engineer Interview Proxy Support Saudi Arabia | Proxy Tech Support',
  description:
    'Planning Engineer interview proxy support for Saudi Arabia — real-time coaching and live assistance for giga-project, EPC and energy planning-engineer interviews aligned to Kingdom reporting standards.',
  keywords: [
    'planning engineer interview proxy saudi arabia', 'primavera p6 interview proxy saudi arabia', 'planning engineer interview riyadh',
    'giga project interview', 'epc planning engineer interview ksa', 'project controls interview saudi arabia',
  ],
  h1: 'Planning Engineer Interview Proxy Support — Saudi Arabia',
  tagline:
    'Real-time coaching and live assistance for Saudi planning-engineer interviews — giga-projects, EPC and energy — aligned to Kingdom progress-reporting and client-schedule expectations.',
  painIntro:
    'Saudi planning-engineer interviews are scenario- and progress-heavy, reflecting giga-project and EPC demands. We prepare you to Kingdom expectations and support you live, aligned to AST.',
  heroVariant:
    'We align to Saudi titles (Planning Engineer, Senior Planning Engineer, Civil/MEP Planning Engineer, Project Control Engineer) and giga-project/EPC scenarios, with the intensive progress-measurement and client-reporting culture interviewers probe.',
  topics: [
    'Giga-project and large-development scheduling scenarios',
    'EPC and energy sequencing questions',
    'Progress measurement and manpower histograms',
    'Client progress-reporting scenarios',
    'Delay, variance and recovery questions',
    'Practical Primavera P6 exercises',
  ],
  geoLinks: [KSA_LINK, UAE_LINK],
  techLinks: [P6_PRO_LINK, OPC_LINK],
  extra: [PLANNING_ENGINEER_ROLE_LINK],
});

export const p6InterviewUAE = interviewPage({
  slug: 'primavera-p6-interview-proxy-support-uae',
  entity: 'UAE Planning Engineer',
  title: 'Planning Engineer Interview Proxy Support UAE Dubai | Proxy Tech Support',
  description:
    'Planning Engineer interview proxy support for the UAE — real-time coaching and live assistance for Dubai and Abu Dhabi construction, EPC and energy planning-engineer interviews aligned to Gulf reporting standards.',
  keywords: [
    'planning engineer interview proxy uae', 'planning engineer interview proxy dubai', 'primavera p6 interview proxy dubai',
    'epc planning engineer interview uae', 'project controls interview dubai', 'planning engineer interview abu dhabi',
  ],
  h1: 'Planning Engineer Interview Proxy Support — UAE',
  tagline:
    'Real-time coaching and live assistance for UAE planning-engineer interviews — Dubai and Abu Dhabi construction, ADNOC/energy EPC — aligned to Gulf progress-reporting and client-schedule expectations.',
  painIntro:
    'UAE planning-engineer interviews are scenario- and reporting-heavy across construction and energy. We prepare you to Gulf expectations and support you live, aligned to GST.',
  heroVariant:
    'We align to UAE titles (Planning Engineer, Senior Planning Engineer, Civil/MEP Planning Engineer, Project Control Engineer) and Dubai/Abu Dhabi construction and ADNOC/energy EPC scenarios, with the demanding client-reporting culture interviewers probe.',
  topics: [
    'Dubai high-rise and infrastructure scheduling scenarios',
    'ADNOC and energy EPC sequencing questions',
    'Progress measurement and manpower histograms',
    'Client progress-reporting scenarios',
    'Delay, variance and recovery questions',
    'Practical Primavera P6 exercises',
  ],
  geoLinks: [UAE_LINK, KSA_LINK],
  techLinks: [P6_PRO_LINK, OPC_LINK],
  extra: [PLANNING_ENGINEER_ROLE_LINK],
});

export const p6InterviewAustralia = interviewPage({
  slug: 'primavera-p6-interview-proxy-support-australia',
  entity: 'Australia Project Controls',
  title: 'Project Controls Interview Proxy Support Australia | Proxy Tech Support',
  description:
    'Project controls interview proxy support for Australia — real-time coaching and live assistance for scheduler, shutdown planner and project-controls interviews across mining, energy and infrastructure.',
  keywords: [
    'primavera p6 interview proxy australia', 'project scheduler interview australia', 'shutdown planner interview',
    'project controls interview australia', 'mining scheduler interview perth', 'p6 proxy interview australia',
  ],
  h1: 'Project Controls Interview Proxy Support — Australia',
  tagline:
    'Real-time coaching and live assistance for Australian planning and project-controls interviews — scheduler, shutdown planner and controls roles across mining, energy and infrastructure.',
  painIntro:
    'Australian interviews — especially in mining and shutdowns from Perth — probe production-rate scheduling, turnaround planning and FIFO-aware delivery. We prepare you and support you live across Australian time zones.',
  heroVariant:
    'We align to Australian titles (Project Planner, Project Scheduler, Shutdown/Maintenance Planner, Project Controls Specialist) and sector scenarios — mining and resources, plant shutdowns/turnarounds, and east-coast infrastructure — with seasonal and remote-logistics constraints.',
  topics: [
    'Mining and resources scheduling scenarios',
    'Shutdown and turnaround planning questions',
    'Production-rate and quantity-based progress',
    'Infrastructure and transit scenarios',
    'FIFO and remote-logistics constraints',
    'Practical Primavera P6 exercises',
  ],
  geoLinks: [USA_LINK, UK_LINK],
  techLinks: [P6_PRO_LINK, ACUMEN_LINK],
});

// ─── Interview stage & exercise resources ────────────────────────────────────

export const p6TechnicalExercises = interviewPage({
  slug: 'primavera-p6-technical-interview-exercises',
  entity: 'Primavera P6 Practical',
  title: 'Primavera P6 Practical Technical Interview Exercises | Proxy Tech Support',
  description:
    'Primavera P6 practical technical interview exercises — worked CPM, WBS, negative-float, resource/cost-loading, EVM and schedule-recovery exercises with real-time coaching for planning and scheduler interviews.',
  keywords: [
    'primavera p6 technical interview exercises', 'p6 practical interview test', 'cpm calculation interview',
    'wbs exercise interview', 'negative float exercise', 'evm calculation interview',
  ],
  h1: 'Primavera P6 Practical Technical Interview Exercises',
  tagline:
    'Worked, practical exercises for Primavera P6 technical interviews — CPM by hand, WBS and logic building, negative-float diagnosis, resource/cost loading, EVM, and schedule recovery, with real-time coaching.',
  painIntro:
    'Many planning interviews include a practical P6 test or hand-calculation. We walk you through the exact exercise types so you can perform them cleanly — and support you live if the test is during the interview.',
  heroVariant:
    'These are genuine practice exercises, not an answer key to any employer’s confidential assessment. We cover forward/backward pass, building a short WBS and network, diagnosing and fixing negative float, resource and cost loading, EVM calculation, and a schedule-recovery scenario — the way interviewers actually set them.',
  topics: [
    'CPM forward/backward pass and float by hand',
    'Building a WBS, coding and logic network from a brief',
    'Diagnosing and fixing negative float and open ends',
    'Resource and cost loading and reading histograms/S-curves',
    'EVM calculation — PV/EV/AC, CPI/SPI, EAC',
    'A worked schedule-recovery / acceleration scenario',
  ],
  geoLinks: [USA_LINK, UK_LINK],
  techLinks: [P6_PRO_LINK, KNOWLEDGE_HUB_LINK],
  extra: [EXISTING.p6InterviewArticle, P6_JOB_HUB_LINK],
});

export const planningScenarioInterview = interviewPage({
  slug: 'planning-engineer-scenario-interview-questions',
  entity: 'Planning Engineer Scenario',
  title: 'Planning Engineer Scenario-Based Interview Questions | Proxy Tech Support',
  description:
    'Planning Engineer scenario-based interview questions — worked scenarios on recovery, out-of-sequence progress, delay, concurrency and reporting dilemmas, with real-time coaching for planning and controls interviews.',
  keywords: [
    'planning engineer scenario interview questions', 'scenario based planning interview', 'schedule recovery interview scenario',
    'out of sequence progress interview', 'delay scenario interview', 'planning engineer situational interview',
  ],
  h1: 'Planning Engineer Scenario-Based Interview Questions',
  tagline:
    'Worked scenario-based questions for planning and controls interviews — recovery, out-of-sequence progress, delay and concurrency, and reporting dilemmas, with real-time coaching and structured answers.',
  painIntro:
    'Senior planning interviews are dominated by “what would you do if…” scenarios. We prepare you with structured, defensible approaches to the common ones — and support you live.',
  heroVariant:
    'We work through realistic scenarios — the schedule is three months late, progress is out of sequence, a key activity slipped, the client disputes a delay, two reports disagree — and build structured answers that show judgement, method and communication, exactly what interviewers reward.',
  topics: [
    'The schedule is late — how do you build a recovery plan?',
    'Out-of-sequence progress — retained logic vs progress override',
    'A key long-lead item slipped — replanning approach',
    'The client disputes a delay — how do you substantiate it?',
    'Two reports disagree — reconciling schedule and cost',
    'Communicating bad schedule news to stakeholders',
  ],
  geoLinks: [KSA_LINK, UAE_LINK],
  techLinks: [P6_PRO_LINK, KNOWLEDGE_HUB_LINK],
  extra: [PLANNING_ENGINEER_ROLE_LINK],
});

export const primaveraInterviewPages: LandingPageConfig[] = [
  p6SchedulerInterview,
  opcInterview,
  astaInterview,
  acumenInterview,
  planningEngineerInterview,
  projectSchedulerInterview,
  pcEngineerInterview,
  dataCentreSchedulerInterview,
  epcPlanningInterview,
  costControlInterview,
  p6InterviewUSA,
  p6InterviewUK,
  p6InterviewSaudi,
  p6InterviewUAE,
  p6InterviewAustralia,
  p6TechnicalExercises,
  planningScenarioInterview,
];

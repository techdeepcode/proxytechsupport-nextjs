import type { LandingPageConfig, LandingRelatedLink } from '../landing-pages';
import {
  p6Page,
  relatedLinks,
  jobSupportHighlights,
  p6JobFaqs,
  EXISTING,
  PC_MASTER_HUB_LINK,
  P6_JOB_HUB_LINK,
  P6_HUB_LINK,
  KNOWLEDGE_HUB_LINK,
  INTERVIEW_HUB_LINK,
  AI_HUB_LINK,
  PC_ENGINEER_ROLE_LINK,
  PLANNING_ENGINEER_ROLE_LINK,
  P6_PRO_LINK,
  OPC_LINK,
  ACUMEN_LINK,
  POWERBI_LINK,
  USA_LINK,
  UK_LINK,
  KSA_LINK,
  UAE_LINK,
} from './shared';

/**
 * Proxy Job Support service cluster — the "we do this with you, on your live schedule" pages
 * for the key project-controls deliverables. These are SERVICE-framed (schedule recovery,
 * baseline development, DCMA review, EVM, forensic delay, reporting, onboarding), deliberately
 * distinct from the educational concept pages in technical-knowledge-pages.ts to avoid
 * keyword cannibalization. All describe authorized assistance on the candidate's own work.
 */

function servicePage(cfg: {
  slug: string;
  service: string;
  title: string;
  description: string;
  keywords: string[];
  h1: string;
  tagline: string;
  painIntro: string;
  heroVariant: string;
  focus: string;
  cases: string[];
  techLinks: LandingRelatedLink[];
  extra?: LandingRelatedLink[];
  problemLink?: LandingRelatedLink;
}): LandingPageConfig {
  return p6Page({
    slug: cfg.slug,
    title: cfg.title,
    description: cfg.description,
    keywords: cfg.keywords,
    h1: cfg.h1,
    tagline: cfg.tagline,
    heroEyebrow: `${cfg.service} Support`,
    painIntro: cfg.painIntro,
    heroVariant: cfg.heroVariant,
    highlights: jobSupportHighlights,
    faqs: p6JobFaqs(cfg.service, cfg.focus),
    useCasesSection: { title: `${cfg.service} — Where We Help`, cases: cfg.cases },
    proxySection: {
      title: `${cfg.service}: Delivery, Interview & Career Support`,
      intro: `We back you on ${cfg.service.toLowerCase()} end to end — real-time delivery help on your live schedule, interview coaching for roles that require it, and profile engineering so the experience shows on your CV.`,
      points: [
        `Same-day, confidential, authorized support on your own ${cfg.service.toLowerCase()} work`,
        'Senior planners and project-controls engineers on the call with you',
        'Clear hand-back so you can maintain and defend the work yourself',
        'Links into interview coaching and profile engineering',
      ],
    },
    relatedLinks: relatedLinks({
      geoLinks: [USA_LINK, UK_LINK],
      techLinks: cfg.techLinks,
      problemLink: cfg.problemLink ?? P6_JOB_HUB_LINK,
      proxyLink: INTERVIEW_HUB_LINK,
      additionalLinks: [PC_MASTER_HUB_LINK, P6_HUB_LINK, KNOWLEDGE_HUB_LINK, ...(cfg.extra ?? [])],
    }),
  });
}

export const scheduleRecovery = servicePage({
  slug: 'primavera-p6-schedule-recovery-support',
  service: 'Schedule Recovery',
  title: 'Primavera P6 Schedule Recovery Support | Proxy Tech Support',
  description:
    'Primavera P6 schedule recovery support — real-time help building defensible recovery and acceleration schedules, crashing and fast-tracking, and negative-float cleanup when your project is running late.',
  keywords: [
    'primavera p6 schedule recovery support', 'schedule recovery plan', 'acceleration schedule p6',
    'crashing fast tracking schedule', 'late project recovery primavera', 'recovery schedule help',
  ],
  h1: 'Primavera P6 Schedule Recovery Support',
  tagline:
    'Real-time help when your project is late — building a defensible Primavera P6 recovery schedule, evaluating acceleration, crashing and fast-tracking, and getting the critical path back under control.',
  painIntro:
    'The project is behind, the client wants a recovery plan, and the numbers have to be credible. We work the recovery with you on your real schedule — not a theoretical exercise.',
  heroVariant:
    'We help you diagnose why you are late (logic, progress, resources, or scope), model realistic recovery options — resequencing, crashing, fast-tracking, added shifts — and produce a defensible recovery schedule and narrative the client will accept, all in Primavera P6.',
  focus: 'recovery and acceleration scheduling, crashing and fast-tracking analysis, and defensible recovery narratives when the project is late',
  cases: [
    'Diagnosing the real cause of the slippage',
    'Modelling resequencing, crashing and fast-tracking options',
    'Added-shift and resource-driven acceleration analysis',
    'Rebuilding a credible, defensible critical path',
    'Recovery schedule and narrative for client acceptance',
    'Tracking recovery against the plan week to week',
  ],
  techLinks: [P6_PRO_LINK, ACUMEN_LINK],
  problemLink: EXISTING.production,
  extra: [PC_ENGINEER_ROLE_LINK],
});

export const baselineDevelopment = servicePage({
  slug: 'primavera-p6-baseline-development-support',
  service: 'Baseline Development',
  title: 'Primavera P6 Baseline Development Support | Proxy Tech Support',
  description:
    'Primavera P6 baseline development support — real-time help building a sound baseline schedule: WBS, activity coding, logic, calendars, constraints and a clean critical path ready for client approval.',
  keywords: [
    'primavera p6 baseline development support', 'baseline schedule p6', 'build baseline primavera',
    'wbs logic baseline', 'tender schedule p6', 'baseline schedule help',
  ],
  h1: 'Primavera P6 Baseline Development Support',
  tagline:
    'Real-time help building a sound Primavera P6 baseline — WBS and activity coding, logic and calendars, constraints and a clean, defensible critical path ready for client approval.',
  painIntro:
    'A weak baseline haunts a project for its whole life. We help you build a baseline that is logically sound, properly coded, resource/cost-ready and defensible at the baseline review.',
  heroVariant:
    'We work with you to structure the WBS and coding, build buildable logic with minimal constraints, set correct calendars, establish a clean critical path, and load resources and cost — producing a baseline that passes DCMA-style checks and client approval, in Primavera P6.',
  focus: 'baseline schedule development — WBS, activity coding, logic, calendars, constraints, critical path and resource/cost readiness',
  cases: [
    'WBS and activity-coding structure',
    'Buildable logic with minimal hard constraints',
    'Correct calendars and working patterns',
    'A clean, defensible critical path',
    'Resource and cost loading readiness',
    'Passing baseline review and DCMA-style checks',
  ],
  techLinks: [P6_PRO_LINK, OPC_LINK],
  extra: [PLANNING_ENGINEER_ROLE_LINK],
});

export const scheduleUpdate = servicePage({
  slug: 'primavera-p6-schedule-update-support',
  service: 'Schedule Updating',
  title: 'Primavera P6 Schedule Update Support | Proxy Tech Support',
  description:
    'Primavera P6 schedule update support — real-time help running clean monthly updates: data date, actuals, remaining duration, out-of-sequence progress, retained logic vs progress override and variance.',
  keywords: [
    'primavera p6 schedule update support', 'monthly schedule update p6', 'data date progress update',
    'out of sequence progress', 'retained logic progress override', 'schedule update help',
  ],
  h1: 'Primavera P6 Schedule Update Support',
  tagline:
    'Real-time help running a clean Primavera P6 update — setting the data date, statusing actuals and remaining durations, handling out-of-sequence progress, and producing variance that reconciles.',
  painIntro:
    'A sloppy update breaks trust in the schedule. We help you status the schedule correctly, handle out-of-sequence progress properly, and produce an update that holds up in the progress meeting.',
  heroVariant:
    'We work the update with you — correct data date, actual start/finish and remaining durations, physical vs duration percent complete, retained-logic vs progress-override decisions for out-of-sequence work, and variance against baseline — so the update is clean and defensible in Primavera P6.',
  focus: 'monthly schedule updating — data date, actuals and remaining durations, out-of-sequence progress, and variance analysis',
  cases: [
    'Setting the data date and statusing actuals correctly',
    'Remaining duration and percent-complete methods',
    'Out-of-sequence progress: retained logic vs progress override',
    'Recalculating and sanity-checking the critical path',
    'Variance against baseline and trend',
    'A clean update and progress narrative for the client',
  ],
  techLinks: [P6_PRO_LINK, POWERBI_LINK],
});

export const resourceCostLoading = servicePage({
  slug: 'primavera-p6-resource-cost-loading-support',
  service: 'Resource & Cost Loading',
  title: 'Primavera P6 Resource & Cost Loading Support | Proxy Tech Support',
  description:
    'Primavera P6 resource and cost loading support — real-time help loading resources and cost, building manpower histograms and S-curves, leveling, and producing cash-flow and progress curves that reconcile.',
  keywords: [
    'primavera p6 resource cost loading support', 'resource loading p6', 'cost loading primavera',
    'manpower histogram s-curve', 'resource leveling p6', 'cash flow curve schedule',
  ],
  h1: 'Primavera P6 Resource & Cost Loading Support',
  tagline:
    'Real-time help loading resources and cost in Primavera P6 — building manpower histograms and S-curves, resource leveling, and producing cash-flow and progress curves that reconcile with the schedule.',
  painIntro:
    'Resource and cost loading is where schedules meet reality — and where histograms and S-curves either reconcile or embarrass you in front of the client. We help you load it correctly.',
  heroVariant:
    'We help you set up resources and roles, assign and spread them correctly, load cost against the CBS, build manpower histograms and planned/earned/actual S-curves, and apply resource leveling where needed — producing curves that reconcile with the schedule in Primavera P6.',
  focus: 'resource and cost loading, manpower histograms and S-curves, resource leveling, and cash-flow/progress curves',
  cases: [
    'Resource and role setup, assignment and spreading',
    'Cost loading against the cost breakdown structure',
    'Manpower histograms and resource curves',
    'Planned, earned and actual S-curves',
    'Resource leveling and smoothing',
    'Cash-flow and progress curves that reconcile',
  ],
  techLinks: [P6_PRO_LINK, POWERBI_LINK],
});

export const dcmaReview = servicePage({
  slug: 'dcma-schedule-quality-review-support',
  service: 'DCMA Schedule Quality Review',
  title: 'DCMA 14-Point Schedule Quality Review Support | Proxy Tech Support',
  description:
    'DCMA 14-point schedule quality review support — real-time help assessing and fixing your Primavera P6 schedule against the DCMA 14-point assessment and client quality metrics, using Acumen Fuse where available.',
  keywords: [
    'dcma schedule quality review support', 'dcma 14 point assessment', 'schedule health check p6',
    'acumen fuse quality review', 'schedule quality metrics', 'dcma check help',
  ],
  h1: 'DCMA 14-Point Schedule Quality Review Support',
  tagline:
    'Real-time help getting your Primavera P6 schedule through a DCMA 14-point assessment — diagnosing logic, float, constraint and lag problems and fixing the real issues, not just chasing the ratios.',
  painIntro:
    'Your schedule has to pass a DCMA/Fuse review and the metrics are red. We help you understand each check, find the genuine problems, and fix them so the schedule is both compliant and sound.',
  heroVariant:
    'We work through the DCMA 14-point checks — logic, leads/lags, relationship types, hard constraints, high float, negative float, high duration, invalid dates, resources, missed tasks, critical path test, CPLI, BEI and more — and translate findings into concrete Primavera P6 fixes, using Acumen Fuse where you have it. We verify the current applicability of each metric rather than apply it blindly.',
  focus: 'DCMA 14-point schedule quality assessment, health checks, and translating findings into concrete Primavera P6 fixes',
  cases: [
    'Logic, open-ends and relationship-type checks',
    'Lead/lag, hard-constraint and high-float issues',
    'Negative float and high-duration cleanup',
    'Critical path test, CPLI and BEI interpretation',
    'Using Acumen Fuse to drive the review',
    'A clean schedule ready for client/DCMA submission',
  ],
  techLinks: [ACUMEN_LINK, P6_PRO_LINK],
  extra: [KNOWLEDGE_HUB_LINK],
});

export const evmAnalysis = servicePage({
  slug: 'earned-value-management-analysis-support',
  service: 'Earned Value Management',
  title: 'Earned Value Management (EVM) Analysis Support | Proxy Tech Support',
  description:
    'Earned Value Management analysis support — real-time help setting up and running EVM: PV/EV/AC, CPI/SPI, BAC/EAC/ETC/VAC, S-curves and earned schedule, integrated with your Primavera P6 schedule and cost.',
  keywords: [
    'earned value management analysis support', 'evm analysis p6', 'cpi spi eac support',
    'earned value primavera', 'evm s-curve forecasting', 'earned schedule analysis',
  ],
  h1: 'Earned Value Management (EVM) Analysis Support',
  tagline:
    'Real-time help setting up and running EVM — PV/EV/AC, CPI/SPI, BAC/EAC/ETC/VAC, S-curves and earned schedule — integrated with your Primavera P6 schedule and cost data.',
  painIntro:
    'EVM only helps if the baseline, progress and cost are set up correctly — otherwise CPI/SPI mislead. We help you build EVM that is sound and forecasts you can defend.',
  heroVariant:
    'We help you establish a performance-measurement baseline, choose earned-value techniques, calculate PV/EV/AC and the indices (CPI, SPI, TCPI), forecast EAC/ETC/VAC with defensible methods, read S-curves, and apply earned-schedule where useful — integrated with Primavera P6 and your cost tool.',
  focus: 'EVM setup and analysis — PV/EV/AC, CPI/SPI, EAC/ETC/VAC forecasting, S-curves and earned schedule',
  cases: [
    'Performance-measurement baseline (PMB) setup',
    'Earned-value techniques and progress measurement',
    'PV/EV/AC and CPI/SPI/TCPI calculation',
    'EAC/ETC/VAC forecasting methods',
    'Planned/earned/actual S-curves',
    'Earned schedule and schedule-performance analysis',
  ],
  techLinks: [POWERBI_LINK, P6_PRO_LINK],
  extra: [KNOWLEDGE_HUB_LINK],
});

export const scheduleRiskAnalysis = servicePage({
  slug: 'schedule-risk-analysis-proxy-support',
  service: 'Schedule Risk Analysis',
  title: 'Schedule Risk Analysis (Monte Carlo) Support | Proxy Tech Support',
  description:
    'Schedule risk analysis support — real-time help running Monte Carlo schedule risk from your Primavera P6 schedule: uncertainty, risk events, correlation, sensitivity and P50/P80 completion forecasts.',
  keywords: [
    'schedule risk analysis proxy support', 'monte carlo schedule risk', 'p50 p80 completion forecast',
    'qsra quantitative schedule risk', 'risk driver sensitivity', 'schedule risk help',
  ],
  h1: 'Schedule Risk Analysis (Monte Carlo) Support',
  tagline:
    'Real-time help running quantitative schedule risk analysis from your Primavera P6 schedule — duration uncertainty, discrete risk events, correlation, sensitivity and defensible P50/P80 completion forecasts.',
  painIntro:
    'A QSRA is only as good as its inputs. We help you build a risk model that reflects real uncertainty and risk events, with correlation that is not naive, so the P50/P80 forecast is defensible.',
  heroVariant:
    'We help you prepare the schedule for risk analysis, apply duration uncertainty and discrete risk events, set correlation sensibly, run the Monte Carlo simulation (in Acumen Risk, Safran Risk or Primavera Cloud risk), and interpret sensitivity/tornado results and P50/P80 completion and contingency.',
  focus: 'quantitative schedule risk analysis — uncertainty and risk events, correlation, Monte Carlo simulation, and P50/P80 completion forecasts',
  cases: [
    'Preparing the schedule for risk analysis',
    'Duration uncertainty and three-point estimates',
    'Discrete risk events and risk register integration',
    'Correlation and its effect on the result',
    'Monte Carlo simulation and sensitivity/tornado',
    'P50/P80 completion and schedule contingency',
  ],
  techLinks: [ACUMEN_LINK, P6_PRO_LINK],
  extra: [KNOWLEDGE_HUB_LINK, AI_HUB_LINK],
});

export const forensicDelay = servicePage({
  slug: 'forensic-delay-analysis-support',
  service: 'Forensic Delay Analysis',
  title: 'Forensic Delay Analysis & Extension of Time Support | Proxy Tech Support',
  description:
    'Forensic delay analysis support — real-time help with time impact analysis, windows analysis, as-planned vs as-built, concurrency and extension-of-time claims built on Primavera P6 schedules and records.',
  keywords: [
    'forensic delay analysis support', 'time impact analysis', 'windows analysis delay',
    'as planned as built', 'extension of time claim support', 'concurrent delay analysis',
  ],
  h1: 'Forensic Delay Analysis & Extension of Time Support',
  tagline:
    'Real-time help building forensic delay analyses that stand up — time impact analysis, windows analysis, as-planned vs as-built, concurrency, and extension-of-time claims on Primavera P6 schedules.',
  painIntro:
    'Delay analysis has to survive scrutiny from the other side. The method, baseline choice and records all matter. We help you build an analysis that is methodologically sound and defensible.',
  heroVariant:
    'We help you select the right method for the situation and records — time impact analysis (TIA), windows/watershed, impacted as-planned, collapsed as-built (but-for) — assess concurrency, and assemble the schedule and factual support for an extension-of-time or disruption position, recognising established delay-analysis protocols.',
  focus: 'forensic delay analysis — TIA, windows analysis, as-planned vs as-built, concurrency, and extension-of-time claim preparation',
  cases: [
    'Choosing the right delay-analysis method for the records',
    'Time impact analysis (TIA) of delay events',
    'Windows / watershed analysis',
    'As-planned vs as-built and impacted as-planned',
    'Collapsed as-built (but-for) analysis',
    'Concurrency and extension-of-time claim support',
  ],
  techLinks: [P6_PRO_LINK, KNOWLEDGE_HUB_LINK],
  extra: [PC_ENGINEER_ROLE_LINK],
});

export const progressReporting = servicePage({
  slug: 'project-controls-progress-reporting-support',
  service: 'Progress Reporting & Dashboards',
  title: 'Project Controls Progress Reporting & Dashboard Support | Proxy Tech Support',
  description:
    'Project controls progress reporting support — real-time help building monthly progress reports, look-aheads, S-curves and Power BI dashboards from Primavera P6 that reconcile and impress the client.',
  keywords: [
    'project controls progress reporting support', 'monthly progress report p6', 'power bi project dashboard',
    'look ahead report schedule', 's-curve progress report', 'project controls reporting help',
  ],
  h1: 'Project Controls Progress Reporting & Dashboard Support',
  tagline:
    'Real-time help turning your Primavera P6 schedule into clean reporting — monthly progress reports, look-aheads, S-curves, manpower histograms and Power BI dashboards that reconcile with the schedule.',
  painIntro:
    'Reporting is where planners are judged. We help you produce monthly reports, look-aheads and dashboards that are accurate, reconcile to the schedule, and tell the client the truth clearly.',
  heroVariant:
    'We help you build the monthly progress report (narrative, critical path, variance, S-curves, manpower), weekly/two-weekly look-aheads, and Power BI dashboards that connect directly to Primavera P6 data — so everything reconciles and the story is clear to management and clients.',
  focus: 'progress reporting and dashboards — monthly reports, look-aheads, S-curves, manpower histograms and Power BI dashboards from P6',
  cases: [
    'Monthly progress report structure and narrative',
    'Critical-path and variance reporting',
    'Planned/earned/actual S-curves and manpower histograms',
    'Weekly and two-weekly look-ahead schedules',
    'Power BI dashboards connected to P6 data',
    'Reconciling every number back to the schedule',
  ],
  techLinks: [POWERBI_LINK, P6_PRO_LINK],
  extra: [AI_HUB_LINK],
});

export const onboardingSetup = servicePage({
  slug: 'primavera-p6-project-onboarding-support',
  service: 'Project Onboarding & P6 Setup',
  title: 'Primavera P6 Project Onboarding & Setup Support | Proxy Tech Support',
  description:
    'Primavera P6 project onboarding support — real-time help getting productive fast on a new project: understanding the inherited schedule and enterprise setup, EPS/WBS/coding, and delivering your first updates confidently.',
  keywords: [
    'primavera p6 project onboarding support', 'new project p6 setup', 'inherited schedule help',
    'eps wbs coding setup', 'p6 enterprise configuration help', 'project onboarding scheduler',
  ],
  h1: 'Primavera P6 Project Onboarding & Setup Support',
  tagline:
    'Real-time help getting productive fast on a new project — understanding an inherited Primavera P6 schedule and enterprise setup, or standing one up from scratch, and delivering your first updates with confidence.',
  painIntro:
    'Starting on a new project with an unfamiliar schedule and enterprise setup is stressful, and early mistakes get noticed. We help you get oriented fast and deliver cleanly from day one.',
  heroVariant:
    'We help you read the inherited schedule, understand the EPS/OBS/WBS and coding, map the reporting setup and operational boundaries, and deliver your first update or baseline confidently — or, on a greenfield, stand up the P6 structure and standards properly from the start.',
  focus: 'new-project onboarding, understanding inherited Primavera P6 schedules and enterprise setup, and delivering the first updates confidently',
  cases: [
    'Reading and understanding an inherited P6 schedule',
    'Mapping the EPS/OBS/WBS and coding structure',
    'Understanding the reporting setup and cadence',
    'Standing up a new P6 structure and standards',
    'Delivering your first clean update or baseline',
    'Avoiding the mistakes that get flagged in reviews',
  ],
  techLinks: [P6_PRO_LINK, OPC_LINK],
  problemLink: EXISTING.struggling,
});

export const negativeFloatTroubleshooting = servicePage({
  slug: 'primavera-p6-negative-float-troubleshooting-support',
  service: 'Negative Float Troubleshooting',
  title: 'Primavera P6 Negative Float Troubleshooting Support | Proxy Tech Support',
  description:
    'Primavera P6 negative float troubleshooting support — real-time help finding and fixing the constraints, logic and date problems causing negative float and a broken critical path on your schedule.',
  keywords: [
    'primavera p6 negative float troubleshooting', 'negative float fix p6', 'broken critical path',
    'constraint forcing dates', 'total float negative', 'negative float help',
  ],
  h1: 'Primavera P6 Negative Float Troubleshooting Support',
  tagline:
    'Real-time help diagnosing and fixing negative float in Primavera P6 — the constraints, open ends, broken logic and imposed dates that distort the critical path and panic the project team.',
  painIntro:
    'Negative float shows up, the critical path looks wrong, and everyone wants an answer. We help you trace it to its real cause — usually a constraint or logic problem — and fix it properly.',
  heroVariant:
    'We work with you to find the source of negative float — hard constraints, imposed finish dates, missing or circular logic, calendar mismatches, or genuine lateness — and resolve it correctly so the critical path is meaningful again, in Primavera P6. We fix the cause, not just the symptom.',
  focus: 'diagnosing and fixing negative float — constraints, imposed dates, logic and calendar problems that distort the critical path',
  cases: [
    'Tracing negative float to its real driver',
    'Hard constraints and imposed finish dates',
    'Missing, open-ended or circular logic',
    'Calendar and data-date mismatches',
    'Distinguishing a data problem from genuine lateness',
    'Restoring a meaningful critical path',
  ],
  techLinks: [P6_PRO_LINK, ACUMEN_LINK],
  problemLink: EXISTING.production,
});

export const primaveraProxyJobSupportPages: LandingPageConfig[] = [
  scheduleRecovery,
  baselineDevelopment,
  scheduleUpdate,
  resourceCostLoading,
  dcmaReview,
  evmAnalysis,
  scheduleRiskAnalysis,
  forensicDelay,
  progressReporting,
  onboardingSetup,
  negativeFloatTroubleshooting,
];

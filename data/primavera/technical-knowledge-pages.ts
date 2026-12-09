import type { LandingPageConfig, LandingRelatedLink } from '../landing-pages';
import {
  p6Page,
  relatedLinks,
  interviewHighlights,
  p6KnowledgeFaqs,
  EXISTING,
  PC_MASTER_HUB_LINK,
  KNOWLEDGE_HUB_LINK,
  INTERVIEW_HUB_LINK,
  P6_JOB_HUB_LINK,
  TRAINING_HUB_LINK,
  AI_HUB_LINK,
  P6_PRO_LINK,
  ACUMEN_LINK,
  POWERBI_LINK,
  SYNCHRO_LINK,
  USA_LINK,
  UK_LINK,
} from './shared';

/**
 * Technical knowledge cluster — genuinely educational concept/worked-explanation pages. Framed
 * as guides (how a method works, with the calculation/workflow) and deliberately distinct from
 * the service-framed proxy-job-support pages and the role/software pages to avoid cannibalization.
 * Each still connects to the knowledge hub, interview hub and (optionally) the matching service.
 */

function knowledgePage(cfg: {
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
    heroEyebrow: 'Technical Knowledge',
    painIntro: cfg.painIntro,
    heroVariant: cfg.heroVariant,
    highlights: interviewHighlights,
    faqs: p6KnowledgeFaqs(cfg.topic, cfg.summary),
    useCasesSection: { title: `${cfg.topic}: What This Guide Covers`, cases: cfg.sections },
    proxySection: {
      title: `Apply ${cfg.topic} on Your Project or in an Interview`,
      intro: `This guide stands on its own, but if you would rather have a senior planner apply ${cfg.topic.toLowerCase()} with you on your live schedule — or coach you through it for an interview — that support is available same-day and confidentially.`,
      points: [
        `Real-time help applying ${cfg.topic.toLowerCase()} on your actual Primavera P6 schedule`,
        `Interview coaching and practical exercises on ${cfg.topic.toLowerCase()}`,
        'Worked examples using your own project where possible',
        'Authorized, confidential assistance on your own work',
      ],
    },
    relatedLinks: relatedLinks({
      geoLinks: [USA_LINK, UK_LINK],
      techLinks: cfg.techLinks ?? [P6_PRO_LINK, ACUMEN_LINK],
      problemLink: KNOWLEDGE_HUB_LINK,
      proxyLink: INTERVIEW_HUB_LINK,
      additionalLinks: [PC_MASTER_HUB_LINK, P6_JOB_HUB_LINK, TRAINING_HUB_LINK, ...(cfg.extra ?? [])],
    }),
  });
}

export const cpmGuide = knowledgePage({
  slug: 'critical-path-method-primavera-p6-guide',
  topic: 'The Critical Path Method',
  summary: 'The Critical Path Method (CPM) is the forward-and-backward-pass calculation that determines the longest path of dependent activities and the minimum project duration.',
  title: 'Critical Path Method (CPM) in Primavera P6 — Guide | Proxy Tech Support',
  description:
    'A worked guide to the Critical Path Method in Primavera P6 — forward and backward pass, early/late dates, total and free float, and how P6 calculates the critical path, with a worked example.',
  keywords: [
    'critical path method primavera p6', 'cpm forward backward pass', 'how p6 calculates critical path',
    'early late dates float', 'critical path explained', 'cpm guide scheduling',
  ],
  h1: 'Critical Path Method (CPM) in Primavera P6 — A Worked Guide',
  tagline:
    'How the Critical Path Method actually works in Primavera P6 — the forward and backward pass, early and late dates, total and free float, and what makes an activity critical — explained with a worked example.',
  painIntro:
    'Everyone references the critical path; fewer can calculate it by hand or explain why P6 flags an activity as critical. This guide sets out the mechanics so you can.',
  heroVariant:
    'We walk through a small network step by step — the forward pass computing early start/finish, the backward pass computing late start/finish, total float as the difference, free float, and how P6 determines the critical path (longest path vs total-float = 0). It is written so you can reproduce it by hand in an interview and reason about it on a real schedule.',
  sections: [
    'The forward pass: early start and early finish',
    'The backward pass: late start and late finish',
    'Total float, free float and what they mean',
    'Critical path: total-float method vs longest path',
    'How Primavera P6 calculates and displays it',
    'A small worked network from start to finish',
  ],
  techLinks: [P6_PRO_LINK, ACUMEN_LINK],
  extra: [EXISTING.p6InterviewArticle],
});

export const floatGuide = knowledgePage({
  slug: 'total-float-free-float-explained-guide',
  topic: 'Total Float and Free Float',
  summary: 'Total float is how long an activity can slip without delaying project completion; free float is how long it can slip without delaying its successor.',
  title: 'Total Float vs Free Float Explained — Primavera P6 Guide | Proxy Tech Support',
  description:
    'A clear guide to total float and free float in Primavera P6 — how each is calculated, how they differ, how constraints and calendars affect them, and how to use them when managing a schedule.',
  keywords: [
    'total float free float explained', 'total float vs free float', 'float calculation p6',
    'what is total float', 'free float primavera', 'float scheduling guide',
  ],
  h1: 'Total Float vs Free Float — Explained',
  tagline:
    'What total float and free float really mean in Primavera P6, how each is calculated, how constraints and calendars distort them, and how to use float to manage a schedule — with worked examples.',
  painIntro:
    'Total float and free float get used interchangeably and wrongly all the time. This guide makes the distinction concrete so you can read float correctly.',
  heroVariant:
    'We define total float (slip available before the project end moves) and free float (slip available before the next activity moves), show how both fall out of the CPM passes, explain how constraints, calendars and multiple calendars distort float, and how to use float sensibly in planning and reporting.',
  sections: [
    'Total float: the definition and the calculation',
    'Free float: the definition and the calculation',
    'Why the two differ and when it matters',
    'How constraints and imposed dates distort float',
    'Multiple-calendar float effects',
    'Using float to manage and report a schedule',
  ],
  techLinks: [P6_PRO_LINK, ACUMEN_LINK],
});

export const negativeFloatGuide = knowledgePage({
  slug: 'understanding-negative-float-schedule-guide',
  topic: 'Negative Float',
  summary: 'Negative float means the schedule calculates that an activity must start or finish before it realistically can — usually because a constraint or imposed date conflicts with the logic.',
  title: 'Understanding Negative Float — Causes & Fixes Guide | Proxy Tech Support',
  description:
    'A guide to negative float in Primavera P6 — what it actually means, the usual causes (hard constraints, imposed dates, logic gaps), and how to interpret and resolve it on a real schedule.',
  keywords: [
    'understanding negative float', 'what causes negative float', 'negative float meaning',
    'negative float constraints', 'fix negative float schedule', 'negative total float',
  ],
  h1: 'Understanding Negative Float — What It Means and Why It Happens',
  tagline:
    'What negative float actually tells you in Primavera P6, the usual culprits — hard constraints, imposed finish dates and logic gaps — and how to interpret it before you try to fix it.',
  painIntro:
    'Negative float panics project teams, but it is usually a message about a constraint, not a catastrophe. This guide explains what it means so you can respond correctly.',
  heroVariant:
    'We explain how negative float arises (a constraint or imposed date demanding completion earlier than the logic allows), why it propagates along a path, how to read the magnitude, and how to distinguish a data-driven artefact from genuine lateness — the understanding you need before touching the schedule.',
  sections: [
    'What negative float is, precisely',
    'How constraints and imposed dates create it',
    'Why it propagates along a logic path',
    'Reading the magnitude of negative float',
    'Data artefact vs genuine lateness',
    'What to check before changing anything',
  ],
  techLinks: [P6_PRO_LINK, ACUMEN_LINK],
  extra: [EXISTING.production],
});

export const relationshipsGuide = knowledgePage({
  slug: 'schedule-logic-relationships-fs-ss-ff-sf-guide',
  topic: 'Activity Relationships (FS, SS, FF, SF)',
  summary: 'Activity relationships define how activities depend on each other — finish-to-start, start-to-start, finish-to-finish and start-to-finish — optionally with leads and lags.',
  title: 'Activity Relationships FS, SS, FF, SF & Lags — Guide | Proxy Tech Support',
  description:
    'A guide to schedule logic in Primavera P6 — the four relationship types (FS, SS, FF, SF), leads and lags, when to use each, and the common mistakes that wreck a critical path.',
  keywords: [
    'activity relationships fs ss ff sf', 'schedule logic relationships', 'leads and lags scheduling',
    'finish to start relationship', 'start to start lag', 'relationship types p6',
  ],
  h1: 'Schedule Logic: FS, SS, FF, SF Relationships and Lags',
  tagline:
    'The four activity-relationship types in Primavera P6 — finish-to-start, start-to-start, finish-to-finish, start-to-finish — plus leads and lags, when each is appropriate, and the mistakes that distort the critical path.',
  painIntro:
    'Overusing SS/FF, hiding time in lags, and start-to-finish misuse quietly corrupt schedules. This guide explains each relationship so your logic is clean.',
  heroVariant:
    'We define each relationship type with a practical example, explain leads and lags and why large lags are a schedule smell, show when SS/FF overlap is legitimate, and cover why DCMA and good practice limit certain relationship types and lags — so your logic is both buildable and review-proof.',
  sections: [
    'Finish-to-start (FS): the default and why',
    'Start-to-start (SS) and finish-to-finish (FF) overlaps',
    'Start-to-finish (SF): rare and often misused',
    'Leads and lags — and why large lags are a smell',
    'How relationship choices shape the critical path',
    'DCMA and good-practice limits on types and lags',
  ],
  techLinks: [P6_PRO_LINK, ACUMEN_LINK],
});

export const wbsGuide = knowledgePage({
  slug: 'wbs-development-primavera-p6-guide',
  topic: 'Work Breakdown Structure (WBS)',
  summary: 'A Work Breakdown Structure is the hierarchical decomposition of project scope that organises the schedule, from the project down to work packages and activities.',
  title: 'WBS Development in Primavera P6 — Guide | Proxy Tech Support',
  description:
    'A guide to building a Work Breakdown Structure in Primavera P6 — decomposition principles, WBS vs activity codes vs EPS, and how a good WBS makes scheduling, reporting and cost control work.',
  keywords: [
    'wbs development primavera p6', 'work breakdown structure guide', 'wbs vs activity codes',
    'build wbs p6', 'wbs decomposition', 'wbs scheduling guide',
  ],
  h1: 'WBS Development in Primavera P6',
  tagline:
    'How to build a Work Breakdown Structure that actually works in Primavera P6 — decomposition principles, WBS vs activity codes vs EPS, and how a good WBS drives clean scheduling, reporting and cost control.',
  painIntro:
    'A poor WBS makes everything downstream harder — reporting, cost, progress. This guide shows how to structure one that holds up.',
  heroVariant:
    'We cover decomposition principles (deliverable vs phase vs discipline), how deep to go, the difference between WBS, EPS and activity codes and when to use each, and how the WBS underpins cost breakdown, reporting rollups and progress — so your structure supports the project rather than fighting it.',
  sections: [
    'Decomposition principles and the 100% rule',
    'Deliverable vs phase vs discipline structures',
    'WBS vs EPS vs activity codes — when to use each',
    'How deep should a WBS go?',
    'WBS, cost breakdown and reporting rollups',
    'Common WBS mistakes to avoid',
  ],
  techLinks: [P6_PRO_LINK, POWERBI_LINK],
});

export const enterpriseStructureGuide = knowledgePage({
  slug: 'eps-obs-wbs-cbs-enterprise-structure-guide',
  topic: 'EPS, OBS, WBS and CBS',
  summary: 'EPS, OBS, WBS and CBS are the enterprise structures in Primavera that organise projects, responsibility, scope and cost across a portfolio.',
  title: 'EPS, OBS, WBS & CBS in Primavera — Enterprise Structure Guide | Proxy Tech Support',
  description:
    'A guide to Primavera enterprise structures — EPS (projects), OBS (responsibility), WBS (scope) and CBS (cost) — how they relate, and how they drive security, reporting and governance in P6 EPPM.',
  keywords: [
    'eps obs wbs cbs primavera', 'enterprise project structure p6', 'obs responsibility primavera',
    'cbs cost breakdown structure', 'p6 eppm enterprise data', 'primavera enterprise structure guide',
  ],
  h1: 'EPS, OBS, WBS and CBS — Primavera Enterprise Structures',
  tagline:
    'The four enterprise structures that organise Primavera P6 EPPM — EPS (where projects live), OBS (who is responsible), WBS (scope) and CBS (cost) — how they relate and how they drive security, reporting and governance.',
  painIntro:
    'Enterprise structures confuse people moving from standalone P6 to EPPM. This guide makes the relationships clear.',
  heroVariant:
    'We explain each structure — the Enterprise Project Structure that organises projects, the Organizational Breakdown Structure that assigns responsibility and drives security, the Work Breakdown Structure for scope, and the Cost Breakdown Structure for cost — and how they combine to enable portfolio reporting, security and governance in P6 EPPM.',
  sections: [
    'EPS: organising projects across the enterprise',
    'OBS: responsibility and how it drives security',
    'WBS: scope within each project',
    'CBS: cost structure and rollups',
    'How the structures relate and interact',
    'Governance, security and reporting implications',
  ],
  techLinks: [P6_PRO_LINK, POWERBI_LINK],
});

export const baselineVarianceGuide = knowledgePage({
  slug: 'baseline-variance-analysis-guide',
  topic: 'Baselines and Variance Analysis',
  summary: 'A baseline is the approved snapshot of the schedule against which progress and variance are measured over the life of the project.',
  title: 'Baselines & Variance Analysis in Primavera P6 — Guide | Proxy Tech Support',
  description:
    'A guide to baselines and variance analysis in Primavera P6 — setting and maintaining baselines, comparing current vs baseline, and interpreting start/finish and duration variance.',
  keywords: [
    'baseline variance analysis', 'primavera p6 baseline', 'schedule variance analysis',
    'baseline vs current schedule', 'multiple baselines p6', 'variance reporting guide',
  ],
  h1: 'Baselines and Variance Analysis in Primavera P6',
  tagline:
    'How baselines and variance analysis work in Primavera P6 — setting and maintaining baselines, comparing current against baseline, and interpreting the variance that tells the project’s real story.',
  painIntro:
    'Without a clean baseline, variance is meaningless. This guide shows how to baseline properly and read variance correctly.',
  heroVariant:
    'We cover what a baseline is and when to set and re-baseline, maintaining multiple baselines (bid, approved, current), comparing current vs baseline dates and durations, and interpreting start/finish and duration variance to explain where and why the project has moved.',
  sections: [
    'What a baseline is and when to set one',
    'Multiple baselines and when to re-baseline',
    'Comparing current vs baseline in P6',
    'Start, finish and duration variance',
    'Interpreting variance into a project story',
    'Baselines as the foundation for EVM',
  ],
  techLinks: [P6_PRO_LINK, POWERBI_LINK],
});

export const evmGuide = knowledgePage({
  slug: 'earned-value-management-evm-guide',
  topic: 'Earned Value Management',
  summary: 'Earned Value Management integrates scope, schedule and cost to measure performance using PV, EV and AC and to forecast outcomes with CPI, SPI and EAC.',
  title: 'Earned Value Management (EVM) Explained — Guide | Proxy Tech Support',
  description:
    'A worked guide to Earned Value Management — PV, EV, AC, the CPI/SPI indices, BAC/EAC/ETC/VAC forecasting and S-curves — explained with a numerical example for planners and controls engineers.',
  keywords: [
    'earned value management guide', 'evm explained pv ev ac', 'cpi spi eac formulas',
    'earned value worked example', 'bac eac etc vac', 'evm s-curve guide',
  ],
  h1: 'Earned Value Management (EVM) Explained — With a Worked Example',
  tagline:
    'Earned Value Management from first principles — PV, EV and AC, the CPI and SPI indices, BAC/EAC/ETC/VAC forecasting, and S-curves — explained with a numerical worked example.',
  painIntro:
    'EVM is simple arithmetic wrapped in jargon. This guide strips it back with a worked example so the indices and forecasts make sense.',
  heroVariant:
    'We define planned value, earned value and actual cost, derive the schedule and cost variances and the CPI/SPI indices, show the BAC/EAC/ETC/VAC forecasting formulas with a worked example, and explain S-curves and earned schedule — the version interviewers and clients expect you to actually understand.',
  sections: [
    'PV, EV and AC defined with a worked example',
    'Schedule variance (SV) and cost variance (CV)',
    'CPI and SPI — what the indices really mean',
    'BAC, EAC, ETC and VAC forecasting',
    'S-curves: planned, earned and actual',
    'Earned schedule — a better schedule-performance measure',
  ],
  techLinks: [POWERBI_LINK, P6_PRO_LINK],
  extra: [EXISTING.p6InterviewArticle],
});

export const dcmaGuide = knowledgePage({
  slug: 'dcma-14-point-assessment-guide',
  topic: 'The DCMA 14-Point Assessment',
  summary: 'The DCMA 14-point assessment is a set of schedule-quality checks — logic, lags, float, constraints, critical path and more — used to judge whether a schedule is sound and reliable.',
  title: 'DCMA 14-Point Schedule Assessment Explained — Guide | Proxy Tech Support',
  description:
    'A guide to the DCMA 14-point schedule assessment — each of the 14 checks explained, typical thresholds, what they catch, and why they do not replace planner judgement.',
  keywords: [
    'dcma 14 point assessment guide', 'dcma 14 point checks explained', 'schedule quality metrics',
    'cpli bei dcma', 'dcma thresholds', 'schedule health check guide',
  ],
  h1: 'The DCMA 14-Point Schedule Assessment — Explained',
  tagline:
    'Each of the DCMA 14-point schedule-quality checks explained — logic, leads/lags, relationship types, hard constraints, high float, negative float, high duration, invalid dates, resources, missed tasks, critical path test, CPLI and BEI — with typical thresholds and what they really catch.',
  painIntro:
    'The DCMA checks are powerful but easy to game. This guide explains what each one is actually testing so you improve the schedule, not just the ratios.',
  heroVariant:
    'We go through all 14 checks — logic, leads, lags, relationship types, hard constraints, high float, negative float, high duration, invalid dates, resources, missed tasks, the critical path test, CPLI and BEI — with typical thresholds, what each catches, and why passing every metric does not guarantee a good schedule. We note the need to verify current applicability of the methodology.',
  sections: [
    'Logic, leads and lags (checks 1–3)',
    'Relationship types and hard constraints (checks 4–5)',
    'High float, negative float and high duration (checks 6–8)',
    'Invalid dates, resources and missed tasks (checks 9–11)',
    'Critical path test, CPLI and BEI (checks 12–14)',
    'Why the metrics do not replace judgement',
  ],
  techLinks: [ACUMEN_LINK, P6_PRO_LINK],
});

export const monteCarloGuide = knowledgePage({
  slug: 'monte-carlo-schedule-risk-analysis-guide',
  topic: 'Monte Carlo Schedule Risk Analysis',
  summary: 'Monte Carlo schedule risk analysis runs thousands of simulated schedules using duration uncertainty and risk events to produce a probabilistic range of completion dates.',
  title: 'Monte Carlo Schedule Risk Analysis Explained — Guide | Proxy Tech Support',
  description:
    'A guide to Monte Carlo schedule risk analysis — three-point estimates, risk events, correlation, how the simulation works, and how to read P50/P80 completion and tornado sensitivity.',
  keywords: [
    'monte carlo schedule risk analysis guide', 'qsra explained', 'p50 p80 completion',
    'three point estimate schedule', 'risk driver sensitivity tornado', 'schedule risk simulation',
  ],
  h1: 'Monte Carlo Schedule Risk Analysis — Explained',
  tagline:
    'How Monte Carlo schedule risk analysis works — three-point duration estimates, discrete risk events, correlation, the simulation itself, and how to read P50/P80 completion and tornado sensitivity.',
  painIntro:
    'A QSRA result is only as credible as its inputs. This guide explains the method so you can build and interpret one properly.',
  heroVariant:
    'We explain three-point estimates and distributions, discrete risk events from the risk register, why correlation matters and how ignoring it understates risk, how the simulation samples thousands of runs, and how to read the S-curve, P50/P80 dates and tornado sensitivity — the understanding behind tools like Acumen Risk and Safran Risk.',
  sections: [
    'Three-point estimates and distributions',
    'Discrete risk events and the risk register',
    'Why correlation matters (and what happens without it)',
    'How the simulation samples and aggregates',
    'Reading the S-curve and P50/P80 completion',
    'Tornado / sensitivity and risk drivers',
  ],
  techLinks: [ACUMEN_LINK, P6_PRO_LINK],
  extra: [AI_HUB_LINK],
});

export const delayMethodsGuide = knowledgePage({
  slug: 'delay-analysis-methods-guide',
  topic: 'Delay Analysis Methods',
  summary: 'Delay analysis methods — such as time impact analysis, windows analysis, as-planned vs as-built and collapsed as-built — quantify the effect of events on a project’s completion.',
  title: 'Delay Analysis Methods Explained — Guide | Proxy Tech Support',
  description:
    'A guide to delay analysis methods — time impact analysis, windows/watershed, as-planned vs as-built, impacted as-planned and collapsed as-built — how each works and when to use which.',
  keywords: [
    'delay analysis methods guide', 'time impact analysis explained', 'windows analysis delay',
    'as planned vs as built', 'collapsed as built but for', 'extension of time methods',
  ],
  h1: 'Delay Analysis Methods — Explained',
  tagline:
    'The main forensic delay-analysis methods — time impact analysis, windows/watershed, as-planned vs as-built, impacted as-planned and collapsed as-built — how each works, what records it needs, and when to use which.',
  painIntro:
    'Choosing the wrong delay method for the available records undermines a claim. This guide explains the trade-offs.',
  heroVariant:
    'We explain prospective vs retrospective methods, what records each requires, their strengths and weaknesses, and how concurrency and the choice of baseline affect the result — mapped to recognised delay-analysis protocols so you can reason about method selection.',
  sections: [
    'Prospective vs retrospective analysis',
    'Time impact analysis (TIA)',
    'Windows / watershed analysis',
    'As-planned vs as-built and impacted as-planned',
    'Collapsed as-built (but-for) analysis',
    'Concurrency, baseline choice and method selection',
  ],
  techLinks: [P6_PRO_LINK, ACUMEN_LINK],
});

export const bim4dGuide = knowledgePage({
  slug: '4d-bim-scheduling-guide',
  topic: '4D BIM Scheduling',
  summary: '4D BIM scheduling links a construction schedule to a 3D model so time-based sequences can be simulated, reviewed and coordinated visually.',
  title: '4D BIM Scheduling Explained — Guide | Proxy Tech Support',
  description:
    'A guide to 4D BIM scheduling — linking Primavera P6 activities to a 3D/BIM model, building construction simulations, and using 4D for sequencing, coordination and stakeholder communication.',
  keywords: [
    '4d bim scheduling guide', '4d bim explained', 'link p6 to bim model',
    'construction simulation 4d', 'synchro navisworks 4d', '4d planning guide',
  ],
  h1: '4D BIM Scheduling — Explained',
  tagline:
    'What 4D BIM scheduling is and how it works — linking Primavera P6 activities to a 3D/BIM model to simulate and coordinate the construction sequence visually, using tools like SYNCHRO and Navisworks.',
  painIntro:
    '4D turns an abstract schedule into a visual sequence everyone understands — but only if the task-to-model links are built well. This guide explains the method.',
  heroVariant:
    'We explain the 4D workflow — importing the schedule, linking activities to model elements or selection sets, building the simulation, and keeping it in sync as the schedule updates — and where 4D genuinely helps (sequencing reviews, clash-in-time, stakeholder communication) versus where it is over-sold.',
  sections: [
    'What 4D BIM is (3D + time)',
    'Linking P6 activities to model elements',
    'Building and playing the construction simulation',
    'Keeping 4D in sync with schedule updates',
    'Where 4D genuinely adds value',
    'Tools: SYNCHRO, Navisworks and others',
  ],
  techLinks: [SYNCHRO_LINK, P6_PRO_LINK],
});

export const lineOfBalanceGuide = knowledgePage({
  slug: 'line-of-balance-location-based-scheduling-guide',
  topic: 'Line-of-Balance and Location-Based Scheduling',
  summary: 'Line-of-balance and location-based scheduling plan repetitive or linear work by location and crew flow rather than purely by activity logic.',
  title: 'Line-of-Balance & Location-Based Scheduling — Guide | Proxy Tech Support',
  description:
    'A guide to line-of-balance and location-based scheduling — time-location diagrams, crew flow, takt planning, and when they beat traditional CPM for repetitive and linear projects.',
  keywords: [
    'line of balance scheduling guide', 'location based scheduling', 'time location diagram',
    'takt planning construction', 'linear scheduling method', 'repetitive work scheduling',
  ],
  h1: 'Line-of-Balance and Location-Based Scheduling — Explained',
  tagline:
    'How line-of-balance, location-based scheduling and takt planning work — planning repetitive and linear work by location and crew flow — and when they communicate better than a traditional CPM bar chart.',
  painIntro:
    'For towers, roads and repetitive work, a CPM bar chart hides the crew-flow problems a time-location view makes obvious. This guide explains the alternative.',
  heroVariant:
    'We explain time-location/line-of-balance diagrams, crew flow and production rates, takt planning and the Last Planner mindset, and how location-based methods complement (not replace) CPM — with where each shines: highways and rail, high-rise floor cycles, and repetitive fit-out.',
  sections: [
    'Time-location and line-of-balance diagrams',
    'Crew flow, production rates and buffers',
    'Takt planning and lean construction',
    'Location-based vs activity-based CPM',
    'Best-fit project types (linear, repetitive)',
    'Combining location-based methods with P6',
  ],
  techLinks: [SYNCHRO_LINK, P6_PRO_LINK],
});

export const awpGuide = knowledgePage({
  slug: 'advanced-work-packaging-guide',
  topic: 'Advanced Work Packaging',
  summary: 'Advanced Work Packaging (AWP) is a disciplined, construction-driven approach that aligns engineering, procurement and construction around work packages and a path of construction.',
  title: 'Advanced Work Packaging (AWP) Explained — Guide | Proxy Tech Support',
  description:
    'A guide to Advanced Work Packaging — CWPs, EWPs and IWPs, the path of construction, workface planning, and how AWP connects to the Primavera P6 schedule on major capital projects.',
  keywords: [
    'advanced work packaging guide', 'awp cwp ewp iwp', 'workface planning',
    'path of construction', 'awp primavera p6', 'work packaging construction',
  ],
  h1: 'Advanced Work Packaging (AWP) — Explained',
  tagline:
    'What Advanced Work Packaging is and how it works — construction work packages (CWPs), engineering work packages (EWPs) and installation work packages (IWPs), the path of construction, and workface planning — and how it ties to the P6 schedule.',
  painIntro:
    'AWP is increasingly mandated on major capital projects, but it is widely misunderstood. This guide explains the model and its link to scheduling.',
  heroVariant:
    'We explain the AWP hierarchy (CWP → EWP → IWP), the construction-driven path of construction, how engineering and procurement are pulled to suit construction, workface planning and constraint removal, and how all of it maps onto and informs the Primavera P6 schedule.',
  sections: [
    'The AWP concept and why it exists',
    'CWPs, EWPs and IWPs',
    'The path of construction',
    'Workface planning and constraint removal',
    'How AWP aligns engineering and procurement',
    'Linking AWP to the Primavera P6 schedule',
  ],
  techLinks: [P6_PRO_LINK, SYNCHRO_LINK],
});

export const rollingWaveGuide = knowledgePage({
  slug: 'rolling-wave-planning-look-ahead-guide',
  topic: 'Rolling-Wave Planning and Look-Aheads',
  summary: 'Rolling-wave planning details near-term work fully while keeping later work at a higher level, refined progressively as the project advances.',
  title: 'Rolling-Wave Planning & Look-Ahead Schedules — Guide | Proxy Tech Support',
  description:
    'A guide to rolling-wave planning and look-ahead schedules — how to plan near-term work in detail while keeping later phases high-level, and how weekly/monthly look-aheads drive the field.',
  keywords: [
    'rolling wave planning guide', 'look ahead schedule', 'progressive elaboration schedule',
    'three week look ahead', 'short interval planning', 'look ahead primavera p6',
  ],
  h1: 'Rolling-Wave Planning and Look-Ahead Schedules — Explained',
  tagline:
    'How rolling-wave planning and look-ahead schedules work — detailing near-term work fully while keeping later phases high-level, and using weekly and two-weekly look-aheads to drive the field.',
  painIntro:
    'Trying to detail an entire multi-year project up front is wasted effort. Rolling-wave planning is how experienced planners actually work. This guide explains it.',
  heroVariant:
    'We explain progressive elaboration, how to decide the detail horizon, how look-ahead schedules (three- and six-week) are derived from the master schedule and drive short-interval planning on site, and how constraint tracking and commitment-based planning connect to the Last Planner System.',
  sections: [
    'Progressive elaboration and the detail horizon',
    'Rolling-wave vs fully detailed up front',
    'Deriving look-aheads from the master schedule',
    'Three- and six-week look-aheads in practice',
    'Constraint tracking and short-interval planning',
    'Connecting look-aheads to the Last Planner System',
  ],
  techLinks: [P6_PRO_LINK, POWERBI_LINK],
});

export const p6PowerBiGuide = knowledgePage({
  slug: 'primavera-p6-power-bi-integration-guide',
  topic: 'Primavera P6 to Power BI Integration',
  summary: 'Integrating Primavera P6 with Power BI means extracting schedule data, modelling it cleanly and building dashboards that reconcile with the source schedule.',
  title: 'Primavera P6 to Power BI Integration — Guide | Proxy Tech Support',
  description:
    'A guide to integrating Primavera P6 with Power BI — extracting data via XER/XML, database or API, modelling it in Power Query, writing DAX for schedule/EVM metrics, and building reconciling dashboards.',
  keywords: [
    'primavera p6 power bi integration guide', 'p6 power bi dashboard', 'xer to power bi',
    'power query p6 data', 'dax schedule metrics', 'project controls dashboard integration',
  ],
  h1: 'Primavera P6 to Power BI Integration — Explained',
  tagline:
    'How to connect Primavera P6 to Power BI properly — extracting data via XER/XML, database or API, shaping it in Power Query, writing DAX for schedule and EVM metrics, and building dashboards that reconcile with the schedule.',
  painIntro:
    'A dashboard that does not reconcile with the schedule destroys trust. This guide explains how to build the data model so it does.',
  heroVariant:
    'We explain the integration options (XER/XML export, direct database, or API), how to shape P6 data cleanly in Power Query, the DAX needed for progress, critical path and EVM measures, and the discipline of reconciling every dashboard figure back to the source schedule.',
  sections: [
    'Extraction options: XER/XML, database, API',
    'Shaping P6 data cleanly in Power Query',
    'A sound data model for schedule reporting',
    'DAX for progress, critical path and EVM',
    'Dashboard design for project controls',
    'Reconciling dashboards to the source schedule',
  ],
  techLinks: [POWERBI_LINK, P6_PRO_LINK],
  extra: [AI_HUB_LINK],
});

export const primaveraKnowledgePages: LandingPageConfig[] = [
  cpmGuide,
  floatGuide,
  negativeFloatGuide,
  relationshipsGuide,
  wbsGuide,
  enterpriseStructureGuide,
  baselineVarianceGuide,
  evmGuide,
  dcmaGuide,
  monteCarloGuide,
  delayMethodsGuide,
  bim4dGuide,
  lineOfBalanceGuide,
  awpGuide,
  rollingWaveGuide,
  p6PowerBiGuide,
];

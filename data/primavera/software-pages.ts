import type { LandingPageConfig, LandingRelatedLink } from '../landing-pages';
import {
  p6Page,
  relatedLinks,
  techHighlights,
  p6TechFaqs,
  EXISTING,
  PC_MASTER_HUB_LINK,
  P6_HUB_LINK,
  SOFTWARE_HUB_LINK,
  KNOWLEDGE_HUB_LINK,
  INTERVIEW_HUB_LINK,
  AI_HUB_LINK,
  PROFILE_HUB_LINK,
  P6_PRO_LINK,
  P6_EPPM_LINK,
  OPC_LINK,
  UNIFIER_LINK,
  MSPROJECT_LINK,
  ASTA_LINK,
  ACUMEN_LINK,
  SYNCHRO_LINK,
  POWERBI_LINK,
  USA_LINK,
  UK_LINK,
} from './shared';

/**
 * Software & tool cluster for the Primavera P6 / Project Controls vertical. Covers the Oracle
 * Primavera ecosystem, Microsoft, Deltek, construction technology, enterprise controls and
 * automation/analytics tools. Product facts are stated conservatively and current as of
 * December 2026 — Primavera P6 Professional 26 / P6 EPPM 26 / Oracle Primavera Cloud — and we
 * never assert an unverified sub-release or capability.
 */

const SOFTWARE_SIBLINGS: LandingRelatedLink[] = [P6_PRO_LINK, P6_EPPM_LINK, OPC_LINK, MSPROJECT_LINK, ASTA_LINK, ACUMEN_LINK];

function softwarePage(cfg: {
  slug: string;
  tech: string;
  title: string;
  description: string;
  keywords: string[];
  h1: string;
  tagline: string;
  painIntro: string;
  heroVariant: string;
  usage: string;
  cases: string[];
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
    heroEyebrow: `${cfg.tech} Support`,
    painIntro: cfg.painIntro,
    heroVariant: cfg.heroVariant,
    highlights: techHighlights,
    faqs: p6TechFaqs(cfg.tech, cfg.usage),
    useCasesSection: { title: `Where We Help With ${cfg.tech}`, cases: cfg.cases },
    proxySection: {
      title: `${cfg.tech} Interview & Profile Support`,
      intro: `Beyond live project help, we provide ${cfg.tech} proxy interview assistance and profile engineering so you can clear the technical round and position your ${cfg.tech} experience for the roles you want.`,
      points: [
        `Live, discreet guidance during ${cfg.tech} technical interviews and practical exercises`,
        `Mock interviews and scenario practice tuned to ${cfg.tech}`,
        `Profile engineering around genuine ${cfg.tech} and project-controls experience`,
        'End-to-end: get the interview, clear it, then keep the role with real-time support',
      ],
    },
    relatedLinks: relatedLinks({
      geoLinks: [USA_LINK, UK_LINK],
      techLinks: cfg.techLinks,
      problemLink: SOFTWARE_HUB_LINK,
      proxyLink: INTERVIEW_HUB_LINK,
      additionalLinks: [PC_MASTER_HUB_LINK, P6_HUB_LINK, KNOWLEDGE_HUB_LINK, ...(cfg.extra ?? [])],
    }),
  });
}

// ─── Oracle Primavera ecosystem ──────────────────────────────────────────────

export const p6Professional = softwarePage({
  slug: 'primavera-p6-professional-job-support',
  tech: 'Primavera P6 Professional',
  title: 'Primavera P6 Professional Job Support | Proxy Tech Support',
  description:
    'Primavera P6 Professional job support — real-time help with standalone P6 schedules, WBS and logic, baselines, updates, resource/cost loading and XER exchange, plus proxy interview assistance, from senior planners.',
  keywords: [
    'primavera p6 professional job support', 'primavera p6 professional support', 'p6 professional help',
    'primavera p6 standalone schedule', 'p6 xer support', 'primavera p6 professional interview',
  ],
  h1: 'Primavera P6 Professional Job Support',
  tagline:
    'Real-time support on Primavera P6 Professional — the desktop client used for standalone scheduling and XER exchange with clients — covering schedule development, updates, analysis and reporting.',
  painIntro:
    'Primavera P6 Professional is the workhorse desktop client for detailed scheduling and client XER exchange. When logic, calendars or progress will not behave, we work it with you on your real schedule.',
  heroVariant:
    'We support Primavera P6 Professional release 26 for standalone and client-connected work — building and maintaining schedules, managing the data date and progress, exchanging XER files cleanly with clients and subcontractors, and reconciling resource, cost and EVM data. We focus on your actual deliverables, not tutorials.',
  usage: 'That covers building and maintaining standalone P6 Professional schedules, XER import/export with clients, baselines, updates, resource and cost loading, and reporting.',
  cases: [
    'Standalone P6 Professional schedule development and maintenance',
    'Clean XER import/export with clients and subcontractors',
    'Baselines, data date management and defensible updates',
    'Negative float, open ends and constraint cleanup',
    'Resource and cost loading, histograms and S-curves',
    'Layouts, filters, global change and reporting',
  ],
  techLinks: [P6_EPPM_LINK, OPC_LINK],
  extra: [AI_HUB_LINK],
});

export const p6Eppm = softwarePage({
  slug: 'primavera-p6-eppm-proxy-job-support',
  tech: 'Primavera P6 EPPM',
  title: 'Primavera P6 EPPM Proxy Job Support | Proxy Tech Support',
  description:
    'Primavera P6 EPPM proxy job support — real-time help with enterprise P6 (web), EPS/OBS and security, global data and coding, team-based updates and enterprise reporting, plus proxy interview assistance.',
  keywords: [
    'primavera p6 eppm proxy job support', 'primavera p6 eppm support', 'p6 eppm web support',
    'primavera eppm enterprise configuration', 'p6 eppm security obs', 'primavera p6 eppm interview',
  ],
  h1: 'Primavera P6 EPPM Proxy Job Support',
  tagline:
    'Real-time support on Primavera P6 EPPM — the enterprise, web-based P6 used for portfolio-wide scheduling — covering EPS/OBS and security, global data, team updates and enterprise reporting.',
  painIntro:
    'P6 EPPM adds enterprise structure — EPS, OBS, security, global codes and resources — on top of scheduling. When enterprise configuration or team-based updates go wrong, the whole portfolio feels it. We help you get it right.',
  heroVariant:
    'We support Primavera P6 EPPM release 26 — enterprise data structures (EPS, OBS, WBS, codes, calendars, UDFs), user and project security, global and project-level resources, team-member and timesheet updates, and portfolio/enterprise reporting — on your live enterprise database.',
  usage: 'That covers EPPM enterprise configuration (EPS/OBS/security, global data and coding), team-based updates, and enterprise/portfolio reporting.',
  cases: [
    'EPS, OBS, WBS and enterprise coding structures',
    'User and project security configuration',
    'Global and project resources and calendars',
    'Team-member and timesheet-driven updates',
    'Enterprise and portfolio-level reporting',
    'Governance, data quality and standards across projects',
  ],
  techLinks: [P6_PRO_LINK, OPC_LINK],
  extra: [UNIFIER_LINK],
});

export const oraclePrimaveraCloud = softwarePage({
  slug: 'oracle-primavera-cloud-proxy-job-support',
  tech: 'Oracle Primavera Cloud',
  title: 'Oracle Primavera Cloud Proxy Job Support | Proxy Tech Support',
  description:
    'Oracle Primavera Cloud (OPC) proxy job support — real-time help with cloud-based scheduling, portfolio and resource planning, risk and the P6-to-Primavera-Cloud transition, plus proxy interview assistance.',
  keywords: [
    'oracle primavera cloud proxy job support', 'oracle primavera cloud support', 'opc scheduling support',
    'primavera cloud p6 migration', 'oracle primavera cloud interview', 'primavera cloud risk support',
  ],
  h1: 'Oracle Primavera Cloud Proxy Job Support',
  tagline:
    'Real-time support on Oracle Primavera Cloud (OPC) — cloud scheduling, portfolio and resource planning, integrated risk, and questions around the P6-to-Primavera-Cloud transition.',
  painIntro:
    'Organisations are increasingly evaluating or adopting Oracle Primavera Cloud alongside P6. Whether you are scheduling natively in OPC or weighing a transition, we support the real work and the real decisions.',
  heroVariant:
    'We support Oracle Primavera Cloud for cloud-based scheduling, portfolio and capacity planning, integrated schedule risk, and interoperability with Primavera P6. We are careful to describe current OPC capabilities accurately and to distinguish them from Primavera P6 rather than overstate parity.',
  usage: 'That covers OPC cloud scheduling, portfolio and resource planning, integrated risk, and P6-to-Primavera-Cloud interoperability questions.',
  cases: [
    'Cloud-based schedule development and maintenance in OPC',
    'Portfolio, capacity and resource planning',
    'Integrated schedule risk analysis',
    'P6 and Primavera Cloud interoperability and transition questions',
    'Workspace, project and user configuration',
    'Reporting and dashboards in OPC',
  ],
  techLinks: [P6_PRO_LINK, P6_EPPM_LINK],
  extra: [AI_HUB_LINK],
});

export const primaveraUnifier = softwarePage({
  slug: 'primavera-unifier-job-support',
  tech: 'Primavera Unifier',
  title: 'Primavera Unifier Job Support | Proxy Tech Support',
  description:
    'Primavera Unifier job support — real-time help with cost control, fund and change management, business processes and project controls workflows in Unifier, plus proxy interview assistance.',
  keywords: [
    'primavera unifier job support', 'oracle unifier support', 'unifier cost controls',
    'unifier business process support', 'primavera unifier interview', 'unifier change management',
  ],
  h1: 'Primavera Unifier Job Support',
  tagline:
    'Real-time support on Primavera Unifier — cost control, fund and change management, and configurable business processes for capital project controls.',
  painIntro:
    'Unifier runs the cost, change and document workflows behind large capital programmes. Its configurable business processes are powerful and unforgiving. We help you make them work on your real programme.',
  heroVariant:
    'We support Primavera Unifier for cost management (budgets, commitments, actuals, forecasts), fund and change management, configurable business processes (uDesigner/BP workflows), and project-controls reporting — with accurate, current product context.',
  usage: 'That covers Unifier cost management, fund and change control, configurable business processes and project-controls reporting.',
  cases: [
    'Cost management — budgets, commitments, actuals and forecasts',
    'Fund and change management workflows',
    'Configurable business processes and workflows',
    'Document and submittal management',
    'Cash-flow and cost reporting',
    'Integration with Primavera P6 schedule data',
  ],
  techLinks: [P6_EPPM_LINK, OPC_LINK],
});

export const primaveraGateway = softwarePage({
  slug: 'primavera-gateway-integration-job-support',
  tech: 'Primavera Gateway',
  title: 'Primavera Gateway Integration Job Support | Proxy Tech Support',
  description:
    'Primavera Gateway integration job support — real-time help integrating Primavera P6 and Unifier with enterprise systems, data flows, field mapping and synchronization, plus proxy interview assistance.',
  keywords: [
    'primavera gateway job support', 'primavera gateway integration', 'p6 unifier integration',
    'primavera gateway data sync', 'primavera gateway interview', 'primavera enterprise integration',
  ],
  h1: 'Primavera Gateway Integration Job Support',
  tagline:
    'Real-time support on Primavera Gateway — integrating Primavera P6 and Unifier with each other and with enterprise systems through configurable data flows and field mapping.',
  painIntro:
    'Enterprise project controls rarely lives in one system. Primavera Gateway moves data between P6, Unifier and ERP/EPM systems — and misconfigured flows cause silent data drift. We help you get integrations reliable.',
  heroVariant:
    'We support Primavera Gateway for configuring providers, synchronizations, field mappings and business flows between Primavera P6, Unifier and enterprise systems — diagnosing failed or partial syncs and designing integrations that keep schedule, cost and resource data consistent.',
  usage: 'That covers Primavera Gateway providers, synchronizations, field mappings and business flows between P6, Unifier and enterprise systems.',
  cases: [
    'Provider and synchronization configuration',
    'Field mapping between P6, Unifier and ERP systems',
    'Diagnosing failed or partial data syncs',
    'Designing reliable enterprise integration flows',
    'Data consistency across schedule, cost and resources',
    'Integration testing and validation',
  ],
  techLinks: [P6_EPPM_LINK, UNIFIER_LINK],
});

// ─── Microsoft ecosystem ──────────────────────────────────────────────────────

export const microsoftProject = softwarePage({
  slug: 'microsoft-project-job-support',
  tech: 'Microsoft Project',
  title: 'Microsoft Project Job Support for Project Controls | Proxy Tech Support',
  description:
    'Microsoft Project job support for planners — real-time help with MS Project scheduling, resource and cost management, and P6 interoperability, plus proxy interview assistance for scheduler roles that use Project.',
  keywords: [
    'microsoft project job support', 'ms project scheduling support', 'microsoft project planner support',
    'ms project p6 comparison', 'microsoft project interview', 'ms project resource management',
  ],
  h1: 'Microsoft Project Job Support for Project Controls',
  tagline:
    'Real-time support on Microsoft Project for planners and schedulers — scheduling, resource and cost management, and interoperability with Primavera P6 on live projects.',
  painIntro:
    'Many organisations schedule in Microsoft Project, especially in IT, consulting and smaller construction programmes. We help you build sound schedules in Project and bridge to P6 where both are in play.',
  heroVariant:
    'We support Microsoft Project Desktop (and Project for the web / Project Online where relevant) for task scheduling, dependencies and constraints, resource and cost management, and baselines/tracking — plus clean interoperability with Primavera P6 for teams that run both. We verify current product lifecycle rather than assume it.',
  usage: 'That covers Microsoft Project scheduling, dependencies, resource and cost management, baselines/tracking, and P6 interoperability.',
  cases: [
    'Task scheduling, dependencies and constraints in MS Project',
    'Resource and cost assignment and leveling',
    'Baselines, tracking and progress updates',
    'Converting between MS Project and Primavera P6',
    'Reporting and dashboards from Project data',
    'Choosing MS Project vs Primavera P6 for a programme',
  ],
  techLinks: [P6_PRO_LINK, POWERBI_LINK],
});

export const powerBiProjectControls = softwarePage({
  slug: 'power-bi-project-controls-job-support',
  tech: 'Power BI for Project Controls',
  title: 'Power BI Project Controls Job Support | Proxy Tech Support',
  description:
    'Power BI project controls job support — real-time help building project-controls dashboards from Primavera P6 data: schedule, progress, EVM and risk reporting with Power Query, DAX and clean data models.',
  keywords: [
    'power bi project controls job support', 'power bi primavera p6 dashboard', 'project controls dashboard power bi',
    'p6 power bi reporting', 'evm dashboard power bi', 'power bi scheduling report',
  ],
  h1: 'Power BI Project Controls Job Support',
  tagline:
    'Real-time support building project-controls dashboards in Power BI — connecting Primavera P6 data and shaping schedule, progress, EVM and risk reporting with Power Query and DAX.',
  painIntro:
    'Clients increasingly want live project-controls dashboards, not static reports. Turning P6 and cost data into a clean, trustworthy Power BI model is its own skill. We help you build dashboards that reconcile and hold up.',
  heroVariant:
    'We support the full Power BI project-controls workflow — extracting P6 data (XER/XML, database or API), modelling it cleanly in Power Query, writing DAX for schedule and EVM metrics, and designing dashboards for progress, critical path, S-curves, manpower and risk that match the underlying schedule exactly.',
  usage: 'That covers connecting Primavera P6 data to Power BI, Power Query data shaping, DAX for schedule/EVM metrics, and project-controls dashboard design.',
  cases: [
    'Connecting Primavera P6 data (XER/XML, database or API) to Power BI',
    'Power Query data shaping and clean data models',
    'DAX measures for schedule, progress and EVM metrics',
    'Progress, critical-path and S-curve dashboards',
    'Manpower histograms and risk dashboards',
    'Reconciling dashboards back to the source schedule',
  ],
  techLinks: [P6_PRO_LINK, MSPROJECT_LINK],
  extra: [AI_HUB_LINK],
});

// ─── Deltek ecosystem ──────────────────────────────────────────────────────────

export const deltekAcumenFuse = softwarePage({
  slug: 'deltek-acumen-fuse-job-support',
  tech: 'Deltek Acumen Fuse',
  title: 'Deltek Acumen Fuse Job Support | Schedule Quality | Proxy Tech Support',
  description:
    'Deltek Acumen Fuse job support — real-time help with schedule quality analysis, DCMA 14-point assessment, metrics and diagnostics on Primavera P6 schedules, plus proxy interview assistance.',
  keywords: [
    'deltek acumen fuse job support', 'acumen fuse schedule quality', 'dcma 14 point acumen',
    'acumen fuse metrics', 'schedule diagnostics acumen', 'acumen fuse interview',
  ],
  h1: 'Deltek Acumen Fuse Job Support',
  tagline:
    'Real-time support on Deltek Acumen Fuse — schedule quality analysis, DCMA 14-point assessment, and metrics/diagnostics that turn a P6 schedule into a defensible one.',
  painIntro:
    'Acumen Fuse is the standard for schedule diagnostics on major programmes. When your P6 schedule has to pass a Fuse/DCMA review, we help you read the metrics and fix the real problems — not just chase the ratios.',
  heroVariant:
    'We support Deltek Acumen Fuse for schedule quality analysis against DCMA 14-point and custom metric sets, logic and float diagnostics, forensic ribbons, and translating findings into concrete P6 fixes. We focus on genuinely improving the schedule, not gaming the score.',
  usage: 'That covers Acumen Fuse schedule quality analysis, DCMA 14-point assessment, metric interpretation and translating findings into P6 fixes.',
  cases: [
    'Schedule quality analysis against DCMA 14-point assessment',
    'Custom metric sets and benchmarks',
    'Logic, float and constraint diagnostics',
    'Forensic ribbons and trend analysis',
    'Translating Fuse findings into concrete P6 fixes',
    'Preparing a schedule for a client Fuse/DCMA review',
  ],
  techLinks: [P6_PRO_LINK, P6_EPPM_LINK],
  extra: [KNOWLEDGE_HUB_LINK],
});

export const deltekAcumenRisk = softwarePage({
  slug: 'deltek-acumen-risk-job-support',
  tech: 'Deltek Acumen Risk',
  title: 'Deltek Acumen Risk Job Support | Schedule Risk | Proxy Tech Support',
  description:
    'Deltek Acumen Risk job support — real-time help with Monte Carlo schedule risk analysis, risk drivers, P50/P80 completion forecasts and risk-adjusted schedules on Primavera P6, plus proxy interview assistance.',
  keywords: [
    'deltek acumen risk job support', 'acumen risk monte carlo', 'schedule risk analysis acumen',
    'p50 p80 schedule risk', 'risk driver analysis', 'acumen risk interview',
  ],
  h1: 'Deltek Acumen Risk Job Support',
  tagline:
    'Real-time support on Deltek Acumen Risk — Monte Carlo schedule risk analysis, risk drivers, and P50/P80 completion forecasts built on your Primavera P6 schedule.',
  painIntro:
    'Quantitative schedule risk analysis is increasingly required on major projects. Acumen Risk turns a P6 schedule and a risk register into defensible P50/P80 forecasts — if the inputs and correlation are right. We help you get there.',
  heroVariant:
    'We support Deltek Acumen Risk for Monte Carlo simulation, duration and risk-event uncertainty, risk drivers and sensitivity, correlation, and P50/P80 completion and contingency analysis — all built from a sound P6 schedule and risk register.',
  usage: 'That covers Acumen Risk Monte Carlo simulation, uncertainty and risk-event modelling, sensitivity, and P50/P80 completion and contingency forecasts.',
  cases: [
    'Monte Carlo simulation from a P6 schedule and risk register',
    'Duration uncertainty and discrete risk events',
    'Risk drivers, sensitivity and tornado analysis',
    'Correlation and its effect on the forecast',
    'P50/P80 completion dates and schedule contingency',
    'Communicating risk results to management and clients',
  ],
  techLinks: [P6_PRO_LINK, ACUMEN_LINK],
  extra: [KNOWLEDGE_HUB_LINK],
});

export const deltekOpenPlan = softwarePage({
  slug: 'deltek-open-plan-job-support',
  tech: 'Deltek Open Plan',
  title: 'Deltek Open Plan Job Support | Proxy Tech Support',
  description:
    'Deltek Open Plan job support — real-time help with enterprise CPM scheduling, resource management and multi-project planning in Open Plan, plus proxy interview assistance for controls roles that use it.',
  keywords: [
    'deltek open plan job support', 'open plan scheduling support', 'open plan resource management',
    'deltek open plan cpm', 'open plan interview', 'open plan multi project',
  ],
  h1: 'Deltek Open Plan Job Support',
  tagline:
    'Real-time support on Deltek Open Plan — enterprise CPM scheduling, resource management and multi-project planning for programmes that standardise on Open Plan.',
  painIntro:
    'Open Plan remains in use on defense, aerospace and government programmes that need rigorous CPM and resource management. We support planners working in Open Plan on their real schedules.',
  heroVariant:
    'We support Deltek Open Plan for enterprise CPM scheduling, resource and cost management, multi-project and sub-project structures, and the reporting those programmes require — including EVM-oriented workflows where Open Plan feeds Cobra.',
  usage: 'That covers Open Plan enterprise CPM scheduling, resource and cost management, multi-project structures and EVM-oriented reporting.',
  cases: [
    'Enterprise CPM scheduling in Open Plan',
    'Resource and cost management',
    'Multi-project and sub-project structures',
    'Calendars, codes and user-defined fields',
    'Reporting and EVM-oriented workflows',
    'Open Plan to Cobra data flow',
  ],
  techLinks: [P6_EPPM_LINK, ACUMEN_LINK],
});

export const deltekCobra = softwarePage({
  slug: 'deltek-cobra-evm-job-support',
  tech: 'Deltek Cobra',
  title: 'Deltek Cobra EVM Job Support | Proxy Tech Support',
  description:
    'Deltek Cobra job support — real-time help with cost management and Earned Value Management (EVM) in Cobra: control accounts, baselines, performance measurement and EVM reporting, plus proxy interview assistance.',
  keywords: [
    'deltek cobra job support', 'cobra evm support', 'earned value cobra',
    'cobra control accounts', 'cobra performance measurement', 'deltek cobra interview',
  ],
  h1: 'Deltek Cobra EVM Job Support',
  tagline:
    'Real-time support on Deltek Cobra — cost management and Earned Value Management: control accounts, baselines, performance measurement and compliant EVM reporting.',
  painIntro:
    'On EVM-mandated programmes, Cobra is where cost and schedule performance come together. Control-account structure, baseline integrity and performance measurement have to be right. We help you keep them compliant.',
  heroVariant:
    'We support Deltek Cobra for cost and EVM management — control accounts and work packages, performance measurement baselines (PMB), earned-value techniques, CPI/SPI and variance analysis, EAC forecasting, and integration with Open Plan or Primavera P6 for schedule data.',
  usage: 'That covers Cobra control accounts, performance measurement baselines, earned-value techniques, variance and EAC analysis, and schedule integration.',
  cases: [
    'Control accounts and work-package structures',
    'Performance measurement baseline (PMB) setup',
    'Earned-value techniques and progress measurement',
    'CPI/SPI, variance and EAC/ETC forecasting',
    'Integration with Open Plan or Primavera P6',
    'Compliant EVM reporting for government programmes',
  ],
  techLinks: [P6_PRO_LINK, ACUMEN_LINK],
  extra: [KNOWLEDGE_HUB_LINK],
});

// ─── Construction technology ──────────────────────────────────────────────────

export const astaPowerproject = softwarePage({
  slug: 'asta-powerproject-job-support',
  tech: 'Asta Powerproject',
  title: 'Asta Powerproject Job Support | Proxy Tech Support',
  description:
    'Asta Powerproject job support — real-time help with construction scheduling in Elecosoft Asta Powerproject: bar-chart planning, logic, progress, and 4D/BIM-linked scheduling, plus proxy interview assistance.',
  keywords: [
    'asta powerproject job support', 'elecosoft asta support', 'asta construction scheduling',
    'powerproject 4d bim', 'asta powerproject interview', 'asta vs primavera p6',
  ],
  h1: 'Asta Powerproject Job Support',
  tagline:
    'Real-time support on Elecosoft Asta Powerproject — the construction-planning tool widely used in UK and European construction — covering bar-chart planning, logic, progress and 4D/BIM-linked scheduling.',
  painIntro:
    'Asta Powerproject is the default planning tool for much of UK and European construction. Its bar-chart-first workflow is fast once you know it. We help you plan and progress real construction schedules in Asta.',
  heroVariant:
    'We support Asta Powerproject for construction bar-chart planning, logic and constraints, progress and baselines, resource and cost, line-of-balance, and 4D/BIM-linked scheduling — plus clean interoperability with Primavera P6 where projects require both.',
  usage: 'That covers Asta Powerproject bar-chart planning, logic, progress and baselines, line-of-balance, and 4D/BIM-linked scheduling.',
  cases: [
    'Construction bar-chart planning and logic',
    'Progress, baselines and reschedule',
    'Resource and cost in Powerproject',
    'Line-of-balance and location-based planning',
    '4D/BIM-linked scheduling',
    'Asta ↔ Primavera P6 interoperability',
  ],
  techLinks: [P6_PRO_LINK, SYNCHRO_LINK],
});

export const synchro4d = softwarePage({
  slug: 'synchro-4d-job-support',
  tech: 'Bentley SYNCHRO 4D',
  title: 'Bentley SYNCHRO 4D Job Support | 4D BIM Scheduling | Proxy Tech Support',
  description:
    'Bentley SYNCHRO 4D job support — real-time help linking Primavera P6 schedules to 3D/BIM models for 4D sequencing, construction simulation and coordination, plus proxy interview assistance.',
  keywords: [
    'synchro 4d job support', 'bentley synchro support', '4d bim scheduling',
    'synchro p6 model link', 'construction simulation 4d', 'synchro 4d interview',
  ],
  h1: 'Bentley SYNCHRO 4D Job Support',
  tagline:
    'Real-time support on Bentley SYNCHRO 4D — linking Primavera P6 schedules to 3D/BIM models for 4D sequencing, construction simulation and stakeholder coordination.',
  painIntro:
    '4D scheduling turns a P6 schedule and a BIM model into a visual construction sequence that teams and clients actually understand. SYNCHRO is the leading tool — and linking tasks to geometry cleanly is the hard part. We help.',
  heroVariant:
    'We support Bentley SYNCHRO 4D for importing Primavera P6 schedules, linking activities to 3D/BIM model elements, building construction simulations and animations, clash and sequence review, and keeping the 4D model in sync as the schedule updates.',
  usage: 'That covers importing P6 schedules into SYNCHRO, linking activities to BIM elements, building 4D simulations, and sequence/coordination review.',
  cases: [
    'Importing Primavera P6 schedules into SYNCHRO',
    'Linking activities to 3D/BIM model elements',
    'Building 4D construction simulations and animations',
    'Sequence, clash and coordination review',
    'Keeping the 4D model in sync with schedule updates',
    'Presenting sequences to clients and site teams',
  ],
  techLinks: [P6_PRO_LINK, ASTA_LINK],
  extra: [AI_HUB_LINK],
});

export const navisworks = softwarePage({
  slug: 'navisworks-4d-scheduling-job-support',
  tech: 'Autodesk Navisworks',
  title: 'Autodesk Navisworks 4D Scheduling Job Support | Proxy Tech Support',
  description:
    'Autodesk Navisworks job support — real-time help with TimeLiner 4D scheduling, model coordination and clash detection linked to Primavera P6 schedules, plus proxy interview assistance.',
  keywords: [
    'navisworks job support', 'navisworks timeliner 4d', 'navisworks p6 scheduling',
    'navisworks clash detection', 'navisworks coordination', 'navisworks interview',
  ],
  h1: 'Autodesk Navisworks 4D Scheduling Job Support',
  tagline:
    'Real-time support on Autodesk Navisworks — TimeLiner 4D scheduling, model coordination and clash detection linked to Primavera P6 schedules.',
  painIntro:
    'Navisworks TimeLiner is a common route to 4D where teams already coordinate in Navisworks. We help you link P6 activities to model objects and build a coordination-grade 4D sequence.',
  heroVariant:
    'We support Autodesk Navisworks for TimeLiner 4D scheduling (linking P6 tasks to model selection sets), model aggregation and coordination, clash detection, and producing 4D simulations for construction review.',
  usage: 'That covers Navisworks TimeLiner 4D scheduling, linking P6 tasks to model objects, model coordination and clash detection.',
  cases: [
    'TimeLiner 4D linking P6 activities to model objects',
    'Model aggregation and coordination',
    'Clash detection and resolution tracking',
    '4D construction simulations for review',
    'Selection sets and rule-based linking',
    'Navisworks ↔ Primavera P6 workflow',
  ],
  techLinks: [SYNCHRO_LINK, P6_PRO_LINK],
});

// ─── Enterprise controls & risk ─────────────────────────────────────────────

export const safranRisk = softwarePage({
  slug: 'safran-risk-job-support',
  tech: 'Safran Risk',
  title: 'Safran Risk Job Support | Schedule & Cost Risk | Proxy Tech Support',
  description:
    'Safran Risk job support — real-time help with integrated cost and schedule risk analysis, Monte Carlo simulation and P50/P80 forecasts from Primavera P6, plus proxy interview assistance.',
  keywords: [
    'safran risk job support', 'safran risk monte carlo', 'integrated cost schedule risk',
    'safran project support', 'schedule risk safran', 'safran risk interview',
  ],
  h1: 'Safran Risk Job Support',
  tagline:
    'Real-time support on Safran Risk — integrated cost and schedule risk analysis with Monte Carlo simulation and P50/P80 forecasts built from your Primavera P6 schedule.',
  painIntro:
    'Safran Risk is widely used in oil & gas and energy for integrated cost-and-schedule risk. Getting the model, uncertainty and risk events right is what makes the forecast defensible. We help you build it properly.',
  heroVariant:
    'We support Safran Risk for integrated cost and schedule risk analysis — importing P6 schedules, modelling duration and cost uncertainty, discrete risk events and correlation, and producing P50/P80 schedule and cost forecasts with sensitivity analysis.',
  usage: 'That covers Safran Risk integrated cost/schedule modelling, Monte Carlo uncertainty and risk events, correlation, and P50/P80 forecasts.',
  cases: [
    'Importing Primavera P6 schedules into Safran Risk',
    'Duration and cost uncertainty modelling',
    'Discrete risk events and correlation',
    'Integrated cost-and-schedule Monte Carlo',
    'P50/P80 forecasts and contingency',
    'Sensitivity analysis and risk reporting',
  ],
  techLinks: [P6_PRO_LINK, ACUMEN_LINK],
  extra: [KNOWLEDGE_HUB_LINK],
});

export const ineight = softwarePage({
  slug: 'ineight-project-controls-job-support',
  tech: 'InEight',
  title: 'InEight Project Controls Job Support | Proxy Tech Support',
  description:
    'InEight job support — real-time help with InEight scheduling, cost and project-controls workflows and Primavera P6 interoperability on capital projects, plus proxy interview assistance.',
  keywords: [
    'ineight job support', 'ineight schedule support', 'ineight cost controls',
    'ineight p6 integration', 'ineight project controls', 'ineight interview',
  ],
  h1: 'InEight Project Controls Job Support',
  tagline:
    'Real-time support on InEight — scheduling, cost and project-controls workflows on capital projects, including interoperability with Primavera P6.',
  painIntro:
    'InEight is increasingly adopted on large construction and infrastructure programmes for integrated controls. We support planners and controls engineers working in InEight alongside or instead of P6.',
  heroVariant:
    'We support InEight for schedule and cost management, progress and field data, and project-controls workflows on capital projects — with accurate, current product context and clean interoperability with Primavera P6 where both are used.',
  usage: 'That covers InEight scheduling, cost management, progress/field data and project-controls workflows, plus P6 interoperability.',
  cases: [
    'InEight schedule development and maintenance',
    'Cost management and forecasting',
    'Progress and field data capture',
    'Project-controls reporting workflows',
    'InEight ↔ Primavera P6 interoperability',
    'Adoption and configuration questions',
  ],
  techLinks: [P6_PRO_LINK, SOFTWARE_HUB_LINK],
});

export const sapPs = softwarePage({
  slug: 'sap-ps-project-system-job-support',
  tech: 'SAP PS',
  title: 'SAP PS (Project System) Job Support | Proxy Tech Support',
  description:
    'SAP PS job support — real-time help with SAP Project System work breakdown, networks, cost and the SAP PS ↔ Primavera P6 integration for project controls, plus proxy interview assistance.',
  keywords: [
    'sap ps job support', 'sap project system support', 'sap ps primavera integration',
    'sap ps wbs networks', 'sap project controls', 'sap ps interview',
  ],
  h1: 'SAP PS (Project System) Job Support',
  tagline:
    'Real-time support on SAP Project System (PS) for project controls — WBS and networks, cost and budgeting, and the SAP PS ↔ Primavera P6 integration.',
  painIntro:
    'On ERP-driven programmes, SAP PS owns the cost and structure while P6 owns the schedule — and keeping them aligned is a constant job. We help planners and controls engineers work across both.',
  heroVariant:
    'We support SAP Project System for WBS and network structures, budgeting and cost planning, actuals and commitments, and the integration between SAP PS and Primavera P6 (often via Gateway or middleware) so schedule and cost stay consistent.',
  usage: 'That covers SAP PS WBS/networks, cost and budgeting, actuals/commitments, and SAP PS ↔ Primavera P6 integration.',
  cases: [
    'SAP PS WBS and network structures',
    'Budgeting, cost planning and forecasting',
    'Actuals, commitments and settlement',
    'SAP PS ↔ Primavera P6 integration',
    'Reconciling ERP cost with P6 schedule',
    'Reporting across SAP PS and P6',
  ],
  techLinks: [P6_EPPM_LINK, UNIFIER_LINK],
});

export const ecosys = softwarePage({
  slug: 'ecosys-project-controls-job-support',
  tech: 'EcoSys',
  title: 'EcoSys Project Controls Job Support | Proxy Tech Support',
  description:
    'EcoSys job support — real-time help with enterprise project performance, cost control, forecasting and EVM in Hexagon EcoSys, integrated with Primavera P6, plus proxy interview assistance.',
  keywords: [
    'ecosys job support', 'ecosys cost controls', 'ecosys evm forecasting',
    'ecosys p6 integration', 'enterprise project performance ecosys', 'ecosys interview',
  ],
  h1: 'EcoSys Project Controls Job Support',
  tagline:
    'Real-time support on EcoSys — enterprise project performance, cost control, forecasting and EVM integrated with Primavera P6 schedule data.',
  painIntro:
    'EcoSys is a leading enterprise project-performance platform for portfolio-wide cost, forecasting and EVM. We support controls engineers configuring and operating EcoSys against their P6 schedules.',
  heroVariant:
    'We support EcoSys for budgeting and cost control, forecasting, change management, and Earned Value reporting across a portfolio — integrated with Primavera P6 for schedule and progress data — with accurate, current product context.',
  usage: 'That covers EcoSys budgeting, cost control, forecasting, change management and EVM reporting, integrated with Primavera P6.',
  cases: [
    'Budgeting and cost control in EcoSys',
    'Forecasting and trend analysis',
    'Change management workflows',
    'Earned Value reporting across a portfolio',
    'EcoSys ↔ Primavera P6 integration',
    'Portfolio and program dashboards',
  ],
  techLinks: [P6_EPPM_LINK, POWERBI_LINK],
});

// ─── Automation & analytics ─────────────────────────────────────────────────

export const p6PythonAutomation = softwarePage({
  slug: 'primavera-p6-python-automation-job-support',
  tech: 'Primavera P6 + Python Automation',
  title: 'Primavera P6 Python Automation Job Support | Proxy Tech Support',
  description:
    'Primavera P6 + Python automation job support — real-time help parsing XER/XML, automating schedule health checks, building data pipelines and reporting with Python and pandas, plus proxy interview assistance.',
  keywords: [
    'primavera p6 python automation', 'xer parsing python', 'p6 schedule automation',
    'automated schedule health check', 'p6 data pipeline python', 'primavera python interview',
  ],
  h1: 'Primavera P6 + Python Automation Job Support',
  tagline:
    'Real-time support automating Primavera P6 with Python — parsing XER/XML, automated schedule health checks, data pipelines and reporting that save hours every cycle.',
  painIntro:
    'Much of the manual grind in project controls — checking schedule health, comparing XERs, reshaping data for reports — can be automated. We help you build reliable Python automation around your P6 data.',
  heroVariant:
    'We support Primavera P6 + Python automation — parsing XER/XML files (and reading the P6 database where available), building automated DCMA-style schedule health checks, comparing baselines and updates programmatically, and producing clean datasets for Power BI or Excel — with pandas and SQL, and human review of every result.',
  usage: 'That covers parsing XER/XML with Python, automated schedule health checks, baseline/update comparison, and building clean datasets for reporting.',
  cases: [
    'Parsing XER/XML files with Python and pandas',
    'Automated DCMA-style schedule health checks',
    'Programmatic baseline vs update comparison',
    'Data pipelines feeding Power BI and Excel',
    'Reading the P6 database with SQL where available',
    'Human-reviewed automation, never unattended changes',
  ],
  techLinks: [POWERBI_LINK, P6_PRO_LINK],
  extra: [AI_HUB_LINK],
});

export const p6XerXmlProcessing = softwarePage({
  slug: 'primavera-p6-xer-xml-processing-job-support',
  tech: 'Primavera P6 XER/XML Processing',
  title: 'Primavera P6 XER / XML Data Processing Job Support | Proxy Tech Support',
  description:
    'Primavera P6 XER/XML processing job support — real-time help with clean XER/XML import/export, version mismatches, data integrity, merging and client exchange, plus proxy interview assistance.',
  keywords: [
    'primavera p6 xer processing', 'p6 xml import export', 'xer version mismatch',
    'p6 data integrity', 'xer client exchange', 'primavera xer interview',
  ],
  h1: 'Primavera P6 XER / XML Data Processing Job Support',
  tagline:
    'Real-time support with Primavera P6 XER and XML data — clean import/export, version mismatches, data integrity, merging schedules and client exchange.',
  painIntro:
    'The XER file is how P6 schedules move between organisations — and it is where data quietly breaks. Version mismatches, overwritten global data and broken resources cause real problems. We help you exchange schedules safely.',
  heroVariant:
    'We support Primavera P6 XER/XML exchange — importing and exporting cleanly, handling version differences, protecting global and enterprise data from unwanted overwrites, merging client and subcontractor schedules, and validating data integrity after every exchange.',
  usage: 'That covers clean XER/XML import and export, version-mismatch handling, protecting enterprise data, schedule merging, and post-exchange validation.',
  cases: [
    'Clean XER/XML import and export',
    'Handling P6 version mismatches on exchange',
    'Protecting global/enterprise data from overwrites',
    'Merging client and subcontractor schedules',
    'Resolving broken resources, codes and calendars on import',
    'Validating data integrity after exchange',
  ],
  techLinks: [P6_PRO_LINK, P6_EPPM_LINK],
});

export const primaveraSoftwarePages: LandingPageConfig[] = [
  p6Professional,
  p6Eppm,
  oraclePrimaveraCloud,
  primaveraUnifier,
  primaveraGateway,
  microsoftProject,
  powerBiProjectControls,
  deltekAcumenFuse,
  deltekAcumenRisk,
  deltekOpenPlan,
  deltekCobra,
  astaPowerproject,
  synchro4d,
  navisworks,
  safranRisk,
  ineight,
  sapPs,
  ecosys,
  p6PythonAutomation,
  p6XerXmlProcessing,
];

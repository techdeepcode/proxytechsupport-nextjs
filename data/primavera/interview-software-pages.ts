import type { LandingPageConfig, LandingRelatedLink } from '../landing-pages';
import {
  interviewPage,
  p6InterviewFaqs,
  relatedLinks,
  EXISTING,
  PC_MASTER_HUB_LINK,
  INTERVIEW_HUB_LINK,
  KNOWLEDGE_HUB_LINK,
  P6_SCHEDULER_INTERVIEW_LINK,
  PLANNING_ENGINEER_INTERVIEW_LINK,
  TECH_EXERCISES_LINK,
} from './interview-shared';

/**
 * Additive software/tool-level INTERVIEW proxy support pages for the Primavera P6 /
 * project-controls cluster. Extends interview coverage to the tools the Job Support cluster
 * already serves, beyond the four software interview pages that already exist (P6 Scheduler,
 * Oracle Primavera Cloud, Asta Powerproject, Deltek Acumen). Interview intent only. Software
 * facts kept to the verified Dec-2026 ecosystem; no invented sub-release versions.
 */

type SoftwareDef = {
  slug: string;
  tool: string;             // entity for FAQs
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

const SOFTWARE_DEFS: SoftwareDef[] = [
  {
    slug: 'primavera-p6-eppm-interview-proxy-support',
    tool: 'Primavera P6 EPPM',
    title: 'Primavera P6 EPPM Interview Proxy Support | Proxy Tech Support',
    h1: 'Primavera P6 EPPM Interview Proxy Support',
    tagline:
      'Real-time interview support and mock interviews for Primavera P6 EPPM roles — enterprise project structure, web-client workflows, security and portfolio-level scheduling.',
    painIntro:
      'P6 EPPM interviews add the enterprise layer on top of core scheduling: EPS/OBS, security, the web client and portfolio reporting. We prepare you for both.',
    heroVariant:
      'We prepare you for Primavera P6 EPPM interviews — enterprise project structure (EPS/OBS/WBS), web-client scheduling and workflows, security profiles, enterprise data and portfolio-level reporting — alongside core CPM/EVM fundamentals, with mock interviews and discreet real-time guidance.',
    cases: [
      'Enterprise project structure (EPS/OBS/WBS) questions',
      'P6 EPPM web-client scheduling and workflows',
      'Security profiles and enterprise data topics',
      'Portfolio and multi-project reporting',
      'Core CPM, baselines and EVM fundamentals',
      'Practical EPPM exercises under interview conditions',
    ],
    keywords: ['primavera p6 eppm interview proxy support', 'p6 eppm interview questions', 'primavera eppm interview support', 'enterprise primavera p6 interview'],
    jobHref: '/primavera-p6-eppm-proxy-job-support/', jobLabel: 'Primavera P6 EPPM job support',
  },
  {
    slug: 'microsoft-project-interview-proxy-support',
    tool: 'Microsoft Project',
    title: 'Microsoft Project Interview Proxy Support | Proxy Tech Support',
    h1: 'Microsoft Project Interview Proxy Support',
    tagline:
      'Real-time interview support and mock interviews for Microsoft Project scheduling roles — tasks and dependencies, resource management, baselines and tracking, plus how MSP compares to Primavera P6.',
    painIntro:
      'Microsoft Project interviews test scheduling fundamentals in the MSP idiom — task modes, calendars, resource leveling and tracking — and often how it compares with Primavera P6.',
    heroVariant:
      'We prepare you for Microsoft Project interviews — manual vs auto-scheduling, dependencies and constraints, calendars, resource management and leveling, baselines and tracking, and the practical MSP-vs-P6 comparison — with mock interviews and discreet real-time guidance.',
    cases: [
      'Task modes, dependencies and constraints',
      'Calendars and the scheduling engine',
      'Resource management and leveling',
      'Baselines, tracking and variance',
      'MSP vs Primavera P6 comparison questions',
      'Practical Microsoft Project exercises',
    ],
    keywords: ['microsoft project interview proxy support', 'ms project interview questions', 'msp scheduler interview support', 'microsoft project scheduling interview'],
    jobHref: '/microsoft-project-job-support/', jobLabel: 'Microsoft Project job support',
  },
  {
    slug: 'deltek-cobra-interview-proxy-support',
    tool: 'Deltek Cobra',
    title: 'Deltek Cobra (EVM) Interview Proxy Support | Proxy Tech Support',
    h1: 'Deltek Cobra EVM Interview Proxy Support',
    tagline:
      'Real-time interview support and mock interviews for Deltek Cobra and earned-value roles — cost/schedule integration, control accounts, EV techniques and EVMS reporting.',
    painIntro:
      'Cobra interviews are EVM-heavy: control accounts and work packages, earned-value techniques, the P6–Cobra integration and compliant EVMS reporting. We prepare you for the detail.',
    heroVariant:
      'We prepare you for Deltek Cobra interviews — control-account and work-package structure, earned-value techniques, the Primavera P6 ↔ Cobra schedule/cost integration, CPI/SPI and EAC, and EVMS-compliant reporting — with mock interviews and discreet real-time guidance.',
    cases: [
      'Control accounts, work packages and the PMB',
      'Earned-value techniques and performance measurement',
      'P6 ↔ Cobra schedule/cost integration',
      'CPI/SPI, EAC and variance analysis',
      'EVMS-compliant reporting questions',
      'Practical Cobra/EVM exercises',
    ],
    keywords: ['deltek cobra interview proxy support', 'cobra evm interview questions', 'earned value cobra interview', 'evms analyst interview support'],
    jobHref: '/deltek-cobra-evm-job-support/', jobLabel: 'Deltek Cobra EVM job support',
  },
  {
    slug: 'bentley-synchro-4d-interview-proxy-support',
    tool: 'Bentley SYNCHRO 4D',
    title: 'Bentley SYNCHRO 4D Interview Proxy Support | Proxy Tech Support',
    h1: 'Bentley SYNCHRO 4D Interview Proxy Support',
    tagline:
      'Real-time interview support and mock interviews for SYNCHRO 4D and 4D BIM planning roles — linking schedule to model, building construction simulations and digital rehearsal.',
    painIntro:
      '4D planning interviews test how you connect a Primavera P6 schedule to a 3D model to simulate and coordinate the build — the SYNCHRO workflow and where it genuinely adds value.',
    heroVariant:
      'We prepare you for SYNCHRO 4D interviews — importing and linking the P6 schedule to model elements, building and playing construction simulations, keeping 4D in sync with updates, and using 4D for sequencing reviews and stakeholder communication — with mock interviews and discreet real-time guidance.',
    cases: [
      'Linking P6 activities to model elements/sets',
      'Building and playing the construction simulation',
      'Keeping 4D in sync with schedule updates',
      'Sequencing reviews and clash-in-time',
      'Where 4D adds value vs is over-sold',
      'Practical SYNCHRO/4D exercises',
    ],
    keywords: ['synchro 4d interview proxy support', '4d bim planner interview questions', 'bentley synchro interview support', '4d scheduling interview'],
    jobHref: '/synchro-4d-job-support/', jobLabel: 'Bentley SYNCHRO 4D job support',
  },
  {
    slug: 'power-bi-project-controls-interview-proxy-support',
    tool: 'Power BI for Project Controls',
    title: 'Power BI Project Controls Interview Proxy Support | Proxy Tech Support',
    h1: 'Power BI for Project Controls Interview Proxy Support',
    tagline:
      'Real-time interview support and mock interviews for project-controls reporting roles using Power BI — extracting Primavera P6 data, data modelling, DAX and dashboards that reconcile.',
    painIntro:
      'Controls-reporting interviews increasingly test Power BI: how you get P6 data out, model it, write DAX for schedule/EVM metrics, and build dashboards that reconcile to the schedule.',
    heroVariant:
      'We prepare you for Power BI project-controls interviews — extracting P6 data (XER/XML, database, API), Power Query modelling, DAX for progress/critical-path/EVM measures, and dashboard design that reconciles to source — with mock interviews and discreet real-time guidance.',
    cases: [
      'Extracting Primavera P6 data into Power BI',
      'Power Query shaping and a sound data model',
      'DAX for progress, critical-path and EVM metrics',
      'Dashboard design for project controls',
      'Reconciling dashboards to the schedule',
      'Practical Power BI exercises',
    ],
    keywords: ['power bi project controls interview proxy support', 'power bi scheduler interview questions', 'project controls dashboard interview', 'dax project controls interview'],
    jobHref: '/power-bi-project-controls-job-support/', jobLabel: 'Power BI project controls job support',
  },
  {
    slug: 'safran-risk-interview-proxy-support',
    tool: 'Safran Risk',
    title: 'Safran Risk Interview Proxy Support | Proxy Tech Support',
    h1: 'Safran Risk (Schedule Risk Analysis) Interview Proxy Support',
    tagline:
      'Real-time interview support and mock interviews for schedule-risk roles using Safran Risk — Monte Carlo analysis, uncertainty and risk events, correlation and P50/P80 forecasts.',
    painIntro:
      'Risk-analyst interviews test QSRA depth: building a credible risk model in Safran Risk, handling correlation, and interpreting P50/P80 and sensitivity — not just pressing simulate.',
    heroVariant:
      'We prepare you for Safran Risk interviews — preparing a schedule for risk, applying duration uncertainty and discrete risk events, setting correlation sensibly, running the Monte Carlo simulation, and reading tornado/sensitivity and P50/P80 completion — with mock interviews and discreet real-time guidance.',
    cases: [
      'Preparing a schedule for risk analysis',
      'Duration uncertainty and discrete risk events',
      'Correlation and its effect on the result',
      'Running and validating the Monte Carlo simulation',
      'Tornado/sensitivity and P50/P80 interpretation',
      'Practical Safran Risk exercises',
    ],
    keywords: ['safran risk interview proxy support', 'schedule risk analyst interview questions', 'qsra interview support', 'monte carlo risk interview'],
    jobHref: '/safran-risk-job-support/', jobLabel: 'Safran Risk job support',
  },
  {
    slug: 'primavera-unifier-interview-proxy-support',
    tool: 'Primavera Unifier',
    title: 'Primavera Unifier Interview Proxy Support | Proxy Tech Support',
    h1: 'Primavera Unifier Interview Proxy Support',
    tagline:
      'Real-time interview support and mock interviews for Primavera Unifier roles — cost management, business processes (uDesigner), cost sheets, and the P6–Unifier relationship.',
    painIntro:
      'Unifier interviews are about project and cost controls workflow: business processes, cost sheets and schedule-of-values, and how Unifier complements P6 for cost and document control.',
    heroVariant:
      'We prepare you for Primavera Unifier interviews — business processes and uDesigner, cost sheets and cash flow, cost and change management, document control, and the P6–Unifier relationship — with mock interviews and discreet real-time guidance.',
    cases: [
      'Business processes and uDesigner concepts',
      'Cost sheets, schedule-of-values and cash flow',
      'Cost and change-management workflows',
      'Document control and project collaboration',
      'How Unifier complements Primavera P6',
      'Practical Unifier configuration questions',
    ],
    keywords: ['primavera unifier interview proxy support', 'unifier interview questions', 'primavera unifier cost interview', 'oracle unifier interview support'],
    jobHref: '/primavera-unifier-job-support/', jobLabel: 'Primavera Unifier job support',
  },
  {
    slug: 'navisworks-4d-interview-proxy-support',
    tool: 'Autodesk Navisworks',
    title: 'Autodesk Navisworks 4D Interview Proxy Support | Proxy Tech Support',
    h1: 'Autodesk Navisworks (4D & Coordination) Interview Proxy Support',
    tagline:
      'Real-time interview support and mock interviews for Navisworks 4D and coordination roles — TimeLiner 4D, clash detection, model federation and the link to Primavera P6.',
    painIntro:
      'Navisworks interviews test model coordination and 4D: TimeLiner sequencing, clash detection, model federation and tying the P6 schedule to a federated model.',
    heroVariant:
      'We prepare you for Navisworks interviews — model federation and review, clash detection, TimeLiner 4D sequencing linked to a Primavera P6 schedule, and coordination workflows — with mock interviews and discreet real-time guidance.',
    cases: [
      'Model federation, review and navigation',
      'Clash detection and coordination workflows',
      'TimeLiner 4D sequencing linked to P6',
      'Keeping the 4D model aligned to the schedule',
      'Where Navisworks sits vs SYNCHRO',
      'Practical Navisworks/4D exercises',
    ],
    keywords: ['navisworks interview proxy support', 'navisworks 4d interview questions', 'timeliner 4d interview support', 'bim coordination interview navisworks'],
    jobHref: '/navisworks-4d-scheduling-job-support/', jobLabel: 'Navisworks 4D scheduling job support',
  },
  {
    slug: 'primavera-p6-python-automation-interview-proxy-support',
    tool: 'Primavera P6 Python Automation',
    title: 'Primavera P6 Python Automation Interview Proxy Support | Proxy Tech Support',
    h1: 'Primavera P6 Python & Automation Interview Proxy Support',
    tagline:
      'Real-time interview support and mock interviews for project-controls automation roles — Python and SQL over Primavera P6 XER/XML data, automated schedule checks and data engineering.',
    painIntro:
      'Automation-focused controls interviews test coding against P6 data: parsing XER/XML, SQL over the P6 database, automated schedule health checks and reporting pipelines.',
    heroVariant:
      'We prepare you for P6 automation interviews — parsing and processing XER/XML, SQL against the P6 schema, building automated (rule-based) schedule health checks, and data pipelines into Power BI — framed honestly as deterministic automation, with mock interviews and discreet real-time guidance.',
    cases: [
      'Parsing and processing XER/XML with Python',
      'SQL against the Primavera P6 schema',
      'Automated (rule-based) schedule health checks',
      'Data pipelines and reporting automation',
      'Honest framing: automation vs "AI"',
      'Practical coding/automation exercises',
    ],
    keywords: ['primavera p6 python automation interview proxy support', 'p6 automation interview questions', 'xer python interview support', 'project controls data engineering interview'],
    jobHref: '/primavera-p6-python-automation-job-support/', jobLabel: 'Primavera P6 Python automation job support',
  },
];

function softwareInterviewPage(d: SoftwareDef): LandingPageConfig {
  const jobLink: LandingRelatedLink = { label: d.jobLabel, href: d.jobHref };
  return interviewPage({
    slug: d.slug,
    title: d.title,
    description:
      `${d.tool} interview proxy support — real-time interview guidance and mock interviews on ${d.tool} for planning and project-controls roles, calibrated to the role and company format. Authorized preparation only; no guaranteed selection.`,
    keywords: d.keywords,
    h1: d.h1,
    tagline: d.tagline,
    painIntro: d.painIntro,
    heroVariant: d.heroVariant,
    faqs: p6InterviewFaqs(d.tool),
    useCasesTitle: `${d.tool} Interviews — What We Prepare You For`,
    cases: d.cases,
    proxyTitle: `${d.tool} Mock Interviews & Live Guidance`,
    proxyIntro:
      `We calibrate a mock interview to the ${d.tool} role and company format, then provide discreet real-time guidance during your live round — always authorized coaching on genuine methods, never impersonation or covert assessment participation.`,
    proxyPoints: [
      `Mock interviews focused on ${d.tool}`,
      'Live, discreet guidance on technical and scenario questions',
      'Practical software-exercise preparation',
      'Confidential, authorized, no guaranteed-outcome promises',
    ],
    relatedLinks: relatedLinks({
      geoLinks: [P6_SCHEDULER_INTERVIEW_LINK, PLANNING_ENGINEER_INTERVIEW_LINK],
      techLinks: [TECH_EXERCISES_LINK, jobLink],
      problemLink: INTERVIEW_HUB_LINK,
      proxyLink: EXISTING.proxyInterviewSupport,
      additionalLinks: [PC_MASTER_HUB_LINK, KNOWLEDGE_HUB_LINK],
    }),
  });
}

export const primaveraInterviewSoftwarePages: LandingPageConfig[] = SOFTWARE_DEFS.map(softwareInterviewPage);

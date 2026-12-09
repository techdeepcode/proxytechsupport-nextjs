import type { LandingPageConfig } from '../landing-pages';
import {
  p6Page,
  relatedLinks,
  jobSupportHighlights,
  interviewHighlights,
  marketingHighlights,
  p6JobFaqs,
  p6InterviewFaqs,
  p6MarketingFaqs,
  EXISTING,
  PC_MASTER_HUB_LINK,
  P6_HUB_LINK,
  P6_JOB_HUB_LINK,
  PLANNING_ENGINEER_HUB_LINK,
  PROJECT_SCHEDULER_HUB_LINK,
  CONSTRUCTION_SCHEDULING_HUB_LINK,
  SOFTWARE_HUB_LINK,
  ROLES_HUB_LINK,
  COUNTRIES_HUB_LINK,
  CITIES_HUB_LINK,
  INDUSTRIES_HUB_LINK,
  KNOWLEDGE_HUB_LINK,
  INTERVIEW_HUB_LINK,
  TRAINING_HUB_LINK,
  AI_HUB_LINK,
  PROFILE_HUB_LINK,
  MARKETING_HUB_LINK,
  SCHEDULED_HUB_LINK,
  P6_PRO_LINK,
  OPC_LINK,
  PLANNING_ENGINEER_ROLE_LINK,
  PROJECT_SCHEDULER_ROLE_LINK,
  PC_ENGINEER_ROLE_LINK,
  DATACENTRE_SCHEDULER_ROLE_LINK,
  DATACENTRE_INDUSTRY_LINK,
  EPC_INDUSTRY_LINK,
  USA_LINK,
  UK_LINK,
  KSA_LINK,
  UAE_LINK,
} from './shared';

/**
 * Master authority hubs + core commercial service hubs + category directory hubs for the
 * Primavera P6 & Project Controls cluster. These are the backbone: every spoke page links
 * back to one of these hubs, and the master hub (project-controls-proxy-support) receives
 * the full cluster in its related links (see index.ts) so the graph has zero orphans.
 *
 * Positioning distinguishes the two top hubs:
 *  - primavera-p6-proxy-support  → the Oracle Primavera ecosystem (P6 Professional, EPPM,
 *    Primavera Cloud, Unifier) and the technical craft of scheduling in Primavera.
 *  - project-controls-proxy-support → the broader discipline: planning, scheduling, cost,
 *    EVM, risk, forensic/delay, construction technology, and the professions around them.
 */

// ═══════════════════════════════════════════════════════════════════════════
// MASTER AUTHORITY HUBS
// ═══════════════════════════════════════════════════════════════════════════

export const projectControlsMasterHub: LandingPageConfig = p6Page({
  slug: 'project-controls-proxy-support',
  title: 'Project Controls & Primavera P6 Proxy Support | Proxy Tech Support',
  description:
    'Global planning, scheduling & project controls proxy support from Proxy Tech Support — real-time Primavera P6 job support, proxy interview assistance, profile engineering and candidate marketing for planning engineers, schedulers and project controls professionals worldwide.',
  keywords: [
    'project controls proxy support', 'primavera p6 proxy support', 'planning engineer proxy support',
    'project scheduler proxy support', 'project controls job support', 'planning engineering proxy support',
    'project controls interview proxy', 'construction scheduling proxy support',
  ],
  h1: 'Global Planning, Scheduling & Project Controls Services',
  tagline:
    'Real-time Primavera P6 and project-controls job support, proxy interview assistance, profile engineering and candidate marketing — for planning engineers, project schedulers and project controls professionals across every major engineering and construction market.',
  heroEyebrow: 'Primavera P6 & Project Controls Hub',
  painIntro:
    'Behind on a schedule update, facing a DCMA review, preparing for a planning-engineer interview, or trying to get your project-controls profile in front of recruiters? This is the master hub for every service in the Proxy Tech Support planning, scheduling and project-controls ecosystem.',
  heroVariant:
    'Project controls is where planning, scheduling, cost management, Earned Value, risk and forensic analysis meet the realities of construction, EPC, data centres, energy and infrastructure. From the Oracle Primavera ecosystem to Deltek, Asta, SYNCHRO and Power BI, our in-house planners and project-controls engineers support you on live projects, in live interviews, and across your whole career — software by software, role by role, country by country, city by city and industry by industry.',
  highlights: jobSupportHighlights,
  faqs: p6JobFaqs('project controls and Primavera P6', 'planning, scheduling, cost control, EVM, schedule risk, and progress reporting on your live projects'),
  useCasesSection: {
    title: 'What This Hub Connects You To',
    cases: [
      'Primavera P6 proxy job support — WBS, logic, baselines, updates, EVM and reporting on your real schedule',
      'Proxy interview assistance for planning-engineer, scheduler and project-controls interviews',
      'Profile engineering and candidate marketing to get planning and controls interview calls',
      'Software support across Oracle Primavera, Microsoft Project, Asta, Deltek, SYNCHRO and Power BI',
      'Role, country, city and industry pages mapped to how planners are actually hired',
      'A technical knowledge base covering CPM, EVM, DCMA, schedule risk, delay analysis and digital construction',
    ],
  },
  proxySection: {
    title: 'One Ecosystem: Project, Interview and Career Support',
    intro:
      'Most planners need more than one thing over a year — help delivering a tough schedule, support in a live interview, and a profile that actually gets seen. This hub ties all of it together so you can move between project support, interview coaching and career services without starting over.',
    points: [
      'Real-time Primavera P6 and project-controls job support during your working hours',
      'Live, discreet proxy interview assistance for planning and controls technical rounds',
      'Profile engineering built around genuine, demonstrable Primavera P6 and EVM experience',
      'Candidate marketing and get-interview-scheduled support to build a real pipeline',
      'Authorized, confidential assistance — no impersonation, no fabricated experience, no guarantees',
    ],
  },
  relatedLinks: relatedLinks({
    geoLinks: [USA_LINK, UK_LINK],
    techLinks: [P6_HUB_LINK, P6_JOB_HUB_LINK],
    problemLink: PLANNING_ENGINEER_HUB_LINK,
    proxyLink: INTERVIEW_HUB_LINK,
    additionalLinks: [
      PROJECT_SCHEDULER_HUB_LINK, CONSTRUCTION_SCHEDULING_HUB_LINK, SOFTWARE_HUB_LINK, ROLES_HUB_LINK,
      COUNTRIES_HUB_LINK, CITIES_HUB_LINK, INDUSTRIES_HUB_LINK, KNOWLEDGE_HUB_LINK, TRAINING_HUB_LINK,
      AI_HUB_LINK, PROFILE_HUB_LINK, MARKETING_HUB_LINK, SCHEDULED_HUB_LINK, EXISTING.p6InterviewArticle,
    ],
  }),
});

export const primaveraP6Hub: LandingPageConfig = p6Page({
  slug: 'primavera-p6-proxy-support',
  title: 'Primavera P6 Proxy Support & Oracle Primavera Job Support | Proxy Tech Support',
  description:
    'Primavera P6 proxy support from Proxy Tech Support — real-time Oracle Primavera P6 Professional, P6 EPPM and Primavera Cloud job support, schedule recovery, proxy interview assistance and career services for schedulers and planning engineers worldwide.',
  keywords: [
    'primavera p6 proxy support', 'oracle primavera p6 job support', 'primavera p6 professional support',
    'primavera p6 eppm support', 'oracle primavera cloud support', 'primavera p6 scheduler support',
    'primavera p6 proxy interview', 'primavera p6 schedule help',
  ],
  h1: 'Primavera P6 Proxy Job Support & Project Controls Services',
  tagline:
    'The Oracle Primavera ecosystem hub — real-time Primavera P6 Professional, P6 EPPM and Oracle Primavera Cloud job support, schedule recovery, proxy interview assistance and profile services for schedulers and planning engineers.',
  heroEyebrow: 'Oracle Primavera Ecosystem',
  painIntro:
    'Primavera P6 runs the schedules behind the world’s largest capital projects — and it is unforgiving when the logic, calendars, constraints or coding are wrong. Whether you are maintaining an EPPM enterprise database, a Professional standalone schedule, or migrating to Oracle Primavera Cloud, we support you on your real project and in your next interview.',
  heroVariant:
    'We cover the full Oracle Primavera stack as it stands in December 2026 — Primavera P6 Professional 26 and P6 EPPM 26, Oracle Primavera Cloud, and Primavera Unifier — plus the XER/XML, database and Power BI integrations project controls teams depend on. Support is practical and project-based: we work on your schedule, your reports and your interview, not generic tutorials.',
  highlights: jobSupportHighlights,
  faqs: p6JobFaqs('Primavera P6', 'EPS/WBS and activity coding, CPM logic and critical path, baselines and schedule updates, resource and cost loading, and progress/variance reporting in Primavera P6'),
  useCasesSection: {
    title: 'Where We Help in the Primavera P6 Ecosystem',
    cases: [
      'Primavera P6 Professional standalone schedules and XER exchange with clients',
      'Primavera P6 EPPM enterprise configuration — EPS, OBS, security, global data and coding',
      'Oracle Primavera Cloud adoption and P6-to-OPC transition questions',
      'Baselines, schedule updates, data date management and out-of-sequence progress',
      'Negative float, open ends, constraints and DCMA 14-point schedule quality cleanup',
      'P6 to Power BI, Excel and database reporting for project-controls dashboards',
    ],
  },
  proxySection: {
    title: 'Primavera P6 Interview & Career Support',
    intro:
      'Primavera P6 interviews test whether you can actually build and defend a schedule — not just define terms. We provide real-time proxy interview assistance plus profile engineering so you clear the technical round and get called in the first place.',
    points: [
      'Live guidance on CPM, float, baselines, updates, resource/cost loading and EVM',
      'Practical P6 exercises — building a WBS, logic network and reading an S-curve',
      'Profile engineering around genuine Primavera P6 and Oracle Primavera Cloud experience',
      'Links into role, country, city and industry pages for targeted career moves',
    ],
  },
  relatedLinks: relatedLinks({
    geoLinks: [USA_LINK, KSA_LINK],
    techLinks: [P6_PRO_LINK, OPC_LINK],
    problemLink: KNOWLEDGE_HUB_LINK,
    proxyLink: INTERVIEW_HUB_LINK,
    additionalLinks: [
      PC_MASTER_HUB_LINK, P6_JOB_HUB_LINK, SOFTWARE_HUB_LINK, PLANNING_ENGINEER_HUB_LINK,
      TRAINING_HUB_LINK, AI_HUB_LINK, EXISTING.p6InterviewArticle,
    ],
  }),
});

// ═══════════════════════════════════════════════════════════════════════════
// CORE COMMERCIAL SERVICE HUBS
// ═══════════════════════════════════════════════════════════════════════════

export const primaveraP6JobSupportHub: LandingPageConfig = p6Page({
  slug: 'primavera-p6-proxy-job-support',
  title: 'Primavera P6 Proxy Job Support | Real-Time Scheduler Help | Proxy Tech Support',
  description:
    'Primavera P6 proxy job support — real-time help building, updating and recovering Primavera P6 schedules on your live project. WBS, CPM, baselines, EVM, DCMA checks and reporting from senior planners, same-day and confidential.',
  keywords: [
    'primavera p6 proxy job support', 'primavera p6 job support', 'primavera p6 scheduler job support',
    'real-time primavera p6 support', 'primavera p6 schedule recovery', 'primavera p6 remote support',
  ],
  h1: 'Primavera P6 Proxy Job Support',
  tagline:
    'Real-time, confidential Primavera P6 job support on your live project — schedule development, updates, recovery, EVM and reporting, delivered alongside you by senior planners during your working hours.',
  heroEyebrow: 'Core Service',
  painIntro:
    'New to the project, inherited a messy schedule, or staring down a progress submission you are not sure reconciles? Primavera P6 proxy job support puts a senior planner beside you — on your real schedule, in real time — so your updates, baselines and reports stand up to review.',
  heroVariant:
    'This is hands-on delivery support, not training videos. We work in your P6 environment on your actual deliverables: cleaning logic and constraints, fixing negative float, running a defensible update, loading resources and cost, reconciling progress and EVM, and producing the reports your client expects — then explaining what we did so you own it going forward.',
  highlights: jobSupportHighlights,
  faqs: p6JobFaqs('Primavera P6', 'schedule development, activity coding, logic, baselines, schedule updates, resource and cost loading, EVM analysis, schedule quality reviews and progress reporting'),
  useCasesSection: {
    title: 'Common Primavera P6 Situations We Handle',
    cases: [
      'Onboarding onto an inherited Primavera P6 schedule and enterprise configuration',
      'Building a new WBS, activity coding and logic network from a tender or baseline',
      'Running a clean monthly update with correct data date and progress',
      'Diagnosing and fixing negative float, open ends and constraint-driven dates',
      'Resource and cost loading, histograms and S-curves that reconcile',
      'Monthly progress, variance and EVM reports before a client submission',
    ],
  },
  proxySection: {
    title: 'From Delivery Support to Interview and Career Help',
    intro:
      'Primavera P6 proxy job support is the core, but it connects to everything else — interview assistance when you are moving roles, profile engineering when the calls dry up, and role/country/industry pages matched to your target market.',
    points: [
      'Same-day, confidential, authorized support on your own project work',
      'Senior planners who have delivered schedules across EPC, data centre and infrastructure',
      'Clear hand-back so you can maintain the schedule independently afterwards',
      'Direct links into interview coaching, profile engineering and candidate marketing',
    ],
  },
  relatedLinks: relatedLinks({
    geoLinks: [USA_LINK, UAE_LINK],
    techLinks: [P6_PRO_LINK, OPC_LINK],
    problemLink: EXISTING.production,
    proxyLink: INTERVIEW_HUB_LINK,
    additionalLinks: [
      PC_MASTER_HUB_LINK, P6_HUB_LINK, PLANNING_ENGINEER_ROLE_LINK, PROJECT_SCHEDULER_ROLE_LINK,
      KNOWLEDGE_HUB_LINK, EXISTING.proxyJobSupport,
    ],
  }),
});

export const planningEngineerHub: LandingPageConfig = p6Page({
  slug: 'planning-engineer-proxy-support',
  title: 'Planning Engineer Proxy Support & Job Support | Proxy Tech Support',
  description:
    'Planning Engineer proxy support — real-time Primavera P6 job support, schedule and progress help, proxy interview assistance and profile engineering for planning engineers and senior planning engineers across construction, EPC, energy and the Gulf.',
  keywords: [
    'planning engineer proxy support', 'planning engineer job support', 'senior planning engineer support',
    'planning engineer proxy interview', 'planning engineer primavera p6 support', 'planning engineer career support',
  ],
  h1: 'Planning Engineer Proxy Support',
  tagline:
    'Real-time job support, interview assistance and career services built for planning engineers — the Primavera P6 scheduling, progress, resource and reporting work your role owns on live construction, EPC and energy projects.',
  heroEyebrow: 'Role Hub',
  painIntro:
    'Planning engineers carry the schedule for the whole project team — and the questions come fast in progress meetings, schedule reviews and interviews. Whether you are a graduate planning engineer or a senior planning engineer on a major programme, we support the real work and the next move.',
  heroVariant:
    'The planning-engineer role is especially heavy in the Gulf, UK, and EPC/energy markets, where Primavera P6, progress measurement, manpower histograms and client reporting define the job. We support the full scope — baseline and look-ahead schedules, weekly/monthly progress, delay notifications, and the technical interviews that gate senior roles.',
  highlights: jobSupportHighlights,
  faqs: p6JobFaqs('planning engineer', 'Primavera P6 scheduling, look-ahead and progress schedules, manpower histograms, delay and variance analysis, and client progress reporting'),
  useCasesSection: {
    title: 'What a Planning Engineer Owns — and Where We Help',
    cases: [
      'Baseline, Level 3/4 and weekly look-ahead schedules in Primavera P6',
      'Weekly and monthly progress measurement and manpower histograms',
      'Delay notifications, variance analysis and recovery planning',
      'Client and management progress reports and dashboards',
      'Interface scheduling across civil, mechanical, electrical and commissioning',
      'Technical interviews for planning-engineer and senior planning-engineer roles',
    ],
  },
  proxySection: {
    title: 'Planning Engineer Interview & Candidate Marketing',
    intro:
      'Moving into or up within a planning-engineer role means clearing scenario-heavy technical interviews and getting your profile in front of the right contractors and consultancies. We support both.',
    points: [
      'Live proxy interview assistance for planning-engineer technical and panel rounds',
      'Profile engineering around genuine Primavera P6, progress and reporting experience',
      'Candidate marketing targeted at EPC contractors, consultancies and developers',
      'Links into country and city pages for the Gulf, UK, USA and beyond',
    ],
  },
  relatedLinks: relatedLinks({
    geoLinks: [KSA_LINK, UAE_LINK],
    techLinks: [P6_JOB_HUB_LINK, OPC_LINK],
    problemLink: ROLES_HUB_LINK,
    proxyLink: INTERVIEW_HUB_LINK,
    additionalLinks: [
      PC_MASTER_HUB_LINK, PLANNING_ENGINEER_ROLE_LINK, EPC_INDUSTRY_LINK, PROFILE_HUB_LINK,
      MARKETING_HUB_LINK, SCHEDULED_HUB_LINK,
    ],
  }),
});

export const projectSchedulerHub: LandingPageConfig = p6Page({
  slug: 'project-scheduler-proxy-support',
  title: 'Project Scheduler Proxy Support & Job Support | Proxy Tech Support',
  description:
    'Project Scheduler proxy support — real-time Primavera P6 job support, integrated master schedule help, proxy interview assistance and profile engineering for project schedulers and integrated master schedulers in the USA, Canada and globally.',
  keywords: [
    'project scheduler proxy support', 'project scheduler job support', 'integrated master scheduler support',
    'p6 scheduler proxy interview', 'project scheduler primavera p6 support', 'scheduler career support',
  ],
  h1: 'Project Scheduler Proxy Support',
  tagline:
    'Real-time job support, interview assistance and career services for project schedulers and integrated master schedulers — Primavera P6 schedule development, maintenance, analysis and reporting on live programmes.',
  heroEyebrow: 'Role Hub',
  painIntro:
    'In North America the title is usually Project Scheduler or Integrated Master Scheduler, and the bar is high: clean logic, defensible updates, and reporting that survives a schedule review. We support the work and the interviews that go with it.',
  heroVariant:
    'Project schedulers own the integrity of the schedule across its life — from baseline through updates, change and close-out — often across multiple projects and stakeholders. We help with Primavera P6 (and Microsoft Project where required), schedule quality, EVM integration and the scenario-based interviews that define scheduler hiring in the USA and Canada.',
  highlights: jobSupportHighlights,
  faqs: p6JobFaqs('project scheduler', 'integrated master schedule development, schedule maintenance and updates, DCMA quality analysis, EVM integration, and schedule reporting'),
  useCasesSection: {
    title: 'What a Project Scheduler Owns — and Where We Help',
    cases: [
      'Integrated master schedule (IMS) development and maintenance in Primavera P6',
      'Schedule quality against DCMA 14-point assessment and client requirements',
      'Baseline management, change incorporation and re-baselining',
      'Schedule-cost integration and EVM reporting',
      'Variance analysis, critical path reporting and look-aheads',
      'Scenario-based scheduler interviews for US and Canadian employers',
    ],
  },
  proxySection: {
    title: 'Project Scheduler Interview & Candidate Marketing',
    intro:
      'Scheduler interviews lean heavily on scenarios and DCMA-style quality questions. We provide live proxy interview assistance and profile engineering tuned to how US and Canadian employers actually hire.',
    points: [
      'Live guidance on IMS, DCMA checks, EVM and critical-path scenarios',
      'Profile engineering around genuine scheduling and reporting impact',
      'Candidate marketing to defense, construction, energy and consulting employers',
      'Links into USA, Canada and city pages for targeted applications',
    ],
  },
  relatedLinks: relatedLinks({
    geoLinks: [USA_LINK, UK_LINK],
    techLinks: [P6_JOB_HUB_LINK, P6_PRO_LINK],
    problemLink: ROLES_HUB_LINK,
    proxyLink: INTERVIEW_HUB_LINK,
    additionalLinks: [
      PC_MASTER_HUB_LINK, PROJECT_SCHEDULER_ROLE_LINK, KNOWLEDGE_HUB_LINK, PROFILE_HUB_LINK,
      MARKETING_HUB_LINK, SCHEDULED_HUB_LINK,
    ],
  }),
});

export const constructionSchedulingHub: LandingPageConfig = p6Page({
  slug: 'construction-scheduling-proxy-support',
  title: 'Construction Scheduling Proxy Support & Job Support | Proxy Tech Support',
  description:
    'Construction scheduling proxy support — real-time Primavera P6 and Asta Powerproject job support, 4D and look-ahead scheduling, proxy interview assistance and profile engineering for construction schedulers and planners.',
  keywords: [
    'construction scheduling proxy support', 'construction scheduler job support', 'construction planner support',
    'primavera p6 construction schedule', 'asta powerproject support', 'construction scheduling interview proxy',
  ],
  h1: 'Construction Scheduling Proxy Support',
  tagline:
    'Real-time job support, interview assistance and career services for construction schedulers and planners — Primavera P6 and Asta Powerproject construction schedules, look-aheads, 4D sequencing and progress on live builds.',
  heroEyebrow: 'Discipline Hub',
  painIntro:
    'Construction schedules live and die on buildable logic, realistic durations and tight look-aheads. Whether you plan in Primavera P6 or Asta Powerproject, we help you build schedules the site will actually follow — and clear the interviews that get you on the next project.',
  heroVariant:
    'Construction scheduling spans general-contractor master schedules, subcontractor coordination, phasing and 4D sequencing, and the weekly look-aheads that drive the field. We support the tools construction uses most — Primavera P6, Asta Powerproject and SYNCHRO 4D — plus the practical interviews and portfolios that construction employers expect.',
  highlights: jobSupportHighlights,
  faqs: p6JobFaqs('construction scheduling', 'buildable construction logic, phasing and sequencing, three- and six-week look-aheads, subcontractor coordination, and progress and delay tracking'),
  useCasesSection: {
    title: 'What Construction Scheduling Involves — and Where We Help',
    cases: [
      'General-contractor master schedules and subcontractor coordination',
      'Buildable logic, realistic durations and construction phasing',
      'Three- and six-week look-ahead schedules that drive the field',
      '4D sequencing with SYNCHRO or Navisworks for coordination and reviews',
      'Progress tracking, delay documentation and recovery on live builds',
      'Practical interviews and portfolios for construction scheduler roles',
    ],
  },
  proxySection: {
    title: 'Construction Scheduler Interview & Candidate Marketing',
    intro:
      'Construction employers want schedulers who understand how a building actually goes up. We provide live interview assistance and profile engineering built around real construction sequencing and look-ahead experience.',
    points: [
      'Live guidance on buildable logic, phasing, look-aheads and delay scenarios',
      'Profile engineering around genuine construction scheduling experience',
      'Candidate marketing to contractors, developers and construction managers',
      'Links into data centre, pharma and infrastructure industry pages',
    ],
  },
  relatedLinks: relatedLinks({
    geoLinks: [USA_LINK, UK_LINK],
    techLinks: [P6_JOB_HUB_LINK, P6_PRO_LINK],
    problemLink: INDUSTRIES_HUB_LINK,
    proxyLink: INTERVIEW_HUB_LINK,
    additionalLinks: [
      PC_MASTER_HUB_LINK, DATACENTRE_INDUSTRY_LINK, DATACENTRE_SCHEDULER_ROLE_LINK, PC_ENGINEER_ROLE_LINK,
      KNOWLEDGE_HUB_LINK, PROFILE_HUB_LINK,
    ],
  }),
});

// ═══════════════════════════════════════════════════════════════════════════
// CATEGORY DIRECTORY HUBS
// ═══════════════════════════════════════════════════════════════════════════

export const softwareDirectoryHub: LandingPageConfig = p6Page({
  slug: 'project-controls-software-job-support',
  title: 'Project Controls Software Job Support Directory | Proxy Tech Support',
  description:
    'Directory of planning and project-controls software job support — Oracle Primavera P6, Primavera Cloud, Unifier, Microsoft Project, Asta Powerproject, Deltek Acumen, SYNCHRO 4D, Safran Risk and Power BI, with real-time support and interview help.',
  keywords: [
    'project controls software job support', 'planning software support directory', 'primavera p6 software support',
    'scheduling software job support', 'deltek acumen support', 'asta powerproject support',
  ],
  h1: 'Planning & Project Controls Software Job Support',
  tagline:
    'Every planning and project-controls tool we support, in one place — Oracle Primavera, Microsoft, Deltek, Elecosoft, Bentley, Safran, SAP and Power BI — with real-time job support and proxy interview assistance for each.',
  heroEyebrow: 'Software Directory',
  painIntro:
    'Project-controls teams rarely use one tool. This directory links every software-specific support page we offer so you can jump straight to help for the exact product you are working in — or being interviewed on.',
  heroVariant:
    'We cover the Oracle Primavera ecosystem (P6 Professional, P6 EPPM, Primavera Cloud, Unifier), Microsoft Project and Power BI, Deltek Acumen Fuse/Risk, Open Plan and Cobra, Elecosoft Asta Powerproject, Bentley SYNCHRO 4D, Autodesk Navisworks, Safran Risk, InEight, SAP PS and EcoSys — with accurate, current product information as of December 2026.',
  highlights: jobSupportHighlights,
  faqs: p6JobFaqs('planning and project-controls software', 'configuration, scheduling, data handling, integrations and reporting across the full planning and controls toolset'),
  useCasesSection: {
    title: 'Software Families We Support',
    cases: [
      'Oracle Primavera — P6 Professional, P6 EPPM, Primavera Cloud, Unifier',
      'Microsoft — Project Desktop/Server and Power BI project-controls reporting',
      'Deltek — Acumen Fuse, Acumen Risk, Open Plan and Cobra',
      'Construction tech — Asta Powerproject, SYNCHRO 4D and Navisworks',
      'Enterprise controls — Safran Risk, InEight, SAP PS and EcoSys',
      'Automation — Python, SQL and XER/XML processing for schedules',
    ],
  },
  relatedLinks: relatedLinks({
    geoLinks: [USA_LINK, UK_LINK],
    techLinks: [P6_PRO_LINK, OPC_LINK],
    problemLink: KNOWLEDGE_HUB_LINK,
    proxyLink: INTERVIEW_HUB_LINK,
    additionalLinks: [PC_MASTER_HUB_LINK, P6_HUB_LINK, AI_HUB_LINK, ROLES_HUB_LINK],
  }),
});

export const rolesDirectoryHub: LandingPageConfig = p6Page({
  slug: 'project-controls-roles-job-support',
  title: 'Project Controls Roles Job Support Directory | Proxy Tech Support',
  description:
    'Directory of planning and project-controls role support — Planning Engineer, Project Scheduler, Project Controls Engineer, Data Centre Scheduler, EPC/MEP Planning Engineer, Cost Engineer, Delay Analyst and more, with job support and interview help.',
  keywords: [
    'project controls roles job support', 'planning engineer job support', 'project scheduler job support',
    'project controls engineer support', 'data centre scheduler support', 'cost engineer job support',
  ],
  h1: 'Planning & Project Controls Roles — Job & Interview Support',
  tagline:
    'Every planning, scheduling and project-controls role we support, in one place — from graduate planner to project-controls manager — with job support, proxy interview assistance and profile services for each.',
  heroEyebrow: 'Roles Directory',
  painIntro:
    'Job titles vary by market and employer, but the core craft is shared. This directory links every role-specific support page so you can go straight to help mapped to your exact responsibilities and interview expectations.',
  heroVariant:
    'We support Planning Engineers and Senior Planning Engineers, Project and Integrated Master Schedulers, Project Controls Engineers/Specialists/Managers, Construction and Data Centre Schedulers, EPC/Civil/MEP Planning Engineers, Cost and Cost Control Engineers, Delay Analysts and Forensic Schedulers, and Primavera consultants and administrators.',
  highlights: jobSupportHighlights,
  faqs: p6JobFaqs('planning and project-controls roles', 'the real scheduling, cost, risk and reporting deliverables each role owns on live projects'),
  useCasesSection: {
    title: 'Role Families We Support',
    cases: [
      'Planning Engineer and Senior Planning Engineer',
      'Project Scheduler and Integrated Master Scheduler',
      'Project Controls Engineer, Specialist and Manager',
      'Construction Scheduler, Data Centre Scheduler and EPC Planning Engineer',
      'Cost Engineer, Cost Control Engineer and EVM Analyst',
      'Delay Analyst, Forensic Scheduler and Primavera Consultant',
    ],
  },
  relatedLinks: relatedLinks({
    geoLinks: [KSA_LINK, USA_LINK],
    techLinks: [P6_JOB_HUB_LINK, P6_PRO_LINK],
    problemLink: SOFTWARE_HUB_LINK,
    proxyLink: INTERVIEW_HUB_LINK,
    additionalLinks: [
      PC_MASTER_HUB_LINK, PLANNING_ENGINEER_ROLE_LINK, PROJECT_SCHEDULER_ROLE_LINK, PC_ENGINEER_ROLE_LINK,
      DATACENTRE_SCHEDULER_ROLE_LINK, PROFILE_HUB_LINK, MARKETING_HUB_LINK,
    ],
  }),
});

export const countriesDirectoryHub: LandingPageConfig = p6Page({
  slug: 'project-controls-proxy-support-countries',
  title: 'Primavera P6 & Project Controls Support by Country | Proxy Tech Support',
  description:
    'Primavera P6 and project-controls proxy support by country — USA, Canada, UK, Ireland, Germany, Netherlands, Saudi Arabia, UAE, Qatar, Australia, Singapore and more, each mapped to local projects, terminology and hiring.',
  keywords: [
    'primavera p6 support by country', 'project controls support countries', 'planning engineer support gulf',
    'planning engineer proxy support usa', 'project controls jobs country support',
  ],
  h1: 'Primavera P6 & Project Controls Support by Country',
  tagline:
    'Country-by-country planning and project-controls support — matched to the real projects, local role terminology, software expectations and reporting standards of each market we cover.',
  heroEyebrow: 'Countries Directory',
  painIntro:
    'Planning and controls hiring looks different in Houston, Riyadh, Dublin and Perth. This directory links every country page so you can find support tuned to your market’s projects, titles and expectations.',
  heroVariant:
    'Priority markets include the USA, Saudi Arabia, UAE, UK, Canada, Australia, Ireland, Germany, Netherlands, Singapore and Qatar — chosen because that is where data centre, EPC, energy, infrastructure and industrial investment is actually driving planning and project-controls demand through 2027.',
  highlights: jobSupportHighlights,
  faqs: p6JobFaqs('country-specific planning and project controls', 'local project types, role terminology, software expectations and reporting standards in your market'),
  useCasesSection: {
    title: 'Markets We Cover',
    cases: [
      'North America — USA and Canada',
      'UK and Ireland',
      'Europe — Germany, Netherlands, and more',
      'Gulf — Saudi Arabia, UAE, Qatar and the wider GCC',
      'Asia-Pacific — Australia, Singapore and beyond',
      'Each mapped to local industries, titles and hiring expectations',
    ],
  },
  relatedLinks: relatedLinks({
    geoLinks: [USA_LINK, KSA_LINK],
    techLinks: [P6_JOB_HUB_LINK, P6_HUB_LINK],
    problemLink: CITIES_HUB_LINK,
    proxyLink: INTERVIEW_HUB_LINK,
    additionalLinks: [PC_MASTER_HUB_LINK, UK_LINK, UAE_LINK, ROLES_HUB_LINK, INDUSTRIES_HUB_LINK],
  }),
});

export const citiesDirectoryHub: LandingPageConfig = p6Page({
  slug: 'project-controls-proxy-support-cities',
  title: 'Primavera P6 & Project Controls Support by City | Proxy Tech Support',
  description:
    'Primavera P6 and project-controls proxy support by city — Houston, Dallas, Ashburn, Dublin, London, Riyadh, Dubai, Perth, Frankfurt, Singapore and more, each mapped to the real local project ecosystem.',
  keywords: [
    'primavera p6 support by city', 'project controls city support', 'planning engineer houston',
    'data centre scheduler ashburn', 'planning engineer dubai', 'project controls london',
  ],
  h1: 'Primavera P6 & Project Controls Support by City',
  tagline:
    'City-level planning and project-controls support — tied to the actual industries, employers and project types that drive demand in each engineering hub, not generic location-swapped pages.',
  heroEyebrow: 'Cities Directory',
  painIntro:
    'Houston means LNG and EPC. Ashburn means AI data centres. Dublin means pharma and data centres. Perth means mining and shutdowns. This directory links every city page so you reach support built around your city’s real project ecosystem.',
  heroVariant:
    'Each city page reflects the local industry mix, regional role terminology and the scheduling challenges specific to that market — so whether you are planning a data-centre fit-out in Northern Virginia or a refinery turnaround on the Gulf Coast, the support matches the work.',
  highlights: jobSupportHighlights,
  faqs: p6JobFaqs('city-specific planning and project controls', 'the local industry ecosystem, project types and regional role terminology of your city'),
  useCasesSection: {
    title: 'Engineering Hubs We Cover',
    cases: [
      'USA — Houston, Dallas, Austin, Phoenix, Ashburn and more',
      'UK & Ireland — London, Manchester, Dublin and Cork',
      'Gulf — Riyadh, Jeddah, Dammam, Dubai, Abu Dhabi and Doha',
      'Europe — Frankfurt, Amsterdam and beyond',
      'Asia-Pacific — Perth, Sydney, Melbourne and Singapore',
      'Each mapped to local industries and employers, never location-swapped',
    ],
  },
  relatedLinks: relatedLinks({
    geoLinks: [USA_LINK, UAE_LINK],
    techLinks: [P6_JOB_HUB_LINK, P6_HUB_LINK],
    problemLink: COUNTRIES_HUB_LINK,
    proxyLink: INTERVIEW_HUB_LINK,
    additionalLinks: [PC_MASTER_HUB_LINK, DATACENTRE_INDUSTRY_LINK, EPC_INDUSTRY_LINK, INDUSTRIES_HUB_LINK],
  }),
});

export const industriesDirectoryHub: LandingPageConfig = p6Page({
  slug: 'project-controls-industries-job-support',
  title: 'Project Controls by Industry — Job Support Directory | Proxy Tech Support',
  description:
    'Project-controls support by industry — AI data centres, EPC, oil & gas, LNG, nuclear and energy, infrastructure, semiconductor, pharmaceutical, mining and manufacturing — each with its real project lifecycle and scheduling methodology.',
  keywords: [
    'project controls by industry', 'data centre scheduling support', 'epc planning support',
    'oil and gas scheduling support', 'lng project scheduling', 'pharmaceutical planning support',
  ],
  h1: 'Project Controls Support by Industry',
  tagline:
    'Industry-by-industry planning and project-controls support — each page explains the real project lifecycle, sequencing and scheduling methodology of that sector, not a generic Primavera P6 description.',
  heroEyebrow: 'Industries Directory',
  painIntro:
    'A data-centre commissioning schedule, an LNG mechanical-completion sequence and a pharma CQV programme are not the same job. This directory links every industry page so you reach support that understands your sector’s lifecycle and risks.',
  heroVariant:
    'AI data centres and mission-critical construction are the highest-priority growth area through 2027, alongside EPC and energy, oil & gas and LNG, nuclear and renewables, rail and infrastructure, semiconductor and advanced manufacturing, pharmaceutical and life sciences, and mining. Each page maps the lifecycle, long-lead items, and commissioning sequence that define scheduling in that sector.',
  highlights: jobSupportHighlights,
  faqs: p6JobFaqs('industry-specific project controls', 'the real project lifecycle, long-lead procurement, construction sequence and commissioning methodology of your sector'),
  useCasesSection: {
    title: 'Industries We Cover',
    cases: [
      'AI data centres and mission-critical construction',
      'EPC engineering, oil & gas and LNG',
      'Nuclear, renewables and power/grid infrastructure',
      'Rail, metro, airports, ports and civil infrastructure',
      'Semiconductor fabs and advanced manufacturing',
      'Pharmaceutical/life sciences and mining',
    ],
  },
  relatedLinks: relatedLinks({
    geoLinks: [USA_LINK, KSA_LINK],
    techLinks: [P6_JOB_HUB_LINK, P6_HUB_LINK],
    problemLink: ROLES_HUB_LINK,
    proxyLink: INTERVIEW_HUB_LINK,
    additionalLinks: [PC_MASTER_HUB_LINK, DATACENTRE_INDUSTRY_LINK, EPC_INDUSTRY_LINK, KNOWLEDGE_HUB_LINK],
  }),
});

export const knowledgeBaseHub: LandingPageConfig = p6Page({
  slug: 'primavera-p6-technical-knowledge-base',
  title: 'Primavera P6 & Project Controls Technical Knowledge Base | Proxy Tech Support',
  description:
    'Primavera P6 and project-controls technical knowledge base — CPM and float, baselines and variance, resource and cost loading, EVM, DCMA schedule quality, schedule risk, delay analysis and digital construction, with worked examples.',
  keywords: [
    'primavera p6 technical knowledge base', 'project controls knowledge base', 'cpm critical path method',
    'earned value management guide', 'dcma 14 point assessment', 'schedule risk analysis guide',
  ],
  h1: 'Primavera P6 & Project Controls Technical Knowledge Base',
  tagline:
    'Substantial, worked technical resources for planners and project-controls engineers — CPM, float, baselines, EVM, DCMA quality, schedule risk, delay analysis, resource/cost loading and digital construction.',
  heroEyebrow: 'Knowledge Base',
  painIntro:
    'Definitions are everywhere; applied, worked explanations are not. This knowledge base links every technical resource we have written — each with the calculation, workflow or method set out so you can use it on your own schedule or in an interview.',
  heroVariant:
    'Topics span enterprise configuration (EPS/OBS/WBS/CBS, codes, calendars), scheduling fundamentals (CPM, forward/backward pass, float, relationships, constraints), progress and resource management, cost and EVM, schedule auditing and risk (DCMA, Monte Carlo), delay and recovery, digital construction (4D/5D BIM, line-of-balance, Takt), and enterprise integrations (XER/XML, P6–Power BI, P6–Python).',
  highlights: interviewHighlights,
  faqs: p6InterviewFaqs('Primavera P6 and project-controls technical'),
  useCasesSection: {
    title: 'Knowledge Areas',
    cases: [
      'Enterprise configuration — EPS, OBS, WBS, CBS, codes and calendars',
      'Scheduling fundamentals — CPM, float, relationships and constraints',
      'Progress, resource and cost management',
      'EVM, S-curves and cost forecasting',
      'Schedule auditing (DCMA) and risk (Monte Carlo)',
      'Delay analysis, recovery and digital construction (4D/5D)',
    ],
  },
  relatedLinks: relatedLinks({
    geoLinks: [USA_LINK, UK_LINK],
    techLinks: [P6_JOB_HUB_LINK, P6_PRO_LINK],
    problemLink: INTERVIEW_HUB_LINK,
    proxyLink: EXISTING.p6InterviewArticle,
    additionalLinks: [PC_MASTER_HUB_LINK, P6_HUB_LINK, AI_HUB_LINK, TRAINING_HUB_LINK],
  }),
});

export const interviewHub: LandingPageConfig = p6Page({
  slug: 'primavera-p6-interview-proxy-support',
  title: 'Primavera P6 Interview Proxy Support & Planning Interview Help | Proxy Tech Support',
  description:
    'Primavera P6 interview proxy support — real-time, discreet proxy interview assistance and coaching for planning-engineer, project-scheduler and project-controls interviews. CPM, EVM, DCMA, schedule risk and practical P6 exercises.',
  keywords: [
    'primavera p6 interview proxy support', 'primavera p6 proxy interview', 'planning engineer interview proxy',
    'project controls interview proxy', 'project scheduler interview proxy', 'primavera p6 interview questions',
  ],
  h1: 'Primavera P6 & Planning Interview Proxy Support',
  tagline:
    'Real-time, discreet proxy interview assistance and coaching for planning-engineer, scheduler and project-controls interviews — CPM, EVM, DCMA, schedule risk and the practical P6 exercises interviewers actually set.',
  heroEyebrow: 'Interview Hub',
  painIntro:
    'Planning and controls interviews are scenario-heavy: hand-calculate a float, diagnose negative float, build a short logic network, read an S-curve. We prepare you for exactly that — and provide discreet real-time support during the live round.',
  heroVariant:
    'This hub links every interview resource in the cluster — by software (P6, Primavera Cloud, Asta, Acumen), by role (planning engineer, scheduler, controls engineer, data-centre scheduler), by stage (recruiter screen to final client round), and by industry. It also connects to the existing Primavera P6 scheduler interview-questions resource and to profile engineering and candidate marketing so you get the interview in the first place.',
  highlights: interviewHighlights,
  faqs: p6InterviewFaqs('Primavera P6 and planning-engineer'),
  useCasesSection: {
    title: 'Interview Coverage',
    cases: [
      'Software interviews — Primavera P6, Primavera Cloud, Asta, Acumen',
      'Role interviews — planning engineer, scheduler, controls engineer, cost engineer',
      'Stages — recruiter screen, technical screen, panel, practical exercise, final round',
      'Hand-calculations — forward/backward pass, float, EVM, variance',
      'Scenarios — negative float, recovery, delay, data-centre commissioning sequences',
      'Country-specific interview expectations across the USA, UK and Gulf',
    ],
  },
  proxySection: {
    title: 'Get the Interview, Then Clear It',
    intro:
      'Interview coaching only helps if the calls come. This hub links directly to profile engineering, candidate marketing and get-interview-scheduled support so the whole funnel works together.',
    points: [
      'Live, discreet proxy interview assistance calibrated to role and seniority',
      'Mock interviews and practical P6 exercise practice beforehand',
      'Profile engineering and candidate marketing to generate interview calls',
      'Preparation only — we never guarantee selection; employers decide',
    ],
  },
  relatedLinks: relatedLinks({
    geoLinks: [USA_LINK, UAE_LINK],
    techLinks: [P6_JOB_HUB_LINK, P6_PRO_LINK],
    problemLink: EXISTING.p6InterviewArticle,
    proxyLink: EXISTING.proxyInterviewSupport,
    additionalLinks: [
      PC_MASTER_HUB_LINK, KNOWLEDGE_HUB_LINK, PROFILE_HUB_LINK, MARKETING_HUB_LINK, SCHEDULED_HUB_LINK,
      EXISTING.interviewQuestions,
    ],
  }),
});

export const trainingHub: LandingPageConfig = p6Page({
  slug: 'primavera-p6-training-job-support',
  title: 'Primavera P6 & Project Controls Training & Mentoring | Proxy Tech Support',
  description:
    'Primavera P6 and project-controls training and mentoring — practical learning pathways for P6 fundamentals and advanced scheduling, planning engineering, EVM, cost controls, schedule risk, Power BI and Python automation.',
  keywords: [
    'primavera p6 training', 'project controls training', 'planning engineer training',
    'primavera p6 mentoring', 'earned value management training', 'schedule risk analysis training',
  ],
  h1: 'Primavera P6 & Project Controls Training & Mentoring',
  tagline:
    'Practical, project-based learning pathways and one-to-one mentoring — from Primavera P6 fundamentals to advanced scheduling, EVM, cost controls, schedule risk, Power BI and Python automation.',
  heroEyebrow: 'Training Hub',
  painIntro:
    'Certificates matter less than being able to build and defend a real schedule. Our training and mentoring is hands-on and project-based — you learn by doing the work our experts do every day.',
  heroVariant:
    'Learning pathways cover Primavera P6 Fundamentals and Advanced P6, Planning Engineering, Construction and Data-Centre Scheduling, EPC Planning, Project Controls Engineering, EVM and Cost Controls, Schedule Risk Analysis, Power BI for project controls, Python automation and 4D BIM. We also point to recognised certifications (AACE PSP/CCP/EVP, PMI-SP) and explain their current requirements — we only advertise training we can actually deliver.',
  highlights: interviewHighlights,
  faqs: p6InterviewFaqs('Primavera P6 training and mentoring'),
  useCasesSection: {
    title: 'Learning Pathways',
    cases: [
      'Primavera P6 Fundamentals and Advanced Primavera P6',
      'Planning Engineering and Construction/Data-Centre Scheduling',
      'Project Controls Engineering and EPC Planning',
      'Earned Value Management and Cost Controls',
      'Schedule Risk Analysis and Monte Carlo methods',
      'Power BI project controls, Python automation and 4D BIM',
    ],
  },
  relatedLinks: relatedLinks({
    geoLinks: [USA_LINK, KSA_LINK],
    techLinks: [P6_JOB_HUB_LINK, P6_PRO_LINK],
    problemLink: KNOWLEDGE_HUB_LINK,
    proxyLink: INTERVIEW_HUB_LINK,
    additionalLinks: [PC_MASTER_HUB_LINK, P6_HUB_LINK, AI_HUB_LINK, PROFILE_HUB_LINK],
  }),
});

export const aiProjectControlsHub: LandingPageConfig = p6Page({
  slug: 'ai-project-controls-job-support',
  title: 'AI-Powered Project Controls Job Support | Proxy Tech Support',
  description:
    'AI-powered project controls support — AI-assisted scheduling, schedule risk prediction, automated schedule health checks, Primavera P6 + Python automation, Power BI dashboards and human-reviewed AI planning workflows.',
  keywords: [
    'ai project controls', 'ai powered scheduling', 'schedule risk prediction', 'automated schedule health check',
    'primavera p6 python automation', 'project controls ai support', 'nplan alice technologies',
  ],
  h1: 'AI-Powered & Next-Generation Project Controls',
  tagline:
    'Support for the AI and automation layer of project controls — AI-assisted scheduling, schedule risk prediction, automated health checks, Primavera P6 + Python automation and Power BI dashboards, with human judgement kept firmly in the loop.',
  heroEyebrow: 'AI & Automation Hub',
  painIntro:
    'AI is changing project controls — but it augments planners, it does not replace them. We help you use automation and AI tools responsibly: faster schedule health checks, better risk signals, and cleaner reporting, with a qualified planner reviewing every output.',
  heroVariant:
    'We cover deterministic CPM vs rule-based automation vs statistical forecasting vs machine learning vs generative AI vs mathematical optimization — and we are careful never to misrepresent a conventional scheduling feature as "AI". Practical areas include automated DCMA-style schedule checks, XER data pipelines in Python, Monte Carlo risk, predictive completion signals, and natural-language reporting layered over Power BI — all human-reviewed.',
  highlights: jobSupportHighlights,
  faqs: p6JobFaqs('AI-powered project controls', 'automated schedule health checks, Python/XER automation, Monte Carlo risk, Power BI dashboards and human-reviewed AI planning workflows'),
  useCasesSection: {
    title: 'AI & Automation Areas',
    cases: [
      'Automated DCMA-style schedule health checks',
      'Primavera P6 + Python and SQL automation for XER/XML pipelines',
      'Monte Carlo schedule risk and predictive completion signals',
      'Power BI project-controls dashboards and natural-language reporting',
      'Understanding deterministic CPM vs statistical vs ML vs generative AI',
      'Human-in-the-loop review so AI augments, never replaces, the planner',
    ],
  },
  relatedLinks: relatedLinks({
    geoLinks: [USA_LINK, UK_LINK],
    techLinks: [P6_JOB_HUB_LINK, P6_PRO_LINK],
    problemLink: KNOWLEDGE_HUB_LINK,
    proxyLink: INTERVIEW_HUB_LINK,
    additionalLinks: [PC_MASTER_HUB_LINK, SOFTWARE_HUB_LINK, TRAINING_HUB_LINK],
  }),
});

// ═══════════════════════════════════════════════════════════════════════════
// CAREER-SERVICE HUBS (profile engineering / candidate marketing / get scheduled)
// ═══════════════════════════════════════════════════════════════════════════

export const profileEngineeringHub: LandingPageConfig = p6Page({
  slug: 'project-controls-profile-engineering',
  title: 'Project Controls Profile Engineering — CV & LinkedIn | Proxy Tech Support',
  description:
    'Project-controls profile engineering — resume, CV and LinkedIn optimization for planning engineers, schedulers and project-controls professionals, built around genuine Primavera P6, EVM and industry experience and recruiter keywords.',
  keywords: [
    'project controls profile engineering', 'planning engineer cv', 'primavera p6 resume',
    'project controls linkedin optimization', 'planning engineer ats resume', 'scheduler profile positioning',
  ],
  h1: 'Project Controls Profile Engineering',
  tagline:
    'Resume, CV and LinkedIn engineered for planning and project-controls roles — positioned around your genuine Primavera P6, EVM, risk and industry experience and the exact keywords recruiters and ATS filters screen for.',
  heroEyebrow: 'Profile Engineering Hub',
  painIntro:
    'A strong planner with a weak profile gets no calls. Profile engineering rebuilds your resume and LinkedIn so your real Primavera P6, scheduling, cost and risk experience actually surfaces — without inventing anything.',
  heroVariant:
    'We align your profile to target roles and markets: the right title variants (Planner vs Scheduler vs Planning Engineer), the software and methodology keywords recruiters search, country-specific CV conventions, ATS-friendly structure, and a LinkedIn headline and summary that read as senior. Everything is truthful — we never fabricate employment, projects, credentials or references.',
  highlights: marketingHighlights,
  faqs: p6MarketingFaqs('planning and project-controls professionals'),
  useCasesSection: {
    title: 'What Profile Engineering Covers',
    cases: [
      'Technical skill assessment and professional positioning',
      'Country-specific CV conventions and ATS optimization',
      'Recruiter keyword targeting — P6, EVM, DCMA, risk, EPC, data centre',
      'LinkedIn headline and summary optimization and skills ordering',
      'Authentic achievements and a professional project portfolio',
      'Certification and career-progression guidance',
    ],
  },
  relatedLinks: relatedLinks({
    geoLinks: [USA_LINK, UAE_LINK],
    techLinks: [P6_JOB_HUB_LINK, P6_HUB_LINK],
    problemLink: MARKETING_HUB_LINK,
    proxyLink: SCHEDULED_HUB_LINK,
    additionalLinks: [PC_MASTER_HUB_LINK, INTERVIEW_HUB_LINK, ROLES_HUB_LINK, EXISTING.candidateMarketing],
  }),
});

export const candidateMarketingHub: LandingPageConfig = p6Page({
  slug: 'project-controls-candidate-marketing',
  title: 'Project Controls Candidate Marketing | Proxy Tech Support',
  description:
    'Project-controls candidate marketing — targeted applications, recruiter and employer research and outreach so planning engineer, scheduler and project-controls profiles reach hiring managers instead of sitting unseen in an ATS.',
  keywords: [
    'project controls candidate marketing', 'planning engineer candidate marketing', 'scheduler job marketing',
    'project controls recruiter outreach', 'planning engineer job application support',
  ],
  h1: 'Project Controls Candidate Marketing',
  tagline:
    'Active candidate marketing for planning and project-controls professionals — target-role identification, recruiter and employer research, applications and outreach so your profile reaches hiring managers, not just an ATS queue.',
  heroEyebrow: 'Candidate Marketing Hub',
  painIntro:
    'Applying into the void rarely works. Candidate marketing puts your planning or project-controls profile in front of the right recruiters and employers through targeted applications and genuine outreach — matched to the markets actually hiring.',
  heroVariant:
    'We research the employers that hire planners in your target sector and city — consultancies, EPC contractors, construction firms, data-centre developers, owner/operators and government programmes — then support targeted applications, recruiter communication, application tracking and professional follow-ups. We research real requirements; we never promise guaranteed employment or interviews.',
  highlights: marketingHighlights,
  faqs: p6MarketingFaqs('planning engineers, schedulers and project-controls professionals'),
  useCasesSection: {
    title: 'What Candidate Marketing Covers',
    cases: [
      'Target-job identification and employer/recruiter research',
      'Country- and city-specific application targeting',
      'Professional CV optimization and LinkedIn positioning',
      'Recruiter communication and job-alert setup',
      'Application tracking and professional follow-ups',
      'Interview coordination handoff into interview coaching',
    ],
  },
  relatedLinks: relatedLinks({
    geoLinks: [USA_LINK, KSA_LINK],
    techLinks: [P6_JOB_HUB_LINK, P6_HUB_LINK],
    problemLink: PROFILE_HUB_LINK,
    proxyLink: SCHEDULED_HUB_LINK,
    additionalLinks: [PC_MASTER_HUB_LINK, INTERVIEW_HUB_LINK, ROLES_HUB_LINK, EXISTING.candidateMarketing],
  }),
});

export const getScheduledHub: LandingPageConfig = p6Page({
  slug: 'project-controls-get-interview-scheduled',
  title: 'Get Planning & Project Controls Interviews Scheduled | Proxy Tech Support',
  description:
    'Get planning and project-controls interviews scheduled — combined profile engineering, candidate marketing and recruiter outreach to generate planning-engineer, scheduler and project-controls interview calls.',
  keywords: [
    'get project controls interview scheduled', 'planning engineer interview calls', 'get scheduler interviews',
    'project controls job search support', 'planning engineer get interviews',
  ],
  h1: 'Get Planning & Project Controls Interviews Scheduled',
  tagline:
    'The top of the funnel — combined profile engineering, candidate marketing and recruiter outreach designed to generate real planning-engineer, scheduler and project-controls interview calls.',
  heroEyebrow: 'Get Scheduled Hub',
  painIntro:
    'Great Primavera P6 skills are worthless if no one calls. This service combines an engineered profile with active candidate marketing to actually get planning and project-controls interviews on your calendar.',
  heroVariant:
    'We start from your genuine experience, position it for your target roles and markets, then run targeted applications and recruiter outreach to the employers hiring planners in your sector and region. Once interviews come in, we hand straight off to Primavera P6 proxy interview support so you convert them — a connected funnel from profile to offer.',
  highlights: marketingHighlights,
  faqs: p6MarketingFaqs('planning and project-controls candidates'),
  useCasesSection: {
    title: 'How We Get You Interviews',
    cases: [
      'Profile engineering around genuine Primavera P6 and EVM experience',
      'Target-role and market identification',
      'Targeted applications and recruiter/employer outreach',
      'Job-alert setup and application tracking',
      'Professional follow-ups and interview coordination',
      'Handoff into proxy interview support to convert the calls',
    ],
  },
  relatedLinks: relatedLinks({
    geoLinks: [USA_LINK, UAE_LINK],
    techLinks: [P6_JOB_HUB_LINK, P6_HUB_LINK],
    problemLink: MARKETING_HUB_LINK,
    proxyLink: INTERVIEW_HUB_LINK,
    additionalLinks: [PC_MASTER_HUB_LINK, PROFILE_HUB_LINK, EXISTING.getScheduled, EXISTING.candidateMarketing],
  }),
});

export const primaveraHubPages: LandingPageConfig[] = [
  projectControlsMasterHub,
  primaveraP6Hub,
  primaveraP6JobSupportHub,
  planningEngineerHub,
  projectSchedulerHub,
  constructionSchedulingHub,
  softwareDirectoryHub,
  rolesDirectoryHub,
  countriesDirectoryHub,
  citiesDirectoryHub,
  industriesDirectoryHub,
  knowledgeBaseHub,
  interviewHub,
  trainingHub,
  aiProjectControlsHub,
  profileEngineeringHub,
  candidateMarketingHub,
  getScheduledHub,
];

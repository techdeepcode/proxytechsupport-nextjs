import type {
  LandingPageConfig,
  LandingHighlight,
  LandingFaqItem,
  LandingRelatedLink,
  LandingRelatedLinks,
} from '../landing-pages';

/**
 * Shared building blocks for the additive Primavera P6 + Project Controls + Planning
 * Engineering global authority cluster. Mirrors the Kubernetes / AWS / Azure cluster
 * approach: category highlight sets + context-aware FAQ generators + thin page builders
 * that fill canonical + lastmod + default geo/timezone so each page object stays compact
 * while remaining unique (unique title, H1, intro, use cases, FAQs, and internal links).
 *
 * Positioning: "Real-time proxy job support, proxy interview assistance and career services
 * for Oracle Primavera P6, Oracle Primavera Cloud, planning engineering, project scheduling
 * and project controls professionals worldwide" — NOT a single Primavera P6 overview page.
 * The cluster spans commercial hubs, software, professional roles, countries, cities,
 * industries, technical knowledge, AI-powered project controls, training and interview
 * resources, all cross-linked into one connected graph under the Primavera P6 & Project
 * Controls master hub.
 *
 * Technical content reflects the verified ecosystem state through December 2026:
 *  - Oracle Primavera P6 Professional 26 and Primavera P6 EPPM 26 (release line "26.x"),
 *    plus Oracle Primavera Cloud (OPC). We never assert a specific sub-release version or
 *    a capability we have not verified against Oracle documentation.
 *  - The wider planning/controls tool landscape: Microsoft Project, Asta Powerproject
 *    (Elecosoft), Deltek Acumen Fuse/Risk, Deltek Open Plan, Deltek Cobra, Bentley
 *    SYNCHRO 4D, Autodesk Navisworks, InEight, Safran Risk, SAP PS, EcoSys, Power BI.
 *  - Methodology: CPM, DCMA 14-point assessment, Earned Value Management, Schedule Risk
 *    Analysis (Monte Carlo), forensic/delay analysis, 4D/5D BIM, Advanced Work Packaging.
 *
 * Service positioning is accurate and authorized: real-time technical job support,
 * authorized project mentoring, interview coaching and mock interviews, profile engineering,
 * candidate marketing and get-interview-scheduled assistance. We never advertise
 * impersonation, concealed participation in employer assessments, fabricated experience,
 * guaranteed jobs or guaranteed interviews. Hiring decisions are made solely by employers.
 *
 * NOTHING here renders on its own — these are data-only helpers consumed by the batch files
 * under data/primavera/*.ts and surfaced through data/primavera/index.ts.
 */

export const BASE_URL = 'https://proxytechsupport.com';
export const LASTMOD = '2026-12-04T12:00:00.000Z';

// ─── Category highlight sets ────────────────────────────────────────────────

export const jobSupportHighlights: LandingHighlight[] = [
  {
    title: 'Real-Time Primavera P6 & Project Controls Job Support',
    description:
      'Live expert help during your working hours — WBS and activity coding, CPM logic and critical path, baselines and schedule updates, resource and cost loading, EVM analysis, DCMA schedule quality reviews, XER/XML processing and Power BI reporting on your real project so you always hit your deadlines.',
  },
  {
    title: 'Schedule Recovery & Delivery Support',
    description:
      'Firefighting for schedule emergencies — negative float and open-end cleanup, out-of-sequence progress, failing schedule health checks, recovery and acceleration scenarios, late-running baselines, and progress/variance reporting due before a client submission — with a senior planner on the call.',
  },
  {
    title: 'Interview, Profile & Candidate Marketing',
    description:
      'Primavera P6 and planning-engineer proxy interview assistance, profile engineering and candidate marketing for Planning Engineer, Project Scheduler, Project Controls Engineer, Data Centre Scheduler and EPC Planning roles — real-time interview guidance, recruiter-ready profiles and profile visibility.',
  },
];

export const techHighlights: LandingHighlight[] = [
  {
    title: 'Real Project Support',
    description:
      'Hands-on help on your actual schedule and project-controls deliverables — building and maintaining the Primavera P6 schedule, configuring enterprise data, debugging logic and calculation issues, and preparing reports during your working hours, not generic tutorials.',
  },
  {
    title: 'Schedule & Data Troubleshooting',
    description:
      'Root-cause fixes for live problems — broken logic, constraints forcing dates, negative float, corrupt or mismatched XER imports, resource/cost loading errors, calendar issues, and reports that do not reconcile — resolved with a project-controls expert reading your schedule on the call.',
  },
  {
    title: 'Interview & Profile Support',
    description:
      'Primavera P6 and project-controls interview questions covered end-to-end plus profile positioning so you can both keep your current project on track and land the next role.',
  },
];

export const roleHighlights: LandingHighlight[] = [
  {
    title: 'Role-Specific Planning & Controls Support',
    description:
      'Daily live support mapped to your exact responsibilities — the real scheduling, progress, cost, risk and reporting deliverables, the software, and the stakeholders your role owns on live projects.',
  },
  {
    title: 'Delivery & Submission Backup',
    description:
      'A senior planner or project-controls engineer beside you during schedule submissions, monthly reporting cycles, claims windows and high-pressure delivery so you never face a deadline or a difficult schedule review alone.',
  },
  {
    title: 'Interview & Positioning',
    description:
      'Role-targeted proxy interview support, interview coaching and profile engineering to move into and up within planning, scheduling and project-controls roles.',
  },
];

export const interviewHighlights: LandingHighlight[] = [
  {
    title: 'Live Primavera P6 & Planning Interview Guidance',
    description:
      'Discreet real-time expert support during your live interview — CPM and float, baseline and variance, WBS and activity coding, resource/cost loading, EVM, schedule risk analysis, DCMA checks, and scenario-based scheduling questions calibrated to the exact role and seniority.',
  },
  {
    title: 'Technical Exercise & Scenario Coverage',
    description:
      'Practical interview coverage — hand-calculating a forward/backward pass, diagnosing negative float, building a short WBS and logic network, reading an S-curve, and walking through a delay or recovery scenario the way interviewers actually ask it.',
  },
  {
    title: 'Get Interviews Scheduled',
    description:
      'Profile engineering, recruiter keyword targeting and candidate marketing so you actually get planning-engineer, scheduler and project-controls interview calls in the first place.',
  },
];

export const marketingHighlights: LandingHighlight[] = [
  {
    title: 'Planning & Controls Profile Positioning',
    description:
      'Resume and LinkedIn engineered around the exact keywords planning and project-controls recruiters search for — Primavera P6, Oracle Primavera Cloud, CPM, EVM, DCMA, schedule risk, resource/cost loading, EPC, data centre and industry-specific experience — using your truthful, demonstrable experience.',
  },
  {
    title: 'Candidate Marketing & Outreach',
    description:
      'Active application support and recruiter outreach so your planning-engineer or project-controls profile reaches hiring managers and agencies instead of sitting unseen in an ATS.',
  },
  {
    title: 'Interview Pipeline Support',
    description:
      'Once calls start coming, we back you with Primavera P6 proxy interview assistance and real-time job support to convert offers and keep the role.',
  },
];

// ─── New-cluster hub anchor links (created in this cluster) ────────────────────

export const PC_MASTER_HUB_LINK: LandingRelatedLink = { label: 'Primavera P6 & Project Controls hub', href: '/project-controls-proxy-support/' };
export const P6_HUB_LINK: LandingRelatedLink = { label: 'Primavera P6 proxy support hub', href: '/primavera-p6-proxy-support/' };
export const P6_JOB_HUB_LINK: LandingRelatedLink = { label: 'Primavera P6 proxy job support', href: '/primavera-p6-proxy-job-support/' };
export const PLANNING_ENGINEER_HUB_LINK: LandingRelatedLink = { label: 'Planning Engineer proxy support', href: '/planning-engineer-proxy-support/' };
export const PROJECT_SCHEDULER_HUB_LINK: LandingRelatedLink = { label: 'Project Scheduler proxy support', href: '/project-scheduler-proxy-support/' };
export const CONSTRUCTION_SCHEDULING_HUB_LINK: LandingRelatedLink = { label: 'Construction Scheduling proxy support', href: '/construction-scheduling-proxy-support/' };

export const SOFTWARE_HUB_LINK: LandingRelatedLink = { label: 'Planning & controls software directory', href: '/project-controls-software-job-support/' };
export const ROLES_HUB_LINK: LandingRelatedLink = { label: 'Planning & controls roles directory', href: '/project-controls-roles-job-support/' };
export const COUNTRIES_HUB_LINK: LandingRelatedLink = { label: 'Planning & controls by country', href: '/project-controls-proxy-support-countries/' };
export const CITIES_HUB_LINK: LandingRelatedLink = { label: 'Planning & controls by city', href: '/project-controls-proxy-support-cities/' };
export const INDUSTRIES_HUB_LINK: LandingRelatedLink = { label: 'Planning & controls by industry', href: '/project-controls-industries-job-support/' };
export const KNOWLEDGE_HUB_LINK: LandingRelatedLink = { label: 'Primavera P6 technical knowledge base', href: '/primavera-p6-technical-knowledge-base/' };
export const INTERVIEW_HUB_LINK: LandingRelatedLink = { label: 'Primavera P6 & planning interview hub', href: '/primavera-p6-interview-proxy-support/' };
export const TRAINING_HUB_LINK: LandingRelatedLink = { label: 'Primavera P6 & project controls training', href: '/primavera-p6-training-job-support/' };
export const AI_HUB_LINK: LandingRelatedLink = { label: 'AI-powered project controls', href: '/ai-project-controls-job-support/' };
export const PROFILE_HUB_LINK: LandingRelatedLink = { label: 'Project controls profile engineering', href: '/project-controls-profile-engineering/' };
export const MARKETING_HUB_LINK: LandingRelatedLink = { label: 'Project controls candidate marketing', href: '/project-controls-candidate-marketing/' };
export const SCHEDULED_HUB_LINK: LandingRelatedLink = { label: 'Get planning interviews scheduled', href: '/project-controls-get-interview-scheduled/' };

// Software spoke anchors (created in software-pages.ts) — reused across the cluster.
export const P6_PRO_LINK: LandingRelatedLink = { label: 'Primavera P6 Professional support', href: '/primavera-p6-professional-job-support/' };
export const P6_EPPM_LINK: LandingRelatedLink = { label: 'Primavera P6 EPPM support', href: '/primavera-p6-eppm-proxy-job-support/' };
export const OPC_LINK: LandingRelatedLink = { label: 'Oracle Primavera Cloud support', href: '/oracle-primavera-cloud-proxy-job-support/' };
export const UNIFIER_LINK: LandingRelatedLink = { label: 'Primavera Unifier support', href: '/primavera-unifier-job-support/' };
export const MSPROJECT_LINK: LandingRelatedLink = { label: 'Microsoft Project support', href: '/microsoft-project-job-support/' };
export const ASTA_LINK: LandingRelatedLink = { label: 'Asta Powerproject support', href: '/asta-powerproject-job-support/' };
export const ACUMEN_LINK: LandingRelatedLink = { label: 'Deltek Acumen Fuse support', href: '/deltek-acumen-fuse-job-support/' };
export const SYNCHRO_LINK: LandingRelatedLink = { label: 'Bentley SYNCHRO 4D support', href: '/synchro-4d-job-support/' };
export const POWERBI_LINK: LandingRelatedLink = { label: 'Power BI project controls support', href: '/power-bi-project-controls-job-support/' };

// Industry spoke anchors (created in industry-pages.ts) — reused across the cluster.
export const DATACENTRE_INDUSTRY_LINK: LandingRelatedLink = { label: 'Data centre scheduling', href: '/data-center-scheduling-job-support/' };
export const EPC_INDUSTRY_LINK: LandingRelatedLink = { label: 'EPC project scheduling', href: '/epc-project-scheduling-job-support/' };
export const OILGAS_INDUSTRY_LINK: LandingRelatedLink = { label: 'Oil & gas project planning', href: '/oil-gas-project-planning-job-support/' };

// Role spoke anchors (created in role-pages.ts) — reused across the cluster.
export const PLANNING_ENGINEER_ROLE_LINK: LandingRelatedLink = { label: 'Planning Engineer job support', href: '/planning-engineer-proxy-job-support/' };
export const PROJECT_SCHEDULER_ROLE_LINK: LandingRelatedLink = { label: 'Project Scheduler job support', href: '/project-scheduler-proxy-job-support/' };
export const PC_ENGINEER_ROLE_LINK: LandingRelatedLink = { label: 'Project Controls Engineer job support', href: '/project-controls-engineer-proxy-job-support/' };
export const DATACENTRE_SCHEDULER_ROLE_LINK: LandingRelatedLink = { label: 'Data Centre Scheduler job support', href: '/data-center-scheduler-proxy-job-support/' };

// Country spoke anchors (created in country-pages.ts) — reused across the cluster.
export const USA_LINK: LandingRelatedLink = { label: 'USA Primavera P6 job support', href: '/usa-primavera-p6-proxy-job-support/' };
export const UK_LINK: LandingRelatedLink = { label: 'UK Primavera P6 job support', href: '/uk-primavera-p6-proxy-job-support/' };
export const KSA_LINK: LandingRelatedLink = { label: 'Saudi Arabia planning engineer support', href: '/saudi-arabia-primavera-p6-proxy-job-support/' };
export const UAE_LINK: LandingRelatedLink = { label: 'UAE planning engineer support', href: '/uae-primavera-p6-proxy-job-support/' };

/** Existing, already-live site routes (verified real) — cross-link, never duplicate. */
export const EXISTING = {
  p6InterviewArticle: { label: 'Primavera P6 scheduler interview questions', href: '/interviews/2026-06-22-primavera-p6-scheduler-interview-questions-critical-path-baseline-wbs/' } as LandingRelatedLink,
  proxyInterviewSupport: { label: 'Proxy interview support', href: '/proxy-interview-support/' } as LandingRelatedLink,
  proxyJobSupport: { label: 'Proxy job support', href: '/proxy-job-support/' } as LandingRelatedLink,
  getScheduled: { label: 'Get interview scheduled', href: '/get-interview-scheduled/' } as LandingRelatedLink,
  candidateMarketing: { label: 'Job application & candidate marketing', href: '/job-application-candidate-marketing/' } as LandingRelatedLink,
  production: { label: 'Production issue support', href: '/production-issue-support/' } as LandingRelatedLink,
  struggling: { label: 'Struggling in your IT job?', href: '/struggling-in-job-developer-help/' } as LandingRelatedLink,
  interviewQuestions: { label: 'Interview questions library', href: '/interview-questions/' } as LandingRelatedLink,
  knowledgeBase: { label: 'Knowledge base', href: '/knowledge-base/' } as LandingRelatedLink,
  jobSupportUSA: { label: 'IT job support USA', href: '/job-support-usa/' } as LandingRelatedLink,
  jobSupportUK: { label: 'IT job support UK', href: '/job-support-uk/' } as LandingRelatedLink,
  blog: { label: 'Read developer support articles', href: '/blog/' } as LandingRelatedLink,
};

// ─── FAQ generators (context-aware — each produces materially distinct copy) ─

/** Job-support style FAQs for Primavera P6 / planning / controls service / software / role pages. */
export function p6JobFaqs(entity: string, focus: string): LandingFaqItem[] {
  return [
    {
      question: `What ${entity} proxy job support do you provide?`,
      answer: `We provide real-time, confidential ${entity} proxy job support. Our in-house planning and project-controls engineers join your working hours and help with ${focus}. That includes building and maintaining the Primavera P6 schedule (WBS, activity coding, logic, calendars, constraints), baselines and schedule updates, critical-path and float analysis, resource and cost loading, Earned Value Management, DCMA 14-point schedule quality checks, XER/XML handling, and progress and variance reporting. Same-day start is available and every engagement is handled with full professional discretion.`,
    },
    {
      question: 'Can you help with an urgent schedule submission or recovery?',
      answer:
        'Yes. Schedule recovery is a core strength. We help with negative float and open-end cleanup, out-of-sequence progress, constraints forcing unrealistic dates, failing schedule health checks before a client review, late baselines, recovery and acceleration scenarios, and monthly progress/variance reports that must reconcile — usually within the same working session, with a senior planner reading your actual schedule on the call.',
    },
    {
      question: 'Which planning and project-controls tools do you cover?',
      answer:
        'Oracle Primavera P6 Professional and P6 EPPM (release 26), Oracle Primavera Cloud, Primavera Unifier, Microsoft Project, Asta Powerproject, Deltek Acumen Fuse and Acumen Risk, Deltek Open Plan and Cobra, Bentley SYNCHRO 4D, Autodesk Navisworks, Safran Risk, InEight, SAP PS, EcoSys, and Power BI / Excel project-controls reporting — plus Python and SQL automation for XER processing and schedule health checks.',
    },
    {
      question: 'Is the support confidential and authorized?',
      answer:
        'Absolutely. All support is completely confidential — we never share client or employer information with any third party, and NDAs are available on request. We provide authorized technical assistance and mentoring on your own project work; we do not impersonate you in employer assessments, fabricate experience, or guarantee any employment outcome. Hiring and project decisions remain entirely yours and your employer’s.',
    },
    {
      question: 'How quickly can I get started?',
      answer:
        'In most cases the same day you contact us. We maintain an in-house team of planning engineers and project-controls specialists — no sub-contracting. Reach out on WhatsApp and we will match you with the right expert for your software, industry, and situation immediately.',
    },
  ];
}

/** Technology/software-page FAQs. `tech` = the product; `usage` = one-line real usage. */
export function p6TechFaqs(tech: string, usage: string): LandingFaqItem[] {
  return [
    {
      question: `What kind of ${tech} job support do you provide?`,
      answer: `We provide hands-on, real-time ${tech} job support on your actual project. ${usage} Our experts help with configuration, schedule and data setup, logic and calculation debugging, integrations, reporting, performance, and the specific deliverables due in your sprint or reporting cycle — during your working hours, same-day. We work on your real schedule, not generic tutorials.`,
    },
    {
      question: `What are the common problems you resolve in ${tech}?`,
      answer: `Typical ${tech} issues we resolve include broken or missing logic, constraints forcing dates, negative float, calendar mismatches, resource and cost loading errors, baseline and update problems, XER/XML import corruption and version mismatches, slow or failing calculations, and reports that do not reconcile with the schedule. We find the root cause in your data, then apply a durable fix and explain it so it does not recur.`,
    },
    {
      question: `Do you cover ${tech} interview questions?`,
      answer: `Yes. We provide ${tech} proxy interview support — real-time expert help on fundamentals, configuration, methodology, scenario-based scheduling problems, and practical exercises — during your live interview, calibrated to the exact role, seniority, and company format. Mock interviews and technical exercise practice are available beforehand.`,
    },
    {
      question: `Can you help if I just joined a project using ${tech}?`,
      answer: `Yes. Onboarding onto an unfamiliar ${tech} environment and an inherited schedule is one of the most common reasons people reach out. We help you understand the existing EPS/WBS structure, coding, calendars and reporting setup, get productive fast, deliver your first updates confidently, and avoid the mistakes that get flagged in schedule reviews and progress meetings.`,
    },
    {
      question: 'How do I get started and is it confidential?',
      answer:
        'Contact us on WhatsApp with your software, the problem, and your timeline. We assign the right expert — usually same-day. Every engagement is fully confidential, authorized, and NDAs are available on request.',
    },
  ];
}

/** Evergreen technical-knowledge-page FAQs. `topic` = the concept; `summary` = one-line what-it-is. */
export function p6KnowledgeFaqs(topic: string, summary: string): LandingFaqItem[] {
  return [
    {
      question: `What is ${topic} in project controls?`,
      answer: `${summary} This page explains how it works in practice on Primavera P6 and real projects — with the calculation, workflow, or method set out step by step so you can apply it on your own schedule.`,
    },
    {
      question: `Why does ${topic} matter on a real project schedule?`,
      answer: `${topic} directly affects how reliably a schedule forecasts completion, how defensible it is in a schedule review or claim, and how well it supports progress, cost and risk reporting. Getting it wrong is one of the most common reasons schedules fail DCMA checks or lose credibility with clients — which is exactly where our real-time support and mentoring help.`,
    },
    {
      question: `Can you help me apply ${topic} on my live Primavera P6 schedule?`,
      answer: `Yes. Beyond this explanation, our planning and project-controls engineers can work ${topic} with you directly on your real schedule — during your working hours, same-day, and confidentially — whether as one-off help or ongoing proxy job support.`,
    },
    {
      question: `Do interviewers ask about ${topic}?`,
      answer: `Frequently. ${topic} is a common planning-engineer, scheduler and project-controls interview topic, often as a scenario or a hand-calculation. We cover it in our Primavera P6 and planning interview coaching and provide real-time proxy interview support for live technical rounds.`,
    },
    {
      question: 'Is this a guide or a support service?',
      answer:
        'Both. The page is a genuine technical resource you can use on its own. If you would rather have a senior planner apply it with you on your actual project or interview — that service is available same-day, confidentially, and on authorized terms.',
    },
  ];
}

/** Interview-page FAQs. `entity` = role/software interview context. */
export function p6InterviewFaqs(entity: string): LandingFaqItem[] {
  return [
    {
      question: `What ${entity} interview support do you provide?`,
      answer: `We provide real-time, discreet proxy interview support for ${entity} interviews. Our in-house planning and project-controls experts join your live session and guide you through CPM and float, baseline and variance, WBS and activity coding, resource and cost loading, Earned Value Management, schedule risk analysis, DCMA quality checks, and the scenario-based and hand-calculation questions interviewers actually ask — calibrated to the exact role, seniority and company.`,
    },
    {
      question: 'What interview formats and stages do you support?',
      answer:
        'All of them — recruiter screening, technical screening, hiring-manager and panel interviews, practical Primavera P6 software exercises, schedule-scenario walkthroughs, and final client or senior-leadership rounds. Whether it is a consultancy, an EPC contractor, a data-centre developer or an owner/operator, we align to the exact format and seniority level.',
    },
    {
      question: 'What topics and exercises are covered?',
      answer:
        'Forward/backward pass and float by hand, critical vs longest path, diagnosing and fixing negative float, building a short WBS and logic network, reading S-curves and histograms, baseline variance analysis, resource and cost loading, EVM (PV/EV/AC, CPI/SPI, EAC), Monte Carlo schedule risk, delay and recovery scenarios, and industry-specific sequences such as data-centre commissioning or EPC mechanical completion.',
    },
    {
      question: 'Is proxy interview support confidential?',
      answer:
        'Yes. Every session is fully confidential. We never disclose candidate identities, employer names or interview details, and support is delivered discreetly, calibrated to your interview format. We provide preparation and real-time guidance; we do not guarantee interview selection or employment — hiring decisions are made solely by employers.',
    },
    {
      question: 'How do I get started?',
      answer:
        'Message us on WhatsApp with your interview date, the role, the company/format, and likely topics. We assign the right planning or project-controls expert and run a pre-interview alignment session so guidance matches your genuine background and experience level.',
    },
  ];
}

/** Candidate-marketing / profile / get-scheduled FAQs. */
export function p6MarketingFaqs(entity: string): LandingFaqItem[] {
  return [
    {
      question: `How do you help ${entity} get more interview calls?`,
      answer: `We help ${entity} get interview calls through profile engineering, recruiter keyword targeting, LinkedIn positioning and candidate marketing. We rebuild your resume and LinkedIn around the exact terms planning and project-controls recruiters search for — Primavera P6, Oracle Primavera Cloud, CPM, EVM, DCMA, schedule risk, resource/cost loading, EPC, data centre and industry experience — using your truthful, demonstrable work, then support active applications and outreach to hiring managers and staffing firms.`,
    },
    {
      question: 'Why is my planning / project-controls resume getting no calls?',
      answer:
        'Usually a keyword and positioning mismatch: the resume reads like a generic engineer or site profile, buries the Primavera P6 / EVM / risk impact, and misses the terms recruiters and ATS filters screen for. We diagnose the gaps and rebuild the profile so it surfaces in searches and passes ATS screening for the planning, scheduling and project-controls roles you want — without inventing experience you do not have.',
    },
    {
      question: 'What profiles do you support?',
      answer:
        'Planning Engineer, Senior Planning Engineer, Project Scheduler, Project Controls Engineer/Specialist/Manager, Construction Scheduler, Data Centre Scheduler, EPC/Civil/MEP Planning Engineer, Cost Control Engineer, Delay Analyst, and Primavera consultants — at every level from transitioning-in to senior/lead/manager.',
    },
    {
      question: 'Do you help with contract and permanent roles?',
      answer:
        'Yes. We support both contract and permanent searches and understand the planning and project-controls hiring landscape across consultancies, EPC contractors, construction firms, data-centre developers, owner/operators and government programmes — positioning your profile accordingly for each market.',
    },
    {
      question: 'How soon will I see results?',
      answer:
        'Profile changes and outreach can begin the same day. Most candidates start seeing recruiter activity within one to two weeks of profile optimization and targeted outreach, depending on the current market, location and specialization. We never promise guaranteed interviews or jobs.',
    },
  ];
}

/** Country-page FAQs. `country` = market; `tz` = timezone/business-hours note. */
export function p6CountryFaqs(country: string, tz: string): LandingFaqItem[] {
  return [
    {
      question: `What Primavera P6 and project-controls support do you provide in ${country}?`,
      answer: `We provide two complementary services for planning and project-controls professionals in ${country}. First, real-time proxy job support — our in-house planners join your working hours and help with Primavera P6 scheduling, updates, EVM, risk and reporting on your live project. Second, proxy interview assistance and career services — interview coaching, profile engineering and candidate marketing for planning-engineer, scheduler and project-controls roles in ${country}. We align to local terminology, software expectations and reporting standards.`,
    },
    {
      question: `Which industries and projects do you cover in ${country}?`,
      answer: `We support the project types that actually drive planning and controls hiring in ${country} — data centres, EPC and energy, oil & gas and LNG, construction and infrastructure, rail and metro, pharmaceutical and semiconductor facilities, mining and power — matching the software and methodology each sector expects.`,
    },
    {
      question: `What hours do you work for ${country} clients?`,
      answer: `We align with ${tz} business hours and are also available for urgent schedule submissions and reporting deadlines. Whether you need early support before a progress meeting, interview guidance during a scheduled round, or late help before a client submission, we work to your timezone.`,
    },
    {
      question: 'Is the service confidential and authorized?',
      answer:
        'Yes. All sessions are confidential, NDAs are available on request, and we provide authorized technical assistance and mentoring on your own project work. We do not impersonate candidates in employer assessments, fabricate experience or qualifications, or guarantee interviews or jobs.',
    },
    {
      question: 'How do I get started?',
      answer:
        'Message us on WhatsApp with your software, role, project type and the challenge you are facing. We assign the right planning or project-controls expert for your market — usually the same day.',
    },
  ];
}

/** City-page FAQs. `city` = city; `country` = parent country; `focus` = local industry emphasis. */
export function p6CityFaqs(city: string, country: string, focus: string): LandingFaqItem[] {
  return [
    {
      question: `Do you provide Primavera P6 and planning support for ${city}?`,
      answer: `Yes. We provide real-time Primavera P6, planning-engineer and project-controls proxy job support, proxy interview assistance and career services for professionals working on ${city} projects. ${focus} We align with ${city} working hours and the software and reporting standards local employers expect.`,
    },
    {
      question: `What kinds of projects and employers hire planners in ${city}?`,
      answer: `${focus} We map our support to those real project types and the planning, scheduling and project-controls roles they create, rather than generic location-swapped content.`,
    },
    {
      question: `Can you help with a live ${city} schedule emergency or submission?`,
      answer: `Yes. Negative float, failing schedule health checks, late baselines, out-of-sequence progress and monthly reporting that must reconcile are exactly what we handle on-call — with a senior planner reading your actual schedule during ${city} business hours, same-day.`,
    },
    {
      question: 'Is support confidential and authorized?',
      answer:
        'Yes. Every engagement is confidential, NDAs are available on request, and we provide authorized technical assistance and mentoring. We do not create fake local offices, impersonate candidates in assessments, or guarantee interviews or employment.',
    },
    {
      question: 'How do I get started?',
      answer: `Message us on WhatsApp with your ${city} project, software and the challenge you are facing. We match you with the right planning or project-controls expert, usually the same day.`,
    },
  ];
}

// ─── Thin config builders ─────────────────────────────────────────────────────

const DEFAULT_GEO_LINE =
  'Real-time Primavera P6, planning-engineer and project-controls support for professionals across the USA, Canada, UK, Ireland, Germany, Netherlands, Saudi Arabia, UAE, Qatar, Australia, Singapore, and worldwide.';
const DEFAULT_TZ_NOTE =
  'Available across US, Canada, UK, European, Gulf, Australian, and Asia-Pacific business hours — and on-call for urgent schedule submissions and reporting deadlines.';

export const DEFAULT_BOTTOM_CTA_HEADING =
  'Need Real-Time Primavera P6 Support or Interview Help Right Now?';
export const DEFAULT_BOTTOM_CTA_BODY =
  'In-house planning engineers and project-controls specialists available same-day — schedule support, recovery and reporting help, live interview guidance, or profile positioning. Talk to Proxy Tech Support on WhatsApp now.';

type P6PageInput = Omit<LandingPageConfig, 'canonical' | 'lastmod' | 'geoLine' | 'timezoneNote' | 'bottomCTAHeading' | 'bottomCTABody'> & {
  canonical?: string;
  lastmod?: string;
  geoLine?: string;
  timezoneNote?: string;
  bottomCTAHeading?: string;
  bottomCTABody?: string;
};

/**
 * Fill canonical (from slug) + lastmod + default geo/timezone + default bottom CTA so the
 * batch files stay compact. Any field can still be overridden per page.
 */
export function p6Page(cfg: P6PageInput): LandingPageConfig {
  return {
    ...cfg,
    geoLine: cfg.geoLine ?? DEFAULT_GEO_LINE,
    timezoneNote: cfg.timezoneNote ?? DEFAULT_TZ_NOTE,
    bottomCTAHeading: cfg.bottomCTAHeading ?? DEFAULT_BOTTOM_CTA_HEADING,
    bottomCTABody: cfg.bottomCTABody ?? DEFAULT_BOTTOM_CTA_BODY,
    canonical: cfg.canonical ?? `${BASE_URL}/${cfg.slug}/`,
    lastmod: cfg.lastmod ?? LASTMOD,
  };
}

/** Convenience for the common related-links shape used across the cluster. Seeds blogLink. */
export function relatedLinks(input: {
  geoLinks: LandingRelatedLink[];
  techLinks: LandingRelatedLink[];
  problemLink: LandingRelatedLink;
  proxyLink: LandingRelatedLink;
  blogLink?: LandingRelatedLink;
  additionalLinks?: LandingRelatedLink[];
}): LandingRelatedLinks {
  return {
    blogLink: EXISTING.blog,
    ...input,
  };
}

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
  PROJECT_SCHEDULER_INTERVIEW_LINK,
  PC_ENGINEER_INTERVIEW_LINK,
  TECH_EXERCISES_LINK,
  SCENARIO_QUESTIONS_LINK,
} from './interview-shared';

/**
 * Additive role-level INTERVIEW proxy support pages for the Primavera P6 / project-controls
 * cluster. Extends interview coverage to professional roles beyond the six that already have
 * interview pages (planning engineer, project scheduler, project controls engineer, data centre
 * scheduler, EPC planning engineer, cost control engineer). Interview intent only.
 */

type RoleDef = {
  slug: string;
  role: string;             // entity used in FAQs
  title: string;
  h1: string;
  tagline: string;
  painIntro: string;
  heroVariant: string;
  cases: string[];
  keywords: string[];
  jobHref?: string;         // existing Job Support role page to cross-link (if present)
  jobLabel?: string;
};

const ROLE_DEFS: RoleDef[] = [
  {
    slug: 'senior-planning-engineer-interview-proxy-support',
    role: 'Senior Planning Engineer',
    title: 'Senior Planning Engineer Interview Proxy Support | Proxy Tech Support',
    h1: 'Senior Planning Engineer Interview Proxy Support',
    tagline:
      'Real-time interview support and mock interviews for Senior Planning Engineer roles — tested on leadership of the schedule, defending the critical path to clients, and mentoring juniors, not just mechanics.',
    painIntro:
      'Senior planning interviews go beyond buttons: they probe how you own a schedule end to end, defend it in a review, and lead a planning function. We prepare you for that level.',
    heroVariant:
      'We prepare you for senior planning-engineer interviews — baseline strategy, critical-path defence, schedule recovery leadership, EVM and risk ownership, client/stakeholder management, and mentoring — with mock interviews and discreet real-time guidance calibrated to the seniority.',
    cases: [
      'Owning and defending the critical path in a client review',
      'Baseline strategy and re-baseline judgement',
      'Leading schedule recovery and acceleration decisions',
      'EVM, risk and reporting ownership',
      'Stakeholder management and planning-team leadership',
      'Scenario and judgement questions at senior level',
    ],
    keywords: ['senior planning engineer interview proxy support', 'senior planning engineer interview questions', 'lead planner interview support', 'senior scheduler interview primavera p6'],
    jobHref: '/planning-engineer-proxy-job-support/', jobLabel: 'Planning Engineer job support',
  },
  {
    slug: 'project-controls-manager-interview-proxy-support',
    role: 'Project Controls Manager',
    title: 'Project Controls Manager Interview Proxy Support | Proxy Tech Support',
    h1: 'Project Controls Manager Interview Proxy Support',
    tagline:
      'Real-time interview support and mock interviews for Project Controls Manager and Programme Controls Manager roles — integrated schedule + cost + risk leadership, governance and team management.',
    painIntro:
      'Controls-manager interviews test leadership of the whole controls function — integrated cost and schedule, governance, forecasting and people — not hands-on tool skills alone.',
    heroVariant:
      'We prepare you for project-controls-manager interviews — integrated schedule/cost/EVM/risk leadership, change and trend management, governance and assurance, forecasting defensibility, and leading a controls team — with mock interviews and discreet real-time guidance.',
    cases: [
      'Integrated schedule + cost + risk leadership',
      'Governance, assurance and controls-maturity questions',
      'Change, trend and contingency management',
      'EAC/forecast defensibility and reporting to executives',
      'Leading and resourcing a controls team',
      'Programme-level scenario and judgement questions',
    ],
    keywords: ['project controls manager interview proxy support', 'project controls manager interview questions', 'programme controls manager interview', 'controls lead interview support'],
    jobHref: '/project-controls-manager-job-support/', jobLabel: 'Project Controls Manager job support',
  },
  {
    slug: 'integrated-master-scheduler-interview-proxy-support',
    role: 'Integrated Master Scheduler',
    title: 'Integrated Master Scheduler (IMS) Interview Proxy Support | Proxy Tech Support',
    h1: 'Integrated Master Scheduler (IMS) Interview Proxy Support',
    tagline:
      'Real-time interview support and mock interviews for Integrated Master Scheduler roles — IMS construction, DCMA 14-point quality, EVM integration and critical-path analysis for government and defence-style programmes.',
    painIntro:
      'IMS interviews, common in US federal, defence and aerospace programmes, go deep on schedule quality metrics, EVMS integration and vertical/horizontal traceability. We prepare you precisely.',
    heroVariant:
      'We prepare you for integrated-master-scheduler interviews — building and maintaining an IMS, DCMA 14-point assessment, CPLI/BEI, EVMS integration, and critical-path and risk analysis — with mock interviews and discreet real-time guidance aligned to programme expectations.',
    cases: [
      'IMS construction and vertical/horizontal traceability',
      'DCMA 14-point assessment, CPLI and BEI questions',
      'EVMS integration and the IMS–cost relationship',
      'Critical-path and schedule-margin analysis',
      'Schedule risk and the SRA relationship',
      'Government/defence programme scenario questions',
    ],
    keywords: ['integrated master scheduler interview proxy support', 'ims interview questions', 'dcma scheduler interview', 'evms scheduler interview support'],
    jobHref: '/project-scheduler-proxy-job-support/', jobLabel: 'Project Scheduler job support',
  },
  {
    slug: 'forensic-delay-analyst-interview-proxy-support',
    role: 'Forensic Delay Analyst',
    title: 'Forensic Delay Analyst Interview Proxy Support | Proxy Tech Support',
    h1: 'Forensic Delay Analyst & Delay Claims Interview Proxy Support',
    tagline:
      'Real-time interview support and mock interviews for Forensic Scheduler, Delay Analyst and Delay Claims Consultant roles — delay-analysis methodologies, concurrency and extension-of-time reasoning.',
    painIntro:
      'Delay-analyst interviews test methodology depth and defensibility: which method for which records, concurrency, and how to build an extension-of-time position that survives scrutiny.',
    heroVariant:
      'We prepare you for forensic/delay interviews — time impact analysis, windows/watershed, as-planned vs as-built, collapsed as-built, concurrency, and extension-of-time and disruption reasoning aligned to recognised delay protocols — with mock interviews and discreet real-time guidance.',
    cases: [
      'Choosing the right method for the available records',
      'Time impact analysis and windows/watershed',
      'As-planned vs as-built and collapsed as-built reasoning',
      'Concurrency and its effect on entitlement',
      'Extension-of-time and disruption questions',
      'Protocol-aware judgement and defensibility scenarios',
    ],
    keywords: ['forensic delay analyst interview proxy support', 'delay analyst interview questions', 'delay claims consultant interview', 'forensic scheduler interview support'],
    jobHref: '/delay-analyst-forensic-scheduler-job-support/', jobLabel: 'Delay Analyst & Forensic Scheduler job support',
  },
  {
    slug: 'primavera-p6-administrator-interview-proxy-support',
    role: 'Primavera P6 Administrator',
    title: 'Primavera P6 Administrator Interview Proxy Support | Proxy Tech Support',
    h1: 'Primavera P6 Administrator Interview Proxy Support',
    tagline:
      'Real-time interview support and mock interviews for Primavera P6 Administrator and EPPM admin roles — enterprise data, security, configuration, database administration and integrations.',
    painIntro:
      'P6 Administrator interviews are technical and infrastructure-focused: EPS/OBS and security, global configuration, database administration and integrations — a different skill set from scheduling.',
    heroVariant:
      'We prepare you for Primavera P6 Administrator interviews — EPPM architecture, EPS/OBS and security profiles, global/enterprise data, admin preferences, database administration, and integrations (XER/XML, API, Gateway) — with mock interviews and discreet real-time guidance.',
    cases: [
      'EPPM architecture and enterprise data setup',
      'OBS and security-profile design questions',
      'Global/admin preferences and configuration',
      'Database administration and performance topics',
      'Integrations: XER/XML, API, Primavera Gateway',
      'Troubleshooting and governance scenarios',
    ],
    keywords: ['primavera p6 administrator interview proxy support', 'p6 admin interview questions', 'eppm administrator interview', 'primavera p6 configuration interview'],
    jobHref: '/primavera-p6-administrator-job-support/', jobLabel: 'Primavera P6 Administrator job support',
  },
  {
    slug: 'construction-planner-interview-proxy-support',
    role: 'Construction Planner',
    title: 'Construction Planner Interview Proxy Support | Proxy Tech Support',
    h1: 'Construction Planner & Scheduler Interview Proxy Support',
    tagline:
      'Real-time interview support and mock interviews for Construction Planner and Construction Scheduler roles — buildable logic, look-aheads, sequencing and site-driven delivery.',
    painIntro:
      'Construction-planner interviews focus on buildability and site reality: sequencing, look-aheads, short-interval planning and progress — not just theoretical CPM.',
    heroVariant:
      'We prepare you for construction-planner interviews — buildable logic and sequencing, phasing and logistics, look-ahead and short-interval planning, progress measurement, and recovery — with mock interviews and discreet real-time guidance.',
    cases: [
      'Buildable logic and realistic construction sequencing',
      'Phasing, logistics and site-constraint scenarios',
      'Look-ahead and short-interval (Last Planner) questions',
      'Progress measurement and reporting topics',
      'Schedule recovery on a live site',
      'Primavera P6 and/or Asta Powerproject exercises',
    ],
    keywords: ['construction planner interview proxy support', 'construction scheduler interview questions', 'construction planning interview support', 'site planner interview primavera p6'],
    jobHref: '/construction-scheduling-proxy-support/', jobLabel: 'Construction Scheduling proxy support',
  },
  {
    slug: 'commissioning-scheduler-interview-proxy-support',
    role: 'Commissioning Scheduler',
    title: 'Commissioning Scheduler Interview Proxy Support | Proxy Tech Support',
    h1: 'Commissioning & Startup Scheduler Interview Proxy Support',
    tagline:
      'Real-time interview support and mock interviews for Commissioning Scheduler and startup-planning roles — systems completion, Level 1–5 commissioning, IST and the handover sequence.',
    painIntro:
      'Commissioning-scheduler interviews test the back end of projects: systems/subsystems completion, commissioning levels, IST and the construction-to-operations handover — a specialised sequence.',
    heroVariant:
      'We prepare you for commissioning-scheduler interviews — systems completion and subsystem breakdown, Level 1–5 commissioning, integrated systems testing (IST), turnover packages and the handover sequence (common on data centres, pharma and process plants) — with mock interviews and discreet real-time guidance.',
    cases: [
      'Systems/subsystems completion and turnover logic',
      'Level 1–5 commissioning sequence questions',
      'Integrated systems testing (IST) scheduling',
      'Construction-to-commissioning handover topics',
      'Data-centre / pharma / process commissioning scenarios',
      'Primavera P6 commissioning-schedule exercises',
    ],
    keywords: ['commissioning scheduler interview proxy support', 'commissioning scheduler interview questions', 'systems completion scheduler interview', 'ist scheduler interview support'],
    jobHref: '/commissioning-scheduler-job-support/', jobLabel: 'Commissioning Scheduler job support',
  },
  {
    slug: 'mep-planning-engineer-interview-proxy-support',
    role: 'MEP Planning Engineer',
    title: 'MEP Planning Engineer Interview Proxy Support | Proxy Tech Support',
    h1: 'MEP Planning Engineer Interview Proxy Support',
    tagline:
      'Real-time interview support and mock interviews for MEP Planning Engineer roles — mechanical, electrical and plumbing sequencing, coordination and commissioning interfaces.',
    painIntro:
      'MEP-planning interviews probe the discipline that drives data-centre, pharma and commercial programmes: MEP sequencing, coordination with structure, and the run-in to commissioning.',
    heroVariant:
      'We prepare you for MEP-planning-engineer interviews — MEP installation sequencing, coordination with structure and fabric, long-lead plant and switchgear, and the handover into commissioning — with mock interviews and discreet real-time guidance.',
    cases: [
      'MEP installation sequencing and coordination',
      'Long-lead plant, switchgear and generator topics',
      'Interface with structure, fabric and fit-out',
      'Run-in to commissioning and systems completion',
      'Data-centre / pharma / commercial MEP scenarios',
      'Primavera P6 MEP-schedule exercises',
    ],
    keywords: ['mep planning engineer interview proxy support', 'mep scheduler interview questions', 'mep planner interview support', 'electrical mechanical planner interview'],
    jobHref: '/mep-planning-engineer-proxy-job-support/', jobLabel: 'MEP Planning Engineer job support',
  },
  {
    slug: 'civil-planning-engineer-interview-proxy-support',
    role: 'Civil Planning Engineer',
    title: 'Civil Planning Engineer Interview Proxy Support | Proxy Tech Support',
    h1: 'Civil Planning Engineer Interview Proxy Support',
    tagline:
      'Real-time interview support and mock interviews for Civil Planning Engineer roles — earthworks, structures, infrastructure sequencing and weather/consent-driven delivery.',
    painIntro:
      'Civil-planning interviews focus on groundworks-to-structures sequencing, infrastructure delivery, and the weather, consent and access constraints that dominate civil programmes.',
    heroVariant:
      'We prepare you for civil-planning-engineer interviews — earthworks and structures sequencing, roads/rail/bridges/tunnels delivery, temporary works and access, and weather/consent constraints — with mock interviews and discreet real-time guidance.',
    cases: [
      'Earthworks-to-structures sequencing scenarios',
      'Roads, rail, bridges and tunnels delivery topics',
      'Temporary works, access and logistics questions',
      'Weather-window and consent-constraint scheduling',
      'Progress measurement on civil works',
      'Primavera P6 and/or Asta civil-schedule exercises',
    ],
    keywords: ['civil planning engineer interview proxy support', 'civil scheduler interview questions', 'infrastructure planner interview support', 'civil engineering planner interview'],
    jobHref: '/civil-planning-engineer-proxy-job-support/', jobLabel: 'Civil Planning Engineer job support',
  },
  {
    slug: 'primavera-technical-consultant-interview-proxy-support',
    role: 'Primavera Technical Consultant',
    title: 'Primavera Technical Consultant Interview Proxy Support | Proxy Tech Support',
    h1: 'Primavera Technical / Functional Consultant Interview Proxy Support',
    tagline:
      'Real-time interview support and mock interviews for Primavera Technical and Functional Consultant roles — implementation, configuration, integration and client-facing delivery across P6 EPPM, OPC and Unifier.',
    painIntro:
      'Consultant interviews test both the product depth (P6 EPPM, Oracle Primavera Cloud, Unifier) and client-facing implementation skills — requirements, configuration, integration and rollout.',
    heroVariant:
      'We prepare you for Primavera consultant interviews — P6 EPPM / OPC / Unifier implementation and configuration, data migration, integrations (API, Gateway, databases), and client-facing requirements and rollout — with mock interviews and discreet real-time guidance.',
    cases: [
      'P6 EPPM / OPC / Unifier implementation and configuration',
      'Requirements gathering and solution design',
      'Data migration and cutover questions',
      'Integrations: API, Gateway, database topics',
      'Client-facing rollout and training scenarios',
      'Product-depth and troubleshooting questions',
    ],
    keywords: ['primavera technical consultant interview proxy support', 'primavera consultant interview questions', 'oracle primavera cloud consultant interview', 'primavera functional consultant interview'],
    jobHref: '/primavera-technical-consultant-job-support/', jobLabel: 'Primavera Technical Consultant job support',
  },
];

function roleInterviewPage(d: RoleDef): LandingPageConfig {
  const additional: LandingRelatedLink[] = [PC_MASTER_HUB_LINK, KNOWLEDGE_HUB_LINK, TECH_EXERCISES_LINK, SCENARIO_QUESTIONS_LINK];
  if (d.jobHref && d.jobLabel) additional.push({ label: d.jobLabel, href: d.jobHref });
  return interviewPage({
    slug: d.slug,
    title: d.title,
    description:
      `${d.role} interview proxy support — real-time interview guidance and mock interviews calibrated to the ${d.role} role, its technical competencies and seniority. Authorized preparation and coaching only; no impersonation and no guaranteed selection.`,
    keywords: d.keywords,
    h1: d.h1,
    tagline: d.tagline,
    painIntro: d.painIntro,
    heroVariant: d.heroVariant,
    faqs: p6InterviewFaqs(d.role),
    useCasesTitle: `${d.role} Interviews — What We Prepare You For`,
    cases: d.cases,
    proxyTitle: `${d.role} Mock Interviews & Live Guidance`,
    proxyIntro:
      `We calibrate a mock interview to the ${d.role} role and seniority, then provide discreet real-time guidance during your live round — always authorized coaching, never impersonation or covert assessment participation.`,
    proxyPoints: [
      `Mock interviews calibrated to the ${d.role} role and level`,
      'Live, discreet guidance on technical and scenario questions',
      'Primavera P6 practical-exercise preparation',
      'Confidential, authorized, no guaranteed-outcome promises',
    ],
    relatedLinks: relatedLinks({
      geoLinks: [PLANNING_ENGINEER_INTERVIEW_LINK, PROJECT_SCHEDULER_INTERVIEW_LINK],
      techLinks: [P6_SCHEDULER_INTERVIEW_LINK, PC_ENGINEER_INTERVIEW_LINK],
      problemLink: INTERVIEW_HUB_LINK,
      proxyLink: EXISTING.proxyInterviewSupport,
      additionalLinks: additional,
    }),
  });
}

export const primaveraInterviewRolePages: LandingPageConfig[] = ROLE_DEFS.map(roleInterviewPage);

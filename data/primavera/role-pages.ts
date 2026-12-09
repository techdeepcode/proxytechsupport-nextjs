import type { LandingPageConfig, LandingRelatedLink } from '../landing-pages';
import {
  p6Page,
  relatedLinks,
  roleHighlights,
  p6JobFaqs,
  EXISTING,
  PC_MASTER_HUB_LINK,
  P6_JOB_HUB_LINK,
  ROLES_HUB_LINK,
  INTERVIEW_HUB_LINK,
  PROFILE_HUB_LINK,
  MARKETING_HUB_LINK,
  SCHEDULED_HUB_LINK,
  KNOWLEDGE_HUB_LINK,
  DATACENTRE_INDUSTRY_LINK,
  EPC_INDUSTRY_LINK,
  OILGAS_INDUSTRY_LINK,
  P6_PRO_LINK,
  OPC_LINK,
  POWERBI_LINK,
  ACUMEN_LINK,
  USA_LINK,
  UK_LINK,
  KSA_LINK,
  UAE_LINK,
} from './shared';

/**
 * Professional role cluster. Each page explains the real responsibilities, workflows, software
 * and interview scenarios of a planning / scheduling / project-controls role, then connects to
 * job support, interview coaching, profile engineering and candidate marketing. Closely related
 * titles are consolidated rather than duplicated (e.g. Senior variants are covered within the
 * base role page unless the market treats them as a genuinely distinct search intent).
 */

function rolePage(cfg: {
  slug: string;
  role: string;
  title: string;
  description: string;
  keywords: string[];
  h1: string;
  tagline: string;
  painIntro: string;
  heroVariant: string;
  owns: string[];
  focus: string;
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
    heroEyebrow: `${cfg.role} Support`,
    painIntro: cfg.painIntro,
    heroVariant: cfg.heroVariant,
    highlights: roleHighlights,
    faqs: p6JobFaqs(cfg.role, cfg.focus),
    useCasesSection: { title: `What a ${cfg.role} Owns — and Where We Help`, cases: cfg.owns },
    proxySection: {
      title: `${cfg.role} Interview & Candidate Marketing`,
      intro: `Whether you are moving into or up within a ${cfg.role} role, we support both live proxy interview assistance and candidate marketing so the calls come in and you convert them — built on your genuine experience.`,
      points: [
        `Live, discreet guidance during ${cfg.role} technical and panel interviews`,
        'Practical P6 exercises and scenario practice tuned to the role',
        'Profile engineering around the exact keywords recruiters and ATS filters screen for',
        'Active candidate marketing and recruiter outreach to build a real interview pipeline',
      ],
    },
    relatedLinks: relatedLinks({
      geoLinks: cfg.geoLinks ?? [USA_LINK, UK_LINK],
      techLinks: cfg.techLinks,
      problemLink: ROLES_HUB_LINK,
      proxyLink: INTERVIEW_HUB_LINK,
      additionalLinks: [PC_MASTER_HUB_LINK, PROFILE_HUB_LINK, MARKETING_HUB_LINK, SCHEDULED_HUB_LINK, ...(cfg.extra ?? [])],
    }),
  });
}

export const planningEngineerRole = rolePage({
  slug: 'planning-engineer-proxy-job-support',
  role: 'Planning Engineer',
  title: 'Planning Engineer Proxy Job Support | Primavera P6 | Proxy Tech Support',
  description:
    'Planning Engineer proxy job support — real-time Primavera P6 scheduling, look-ahead and progress help, manpower histograms, delay and variance analysis and client reporting, plus proxy interview assistance.',
  keywords: [
    'planning engineer proxy job support', 'planning engineer job support', 'senior planning engineer support',
    'planning engineer primavera p6', 'planning engineer progress reporting', 'planning engineer interview',
  ],
  h1: 'Planning Engineer Proxy Job Support',
  tagline:
    'Real-time support for planning engineers — Primavera P6 baseline, look-ahead and progress schedules, manpower histograms, delay and variance analysis, and client reporting on live construction and EPC projects.',
  painIntro:
    'As a planning engineer you carry the schedule for the whole project team, and the questions come fast in progress meetings and reviews. We work the real deliverables with you — same-day, confidentially.',
  heroVariant:
    'The planning-engineer role is central in the Gulf, UK and EPC/energy markets. We support the full scope — baseline and Level 3/4 schedules, weekly look-aheads, weekly/monthly progress and manpower histograms, delay notifications and recovery, and the client/management reports that define the job.',
  owns: [
    'Baseline, Level 3/4 and weekly look-ahead schedules in Primavera P6',
    'Weekly and monthly progress measurement and manpower histograms',
    'Delay notifications, variance analysis and recovery planning',
    'Client and management progress reports and dashboards',
    'Interface scheduling across civil, mechanical, electrical and commissioning',
    'Preparing for planning-engineer and senior planning-engineer interviews',
  ],
  focus: 'Primavera P6 baseline, look-ahead and progress schedules, manpower histograms, delay and variance analysis, and client progress reporting',
  geoLinks: [KSA_LINK, UAE_LINK],
  techLinks: [P6_PRO_LINK, OPC_LINK],
  extra: [EPC_INDUSTRY_LINK, KNOWLEDGE_HUB_LINK],
});

export const projectSchedulerRole = rolePage({
  slug: 'project-scheduler-proxy-job-support',
  role: 'Project Scheduler',
  title: 'Project Scheduler Proxy Job Support | Primavera P6 | Proxy Tech Support',
  description:
    'Project Scheduler proxy job support — real-time Primavera P6 integrated master schedule development and maintenance, DCMA quality, EVM integration and reporting, plus proxy interview assistance.',
  keywords: [
    'project scheduler proxy job support', 'project scheduler job support', 'integrated master scheduler support',
    'p6 scheduler support', 'project scheduler dcma', 'project scheduler interview',
  ],
  h1: 'Project Scheduler Proxy Job Support',
  tagline:
    'Real-time support for project schedulers and integrated master schedulers — Primavera P6 IMS development and maintenance, DCMA schedule quality, EVM integration and reporting.',
  painIntro:
    'In North America the title is Project Scheduler or Integrated Master Scheduler, and the bar is clean logic and defensible updates. We support the work and the scenario-heavy interviews.',
  heroVariant:
    'Project schedulers own schedule integrity across its life — baseline, updates, change and close-out — often across multiple projects. We help with Primavera P6 (and Microsoft Project where required), DCMA quality, schedule-cost integration and the scenario interviews that define scheduler hiring.',
  owns: [
    'Integrated master schedule (IMS) development and maintenance',
    'Schedule quality against DCMA 14-point assessment',
    'Baseline management, change incorporation and re-baselining',
    'Schedule-cost integration and EVM reporting',
    'Variance analysis, critical-path reporting and look-aheads',
    'Scenario-based scheduler interviews for US and Canadian employers',
  ],
  focus: 'integrated master schedule development and maintenance, DCMA schedule quality analysis, EVM integration, and critical-path and variance reporting',
  geoLinks: [USA_LINK, UK_LINK],
  techLinks: [P6_PRO_LINK, ACUMEN_LINK],
  extra: [KNOWLEDGE_HUB_LINK],
});

export const projectControlsEngineerRole = rolePage({
  slug: 'project-controls-engineer-proxy-job-support',
  role: 'Project Controls Engineer',
  title: 'Project Controls Engineer Proxy Job Support | Proxy Tech Support',
  description:
    'Project Controls Engineer proxy job support — real-time help across schedule, cost, EVM, risk and reporting on Primavera P6 projects, plus proxy interview assistance for controls engineer and specialist roles.',
  keywords: [
    'project controls engineer proxy job support', 'project controls engineer support', 'project controls specialist support',
    'controls engineer primavera p6', 'cost and schedule controls', 'project controls engineer interview',
  ],
  h1: 'Project Controls Engineer Proxy Job Support',
  tagline:
    'Real-time support for project controls engineers and specialists — the combined schedule, cost, EVM, risk and reporting scope that defines the controls role across EPC, energy and infrastructure.',
  painIntro:
    'Project controls engineers sit at the intersection of schedule and cost, and are expected to make both reconcile and forecast. We support the full controls scope on your live project.',
  heroVariant:
    'Project controls engineers own schedule and cost performance together — baselines and updates, cost loading and EVM, risk, change control, and the integrated reporting management relies on. We support all of it in Primavera P6 (plus Cobra/EcoSys where used) and prepare you for controls-engineer interviews.',
  owns: [
    'Schedule development, updates and critical-path analysis',
    'Cost loading, budgets, commitments and forecasting',
    'Earned Value Management — PV/EV/AC, CPI/SPI, EAC',
    'Change control and trend management',
    'Schedule risk analysis and contingency',
    'Integrated schedule-and-cost reporting for management',
  ],
  focus: 'integrated schedule and cost control, EVM analysis, schedule risk, change control, and management reporting',
  geoLinks: [USA_LINK, KSA_LINK],
  techLinks: [P6_PRO_LINK, POWERBI_LINK],
  extra: [OILGAS_INDUSTRY_LINK, KNOWLEDGE_HUB_LINK],
});

export const dataCentreSchedulerRole = rolePage({
  slug: 'data-center-scheduler-proxy-job-support',
  role: 'Data Centre Scheduler',
  title: 'Data Centre Scheduler Proxy Job Support | Mission-Critical | Proxy Tech Support',
  description:
    'Data Centre Scheduler proxy job support — real-time Primavera P6 help for hyperscale and colocation builds: long-lead equipment, MEP, commissioning and integrated systems testing, plus proxy interview assistance.',
  keywords: [
    'data center scheduler proxy job support', 'data centre scheduler support', 'mission critical scheduler',
    'hyperscale data center schedule', 'data center commissioning schedule', 'data center scheduler interview',
  ],
  h1: 'Data Centre Scheduler Proxy Job Support',
  tagline:
    'Real-time support for data centre and mission-critical schedulers — Primavera P6 schedules for hyperscale and colocation builds, long-lead equipment, MEP installation, commissioning and integrated systems testing.',
  painIntro:
    'AI data centre construction is the hottest scheduling market in 2026, and its sequences are unforgiving — long-lead switchgear and generators, dense MEP, and a commissioning/IST critical path. We support it directly.',
  heroVariant:
    'Data centre schedules hinge on long-lead electrical and mechanical equipment procurement, MEP installation density, and a commissioning sequence (L1–L5 / IST) that usually drives the finish. We help you build and defend P6 schedules for hyperscale and colocation projects and prepare for mission-critical scheduler interviews.',
  owns: [
    'Hyperscale and colocation build schedules in Primavera P6',
    'Long-lead equipment procurement (switchgear, generators, chillers, UPS)',
    'MEP installation sequencing and coordination',
    'Commissioning levels (L1–L5) and integrated systems testing (IST)',
    'Facility handover and client milestone management',
    'Mission-critical / data-centre scheduler interviews',
  ],
  focus: 'hyperscale and colocation build schedules, long-lead equipment procurement, MEP sequencing, and commissioning / integrated systems testing',
  geoLinks: [USA_LINK, UK_LINK],
  techLinks: [P6_PRO_LINK, OPC_LINK],
  extra: [DATACENTRE_INDUSTRY_LINK, KNOWLEDGE_HUB_LINK],
});

export const epcPlanningEngineerRole = rolePage({
  slug: 'epc-planning-engineer-proxy-job-support',
  role: 'EPC Planning Engineer',
  title: 'EPC Planning Engineer Proxy Job Support | Proxy Tech Support',
  description:
    'EPC Planning Engineer proxy job support — real-time Primavera P6 help across engineering, procurement and construction phases, mechanical completion and commissioning, plus proxy interview assistance.',
  keywords: [
    'epc planning engineer proxy job support', 'epc planning engineer support', 'epc scheduler support',
    'engineering procurement construction schedule', 'mechanical completion schedule', 'epc planning interview',
  ],
  h1: 'EPC Planning Engineer Proxy Job Support',
  tagline:
    'Real-time support for EPC planning engineers — Primavera P6 schedules spanning engineering, procurement and construction, with vendor documents, fabrication, mechanical completion and commissioning on the critical path.',
  painIntro:
    'EPC schedules are long, integrated and front-loaded with engineering and procurement risk. We help you build and maintain P6 schedules that connect engineering deliverables, long-lead procurement and construction into one defensible plan.',
  heroVariant:
    'EPC planning engineers own the end-to-end schedule: engineering deliverables and IFC drawings, vendor documents and long-lead procurement, fabrication and logistics, construction, and the mechanical-completion/pre-commissioning/commissioning sequence that drives handover. We support all of it and prepare you for EPC planning interviews.',
  owns: [
    'Integrated engineering, procurement and construction schedules',
    'Engineering deliverables and IFC drawing tracking',
    'Vendor documents and long-lead procurement',
    'Fabrication, logistics and construction sequencing',
    'Mechanical completion, pre-commissioning and commissioning',
    'EPC planning-engineer interviews for contractors and owners',
  ],
  focus: 'integrated engineering-procurement-construction schedules, long-lead procurement, and mechanical completion / commissioning sequencing',
  geoLinks: [KSA_LINK, UAE_LINK],
  techLinks: [P6_PRO_LINK, OPC_LINK],
  extra: [EPC_INDUSTRY_LINK, OILGAS_INDUSTRY_LINK],
});

export const mepPlanningEngineerRole = rolePage({
  slug: 'mep-planning-engineer-proxy-job-support',
  role: 'MEP Planning Engineer',
  title: 'MEP Planning Engineer Proxy Job Support | Proxy Tech Support',
  description:
    'MEP Planning Engineer proxy job support — real-time Primavera P6 help for mechanical, electrical and plumbing installation sequencing, testing and commissioning on buildings and data centres, plus interview assistance.',
  keywords: [
    'mep planning engineer proxy job support', 'mep planning engineer support', 'mep scheduler',
    'mep installation sequence', 'mep commissioning schedule', 'mep planning interview',
  ],
  h1: 'MEP Planning Engineer Proxy Job Support',
  tagline:
    'Real-time support for MEP planning engineers — Primavera P6 schedules for mechanical, electrical and plumbing installation, testing and commissioning on buildings, data centres and industrial facilities.',
  painIntro:
    'MEP is where building and data-centre schedules get dense and interdependent. Rough-in, cabling, equipment, testing and commissioning have to interleave with structure and fit-out. We help you sequence it realistically.',
  heroVariant:
    'MEP planning engineers own the installation and commissioning sequence for mechanical, electrical and plumbing systems — coordinating with structure and architecture, managing equipment deliveries, and driving the testing and commissioning path that often controls completion. We support it in P6 and prepare you for MEP planning interviews.',
  owns: [
    'MEP installation sequencing coordinated with structure and fit-out',
    'Equipment delivery and long-lead coordination',
    'Rough-in, cabling, containment and termination sequences',
    'Testing, pre-commissioning and commissioning',
    'Interface management with civil and architectural works',
    'MEP planning-engineer interviews',
  ],
  focus: 'MEP installation sequencing, equipment coordination, and testing/commissioning schedules on buildings, data centres and industrial facilities',
  geoLinks: [UAE_LINK, UK_LINK],
  techLinks: [P6_PRO_LINK, DATACENTRE_INDUSTRY_LINK],
});

export const civilPlanningEngineerRole = rolePage({
  slug: 'civil-planning-engineer-proxy-job-support',
  role: 'Civil Planning Engineer',
  title: 'Civil Planning Engineer Proxy Job Support | Proxy Tech Support',
  description:
    'Civil Planning Engineer proxy job support — real-time Primavera P6 help for earthworks, structures, roads and civil infrastructure sequencing and progress, plus proxy interview assistance.',
  keywords: [
    'civil planning engineer proxy job support', 'civil planning engineer support', 'civil scheduler',
    'earthworks structures schedule', 'civil infrastructure planning', 'civil planning interview',
  ],
  h1: 'Civil Planning Engineer Proxy Job Support',
  tagline:
    'Real-time support for civil planning engineers — Primavera P6 schedules for earthworks, foundations, structures, roads and civil infrastructure, with quantity-driven progress and weather allowances.',
  painIntro:
    'Civil works set the early critical path on most projects — and they are quantity-driven and weather-sensitive. We help you build realistic civil schedules and measure progress that reconciles with quantities installed.',
  heroVariant:
    'Civil planning engineers own earthworks, foundations, concrete structures, roads, drainage and civil infrastructure sequencing — with production-rate durations, quantity-based progress, and weather/seasonal allowances. We support it in P6 and prepare you for civil planning interviews.',
  owns: [
    'Earthworks, foundations and structures sequencing',
    'Production-rate durations and quantity-based progress',
    'Roads, drainage and civil infrastructure',
    'Weather and seasonal schedule allowances',
    'Interface with structural, MEP and architectural works',
    'Civil planning-engineer interviews',
  ],
  focus: 'earthworks, structures and civil infrastructure sequencing, production-rate durations and quantity-based progress measurement',
  geoLinks: [KSA_LINK, UK_LINK],
  techLinks: [P6_PRO_LINK, EPC_INDUSTRY_LINK],
});

export const costControlEngineerRole = rolePage({
  slug: 'cost-control-engineer-proxy-job-support',
  role: 'Cost Control Engineer',
  title: 'Cost Control Engineer Proxy Job Support | Proxy Tech Support',
  description:
    'Cost Control Engineer proxy job support — real-time help with budgets, commitments, forecasting, EVM and cost reporting integrated with Primavera P6, plus proxy interview assistance.',
  keywords: [
    'cost control engineer proxy job support', 'cost control engineer support', 'cost engineer support',
    'cost controller primavera', 'evm cost forecasting', 'cost control engineer interview',
  ],
  h1: 'Cost Control Engineer Proxy Job Support',
  tagline:
    'Real-time support for cost control engineers and cost engineers — budgets, commitments, actuals, forecasting, EVM and cost reporting integrated with the Primavera P6 schedule.',
  painIntro:
    'Cost control engineers keep the budget honest — tracking commitments and actuals, forecasting at completion, and tying cost back to schedule. We support the full cost-controls scope on your live project.',
  heroVariant:
    'Cost control engineers own budgets and the cost breakdown structure, commitments and actuals, trend and change management, EVM and EAC forecasting, and cash-flow and cost reporting — integrated with the P6 schedule (and Cobra/EcoSys where used). We support it and prepare you for cost-controls interviews.',
  owns: [
    'Budgets and cost breakdown structure (CBS)',
    'Commitments, actuals and accruals tracking',
    'Trend and change management',
    'EVM and estimate-at-completion (EAC) forecasting',
    'Cash-flow and cost reporting',
    'Cost control engineer interviews',
  ],
  focus: 'budgets and CBS, commitments and actuals, EVM and EAC forecasting, and cost reporting integrated with the P6 schedule',
  geoLinks: [UAE_LINK, USA_LINK],
  techLinks: [POWERBI_LINK, P6_PRO_LINK],
  extra: [KNOWLEDGE_HUB_LINK],
});

export const delayAnalystRole = rolePage({
  slug: 'delay-analyst-forensic-scheduler-job-support',
  role: 'Delay Analyst & Forensic Scheduler',
  title: 'Delay Analyst & Forensic Scheduler Job Support | Proxy Tech Support',
  description:
    'Delay Analyst and Forensic Scheduler job support — real-time help with time impact analysis, windows analysis, as-planned vs as-built, concurrency and extension-of-time claims in Primavera P6, plus interview assistance.',
  keywords: [
    'delay analyst job support', 'forensic scheduler support', 'time impact analysis',
    'windows analysis delay', 'as planned as built', 'extension of time claim', 'delay analyst interview',
  ],
  h1: 'Delay Analyst & Forensic Scheduler Job Support',
  tagline:
    'Real-time support for delay analysts and forensic schedulers — time impact analysis, windows analysis, as-planned vs as-built, concurrency and extension-of-time claims built on Primavera P6 schedules.',
  painIntro:
    'Forensic delay work has to withstand scrutiny from the other side. The method, the baseline choice and the records all matter. We help you build delay analyses that stand up.',
  heroVariant:
    'Delay analysts and forensic schedulers own the analysis behind extension-of-time and disruption claims — time impact analysis (TIA), windows/watershed analysis, impacted as-planned, collapsed as-built, concurrency assessment, and the documentation that supports it. We support the P6 work and the methodology, and prepare you for forensic interviews.',
  owns: [
    'Time impact analysis (TIA) of delay events',
    'Windows / watershed analysis across the project',
    'As-planned vs as-built and impacted as-planned',
    'Collapsed as-built (but-for) analysis',
    'Concurrent delay assessment',
    'Extension-of-time and disruption claim support',
  ],
  focus: 'time impact analysis, windows analysis, as-planned vs as-built, concurrency, and extension-of-time claim preparation in Primavera P6',
  geoLinks: [UK_LINK, UAE_LINK],
  techLinks: [P6_PRO_LINK, KNOWLEDGE_HUB_LINK],
});

export const shutdownPlannerRole = rolePage({
  slug: 'shutdown-turnaround-planner-job-support',
  role: 'Shutdown & Turnaround Planner',
  title: 'Shutdown & Turnaround Planner Job Support | Proxy Tech Support',
  description:
    'Shutdown & Turnaround Planner job support — real-time Primavera P6 help for STO/TAR planning: work-list build-up, critical path, resource leveling, shift planning and daily execution tracking, plus interview assistance.',
  keywords: [
    'shutdown planner job support', 'turnaround planner support', 'sto tar planning',
    'maintenance shutdown schedule', 'turnaround primavera p6', 'shutdown planner interview',
  ],
  h1: 'Shutdown & Turnaround Planner Job Support',
  tagline:
    'Real-time support for shutdown and turnaround (STO/TAR) planners — Primavera P6 work-list build-up, tight critical paths, resource leveling, shift planning and daily execution tracking.',
  painIntro:
    'Turnarounds compress months of work into days under intense cost and safety pressure. The schedule is the execution plan. We help you build and run P6 shutdown schedules that hold up in the field.',
  heroVariant:
    'Shutdown/turnaround planners own the work-list build-up, the very tight critical path, resource and manpower leveling across shifts, and daily/shift progress tracking during execution. We support STO/TAR planning in P6 for refineries, petrochemical, power and industrial plants, and prepare you for turnaround planning interviews.',
  owns: [
    'Work-list build-up and scope freeze into the schedule',
    'Tight critical-path and near-critical management',
    'Resource and manpower leveling across shifts',
    'Shift planning and 24/7 execution sequencing',
    'Daily/shift progress tracking and look-aheads',
    'Shutdown / turnaround planner interviews',
  ],
  focus: 'turnaround work-list build-up, critical-path management, shift-based resource leveling and daily execution tracking in Primavera P6',
  geoLinks: [KSA_LINK, UAE_LINK],
  techLinks: [P6_PRO_LINK, OILGAS_INDUSTRY_LINK],
});

export const commissioningSchedulerRole = rolePage({
  slug: 'commissioning-scheduler-job-support',
  role: 'Commissioning Scheduler',
  title: 'Commissioning Scheduler Job Support | Proxy Tech Support',
  description:
    'Commissioning Scheduler job support — real-time Primavera P6 help for system-based commissioning, pre-commissioning, IST and CQV sequencing on data centres, EPC and pharma, plus interview assistance.',
  keywords: [
    'commissioning scheduler job support', 'commissioning schedule support', 'system based commissioning',
    'pre-commissioning ist schedule', 'cqv commissioning schedule', 'commissioning scheduler interview',
  ],
  h1: 'Commissioning Scheduler Job Support',
  tagline:
    'Real-time support for commissioning schedulers — Primavera P6 system-based commissioning, pre-commissioning, integrated systems testing and CQV sequencing where commissioning drives completion.',
  painIntro:
    'On data centres, EPC plants and pharma facilities, commissioning usually sits on the critical path to handover — and it has to be sequenced by system, not by area. We help you build commissioning schedules that reflect that.',
  heroVariant:
    'Commissioning schedulers own the transition from construction to operation — reorganising the schedule around systems and subsystems, sequencing pre-commissioning, commissioning, integrated systems testing (IST) and, in pharma, commissioning-qualification-validation (CQV). We support it in P6 and prepare you for commissioning scheduler interviews.',
  owns: [
    'System/subsystem-based schedule reorganisation',
    'Pre-commissioning and commissioning sequencing',
    'Integrated systems testing (IST) on data centres',
    'CQV sequencing on pharma/life-sciences facilities',
    'Construction-to-commissioning handover management',
    'Commissioning scheduler interviews',
  ],
  focus: 'system-based commissioning sequencing, pre-commissioning, integrated systems testing and CQV in Primavera P6',
  geoLinks: [USA_LINK, UK_LINK],
  techLinks: [P6_PRO_LINK, DATACENTRE_INDUSTRY_LINK],
});

export const primaveraAdminRole = rolePage({
  slug: 'primavera-p6-administrator-job-support',
  role: 'Primavera P6 Administrator',
  title: 'Primavera P6 Administrator Job Support | Proxy Tech Support',
  description:
    'Primavera P6 Administrator job support — real-time help with P6 EPPM installation, configuration, security, database administration, users and global data governance, plus proxy interview assistance.',
  keywords: [
    'primavera p6 administrator job support', 'p6 admin support', 'primavera eppm administration',
    'p6 database administration', 'p6 security configuration', 'primavera administrator interview',
  ],
  h1: 'Primavera P6 Administrator Job Support',
  tagline:
    'Real-time support for Primavera P6 administrators — P6 EPPM configuration, user and project security, database administration, global data governance and system health.',
  painIntro:
    'The P6 administrator keeps the enterprise instance healthy — security, global data, users and performance. Mistakes here affect every planner. We support admins configuring and maintaining P6 EPPM.',
  heroVariant:
    'Primavera P6 administrators own EPPM configuration and security (users, roles, OBS, project profiles), global data and coding standards, database administration and performance, and the governance that keeps the enterprise instance consistent. We support these tasks and prepare you for P6 administrator interviews.',
  owns: [
    'P6 EPPM configuration and application settings',
    'User, role, OBS and project security',
    'Global data, codes and calendar standards',
    'Database administration and performance',
    'Backups, upgrades and environment management',
    'Primavera P6 administrator interviews',
  ],
  focus: 'P6 EPPM configuration, security, database administration and global data governance',
  geoLinks: [USA_LINK, UK_LINK],
  techLinks: [P6_PRO_LINK, OPC_LINK],
});

export const primaveraConsultantRole = rolePage({
  slug: 'primavera-technical-consultant-job-support',
  role: 'Primavera Technical Consultant',
  title: 'Primavera Technical Consultant Job Support | Proxy Tech Support',
  description:
    'Primavera Technical Consultant job support — real-time help with Primavera P6 / Unifier / Primavera Cloud implementation, configuration, integration and migration for clients, plus proxy interview assistance.',
  keywords: [
    'primavera technical consultant job support', 'primavera consultant support', 'oracle primavera consultant',
    'primavera implementation support', 'primavera cloud consultant', 'primavera consultant interview',
  ],
  h1: 'Primavera Technical Consultant Job Support',
  tagline:
    'Real-time support for Primavera technical and functional consultants — implementation, configuration, integration and migration across Primavera P6, Unifier and Oracle Primavera Cloud for client engagements.',
  painIntro:
    'Primavera consultants are expected to configure, integrate and migrate the whole stack for clients — often under tight engagement timelines. We back you on the technical delivery and the client-facing interviews.',
  heroVariant:
    'Primavera technical/functional consultants own client implementations — P6 EPPM and Primavera Cloud configuration, Unifier business processes, integrations via Gateway, and migrations between versions and to the cloud. We support the delivery work and prepare you for consulting interviews and client technical rounds.',
  owns: [
    'P6 EPPM and Oracle Primavera Cloud implementation',
    'Unifier business-process configuration',
    'Integrations via Primavera Gateway and APIs',
    'Version upgrades and cloud migrations',
    'Client workshops, requirements and solution design',
    'Primavera consultant and client technical interviews',
  ],
  focus: 'Primavera P6 / Unifier / Primavera Cloud implementation, configuration, integration and migration for client engagements',
  geoLinks: [USA_LINK, UAE_LINK],
  techLinks: [OPC_LINK, P6_PRO_LINK],
});

export const projectControlsManagerRole = rolePage({
  slug: 'project-controls-manager-job-support',
  role: 'Project Controls Manager',
  title: 'Project Controls Manager Job Support | Proxy Tech Support',
  description:
    'Project Controls Manager job support — real-time help leading planning, cost, risk and reporting functions, setting controls standards and reporting to programme leadership, plus proxy interview assistance.',
  keywords: [
    'project controls manager job support', 'project controls manager support', 'programme controls manager',
    'controls lead support', 'project controls standards', 'project controls manager interview',
  ],
  h1: 'Project Controls Manager Job Support',
  tagline:
    'Real-time support for project controls managers and leads — standing up and running the planning, cost, risk and reporting functions, setting controls standards, and reporting to programme leadership.',
  painIntro:
    'Controls managers own the function, not just a schedule — standards, team outputs, integrated reporting and the credibility of the numbers in front of leadership. We back you on the technical and leadership load.',
  heroVariant:
    'Project controls managers set the controls framework — scheduling and cost standards, EVM and risk processes, reporting cadence and governance — and lead a team delivering it across a programme. We support the technical depth behind the role and prepare you for controls-manager and leadership interviews.',
  owns: [
    'Project-controls standards and procedures',
    'Leading planning, cost, risk and reporting teams',
    'Integrated programme reporting and dashboards',
    'EVM and risk governance',
    'Stakeholder and leadership reporting',
    'Project controls manager / leadership interviews',
  ],
  focus: 'setting project-controls standards, leading planning/cost/risk/reporting functions, and integrated programme reporting',
  geoLinks: [USA_LINK, KSA_LINK],
  techLinks: [POWERBI_LINK, P6_PRO_LINK],
  extra: [KNOWLEDGE_HUB_LINK],
});

export const primaveraRolePages: LandingPageConfig[] = [
  planningEngineerRole,
  projectSchedulerRole,
  projectControlsEngineerRole,
  dataCentreSchedulerRole,
  epcPlanningEngineerRole,
  mepPlanningEngineerRole,
  civilPlanningEngineerRole,
  costControlEngineerRole,
  delayAnalystRole,
  shutdownPlannerRole,
  commissioningSchedulerRole,
  primaveraAdminRole,
  primaveraConsultantRole,
  projectControlsManagerRole,
];

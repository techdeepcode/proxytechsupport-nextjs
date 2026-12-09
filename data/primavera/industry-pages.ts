import type { LandingPageConfig, LandingRelatedLink } from '../landing-pages';
import {
  p6Page,
  relatedLinks,
  jobSupportHighlights,
  p6JobFaqs,
  PC_MASTER_HUB_LINK,
  P6_JOB_HUB_LINK,
  INDUSTRIES_HUB_LINK,
  INTERVIEW_HUB_LINK,
  KNOWLEDGE_HUB_LINK,
  ROLES_HUB_LINK,
  DATACENTRE_INDUSTRY_LINK,
  EPC_INDUSTRY_LINK,
  OILGAS_INDUSTRY_LINK,
  DATACENTRE_SCHEDULER_ROLE_LINK,
  PC_ENGINEER_ROLE_LINK,
  PLANNING_ENGINEER_ROLE_LINK,
  P6_PRO_LINK,
  SYNCHRO_LINK,
  ACUMEN_LINK,
  USA_LINK,
  KSA_LINK,
  UAE_LINK,
  UK_LINK,
} from './shared';

/**
 * Industry cluster. Each page explains the real project lifecycle, long-lead items, construction
 * sequence and commissioning methodology of a sector — never a generic Primavera P6 description —
 * then connects to roles, software, technical knowledge and the commercial services. AI data
 * centres and mission-critical construction are treated as the priority growth sector for 2027.
 */

function industryPage(cfg: {
  slug: string;
  industry: string;
  title: string;
  description: string;
  keywords: string[];
  h1: string;
  tagline: string;
  painIntro: string;
  heroVariant: string;
  lifecycle: string[];
  focus: string;
  techLinks: LandingRelatedLink[];
  extra?: LandingRelatedLink[];
  geoLinks?: LandingRelatedLink[];
}): LandingPageConfig {
  return p6Page({
    slug: cfg.slug,
    title: cfg.title,
    description: cfg.description,
    keywords: cfg.keywords,
    h1: cfg.h1,
    tagline: cfg.tagline,
    heroEyebrow: `${cfg.industry} Scheduling`,
    painIntro: cfg.painIntro,
    heroVariant: cfg.heroVariant,
    highlights: jobSupportHighlights,
    faqs: p6JobFaqs(`${cfg.industry} project controls`, cfg.focus),
    useCasesSection: { title: `${cfg.industry} Project Lifecycle — Where We Help`, cases: cfg.lifecycle },
    proxySection: {
      title: `${cfg.industry} Interview, Profile & Career Support`,
      intro: `We back ${cfg.industry.toLowerCase()} planners and project-controls engineers end to end — live project support, proxy interview assistance for sector-specific scenarios, and profile engineering tuned to ${cfg.industry.toLowerCase()} employers.`,
      points: [
        `Live proxy interview assistance for ${cfg.industry.toLowerCase()} scheduling scenarios`,
        `Profile engineering around genuine ${cfg.industry.toLowerCase()} project experience`,
        `Candidate marketing targeted at ${cfg.industry.toLowerCase()} employers and contractors`,
        'Real-time job support on your live sector project, same-day and confidential',
      ],
    },
    relatedLinks: relatedLinks({
      geoLinks: cfg.geoLinks ?? [USA_LINK, KSA_LINK],
      techLinks: cfg.techLinks,
      problemLink: INDUSTRIES_HUB_LINK,
      proxyLink: INTERVIEW_HUB_LINK,
      additionalLinks: [PC_MASTER_HUB_LINK, P6_JOB_HUB_LINK, ROLES_HUB_LINK, KNOWLEDGE_HUB_LINK, ...(cfg.extra ?? [])],
    }),
  });
}

export const dataCentreScheduling = industryPage({
  slug: 'data-center-scheduling-job-support',
  industry: 'AI Data Centre',
  title: 'AI Data Centre Scheduling Job Support | Primavera P6 | Proxy Tech Support',
  description:
    'AI data centre scheduling job support — real-time Primavera P6 help for hyperscale and colocation builds: long-lead electrical/mechanical equipment, MEP density, and L1–L5 commissioning / IST, plus interview assistance.',
  keywords: [
    'data center scheduling job support', 'ai data centre primavera p6', 'hyperscale data center schedule',
    'mission critical scheduling', 'data center commissioning ist', 'colocation construction schedule',
  ],
  h1: 'AI Data Centre Scheduling Job Support',
  tagline:
    'Real-time Primavera P6 support for AI data centre and mission-critical construction — hyperscale and colocation builds where long-lead equipment, MEP density and the commissioning/IST path define the schedule.',
  painIntro:
    'AI infrastructure is driving the largest data-centre build-out in history, and the schedules are brutal: long-lead switchgear and generators, dense MEP, and a commissioning critical path that usually controls energisation and handover. We support it directly.',
  heroVariant:
    'Data-centre schedules hinge on three things: long-lead electrical/mechanical procurement (switchgear, generators, chillers, UPS, transformers), MEP installation density across white space and support areas, and the Level 1–5 commissioning plus integrated systems testing (IST) that drives go-live. We help you build, defend and recover P6 schedules for hyperscale and colocation projects in Ashburn, Dublin, the Nordics and beyond.',
  lifecycle: [
    'Site enabling works, civil and shell/core sequencing',
    'Long-lead electrical and mechanical equipment procurement',
    'MEP installation across white space, electrical and mechanical rooms',
    'Level 1–5 commissioning and integrated systems testing (IST)',
    'Energisation, witness testing and client witnessing milestones',
    'Facility handover and fit-out for IT equipment',
  ],
  focus: 'hyperscale and colocation build scheduling, long-lead equipment procurement, MEP sequencing and L1–L5 commissioning / integrated systems testing',
  techLinks: [P6_PRO_LINK, SYNCHRO_LINK],
  extra: [DATACENTRE_SCHEDULER_ROLE_LINK],
  geoLinks: [USA_LINK, UK_LINK],
});

export const epcScheduling = industryPage({
  slug: 'epc-project-scheduling-job-support',
  industry: 'EPC',
  title: 'EPC Project Scheduling Job Support | Primavera P6 | Proxy Tech Support',
  description:
    'EPC project scheduling job support — real-time Primavera P6 help across engineering, procurement and construction, vendor documents, fabrication, mechanical completion and commissioning, plus interview assistance.',
  keywords: [
    'epc project scheduling job support', 'epc primavera p6', 'engineering procurement construction schedule',
    'epc mechanical completion', 'epc commissioning schedule', 'epc planning support',
  ],
  h1: 'EPC Project Scheduling Job Support',
  tagline:
    'Real-time Primavera P6 support for EPC projects — integrated engineering, procurement and construction schedules where engineering deliverables, long-lead procurement and mechanical completion drive the plan.',
  painIntro:
    'EPC schedules are long, integrated and front-loaded with engineering and procurement risk. The handoffs between engineering, procurement and construction are where schedules slip. We help you connect them into one defensible plan.',
  heroVariant:
    'EPC scheduling spans engineering deliverables and IFC drawings, vendor documents and long-lead procurement, fabrication and logistics, construction, and the mechanical-completion / pre-commissioning / commissioning sequence that drives handover. We support the full integrated schedule in P6 across oil & gas, petrochemical, power and industrial EPC.',
  lifecycle: [
    'Engineering deliverables, IFC drawings and design progress',
    'Procurement, vendor documents and long-lead equipment',
    'Fabrication, module yards and logistics',
    'Construction — civil, structural, mechanical, piping, electrical',
    'Mechanical completion, pre-commissioning and commissioning',
    'System handover and performance testing',
  ],
  focus: 'integrated engineering-procurement-construction scheduling, long-lead procurement, and mechanical completion / commissioning sequencing',
  techLinks: [P6_PRO_LINK, ACUMEN_LINK],
  extra: [PLANNING_ENGINEER_ROLE_LINK, OILGAS_INDUSTRY_LINK],
  geoLinks: [KSA_LINK, UAE_LINK],
});

export const oilGasPlanning = industryPage({
  slug: 'oil-gas-project-planning-job-support',
  industry: 'Oil & Gas',
  title: 'Oil & Gas Project Planning Job Support | Primavera P6 | Proxy Tech Support',
  description:
    'Oil & gas project planning job support — real-time Primavera P6 help across upstream, midstream and downstream, brownfield modifications, shutdowns and turnarounds, plus proxy interview assistance.',
  keywords: [
    'oil and gas project planning job support', 'oil gas primavera p6', 'refinery turnaround schedule',
    'brownfield modification planning', 'offshore platform schedule', 'oil gas planning engineer',
  ],
  h1: 'Oil & Gas Project Planning Job Support',
  tagline:
    'Real-time Primavera P6 support across oil & gas — upstream, midstream and downstream, refineries and petrochemical, pipelines and offshore, plus brownfield modifications, shutdowns and turnarounds.',
  painIntro:
    'Oil & gas scheduling blends greenfield EPC with brownfield modifications and intense turnarounds — all under strict safety and permit-to-work constraints. We support planners across the full spectrum.',
  heroVariant:
    'We support oil & gas planning across upstream (wells, facilities), midstream (pipelines, gas processing), and downstream (refineries, petrochemical), plus brownfield modifications and the high-pressure shutdown/turnaround (STO/TAR) work that keeps plants running. Scheduling has to respect permit-to-work, isolations and simultaneous-operations constraints.',
  lifecycle: [
    'Upstream facilities and well-delivery scheduling',
    'Midstream pipelines and gas processing',
    'Downstream refinery and petrochemical EPC',
    'Brownfield modifications under live-plant constraints',
    'Shutdowns and turnarounds (STO/TAR)',
    'Permit-to-work, isolation and SIMOPS-aware sequencing',
  ],
  focus: 'upstream/midstream/downstream scheduling, brownfield modifications, and shutdown/turnaround planning under permit-to-work constraints',
  techLinks: [P6_PRO_LINK, ACUMEN_LINK],
  extra: [EPC_INDUSTRY_LINK, PC_ENGINEER_ROLE_LINK],
  geoLinks: [KSA_LINK, UAE_LINK],
});

export const lngScheduling = industryPage({
  slug: 'lng-project-scheduling-job-support',
  industry: 'LNG',
  title: 'LNG Project Scheduling Job Support | Primavera P6 | Proxy Tech Support',
  description:
    'LNG project scheduling job support — real-time Primavera P6 help for liquefaction and regasification terminals, storage, utilities, mechanical completion and commissioning, plus proxy interview assistance.',
  keywords: [
    'lng project scheduling job support', 'lng primavera p6', 'liquefaction terminal schedule',
    'lng mechanical completion', 'lng commissioning schedule', 'lng planning engineer',
  ],
  h1: 'LNG Project Scheduling Job Support',
  tagline:
    'Real-time Primavera P6 support for LNG projects — liquefaction and regasification terminals, storage tanks, utility systems, and the mechanical-completion and commissioning sequence that drives first gas.',
  painIntro:
    'LNG megaprojects are among the most schedule-sensitive in the world — huge capital, long-lead equipment, and a commissioning path to first LNG that dominates the back end. We support LNG planners on the real sequence.',
  heroVariant:
    'LNG scheduling covers liquefaction trains, regasification, cryogenic storage tanks, jetties and marine works, and extensive utility and flare systems — with very long-lead equipment and a mechanical-completion / commissioning / start-up sequence (by system) that controls first gas. We support it in Primavera P6, including Gulf Coast and Gulf-region LNG programmes.',
  lifecycle: [
    'Liquefaction trains and process units',
    'Regasification and send-out systems',
    'Cryogenic storage tanks and marine/jetty works',
    'Utilities, flare and interconnecting systems',
    'System-based mechanical completion and commissioning',
    'Start-up and first-LNG milestone management',
  ],
  focus: 'LNG liquefaction/regasification scheduling, long-lead equipment, and system-based mechanical completion / commissioning to first gas',
  techLinks: [P6_PRO_LINK, ACUMEN_LINK],
  extra: [OILGAS_INDUSTRY_LINK, EPC_INDUSTRY_LINK],
  geoLinks: [USA_LINK, KSA_LINK],
});

export const nuclearEnergy = industryPage({
  slug: 'nuclear-energy-project-controls-job-support',
  industry: 'Nuclear & Energy',
  title: 'Nuclear & Energy Project Controls Job Support | Proxy Tech Support',
  description:
    'Nuclear and energy project controls job support — real-time Primavera P6 help for nuclear, thermal, grid and substation projects with rigorous controls, EVM and regulatory milestones, plus interview assistance.',
  keywords: [
    'nuclear project controls job support', 'nuclear primavera p6', 'energy project controls',
    'substation transmission schedule', 'nuclear evm controls', 'power project planning',
  ],
  h1: 'Nuclear & Energy Project Controls Job Support',
  tagline:
    'Real-time Primavera P6 and project-controls support for nuclear and conventional energy — nuclear new-build and refurbishment, thermal power, substations, transmission and grid, with rigorous controls and regulatory milestones.',
  painIntro:
    'Nuclear and major energy projects run under the most rigorous project-controls regimes — deep EVM, formal change control, and regulatory hold points. We support planners and controls engineers working to that standard.',
  heroVariant:
    'We support nuclear new-build and refurbishment, thermal power, substations, transmission lines and grid modernization — all of which demand integrated schedule-cost control, strong EVM, formal change management, and scheduling around regulatory and safety hold points. We help you meet that controls standard in Primavera P6.',
  lifecycle: [
    'Nuclear new-build and refurbishment scheduling',
    'Thermal power and combined-cycle plants',
    'Substations, transmission lines and grid connections',
    'Regulatory and safety hold-point sequencing',
    'Integrated EVM and formal change control',
    'Commissioning and grid energisation milestones',
  ],
  focus: 'nuclear and energy scheduling with rigorous EVM, formal change control, and regulatory hold-point sequencing',
  techLinks: [P6_PRO_LINK, ACUMEN_LINK],
  extra: [PC_ENGINEER_ROLE_LINK],
  geoLinks: [UK_LINK, USA_LINK],
});

export const renewablesScheduling = industryPage({
  slug: 'renewable-energy-planning-job-support',
  industry: 'Renewable Energy',
  title: 'Renewable Energy Planning Job Support | Primavera P6 | Proxy Tech Support',
  description:
    'Renewable energy planning job support — real-time Primavera P6 help for solar, onshore and offshore wind, battery storage and grid connection, plus proxy interview assistance for renewables planners.',
  keywords: [
    'renewable energy planning job support', 'solar wind primavera p6', 'offshore wind schedule',
    'battery storage project schedule', 'renewables planning engineer', 'grid connection schedule',
  ],
  h1: 'Renewable Energy Planning Job Support',
  tagline:
    'Real-time Primavera P6 support for renewable energy — utility-scale solar, onshore and offshore wind, battery energy storage and grid connection, with weather-driven and installation-rate scheduling.',
  painIntro:
    'Renewables scheduling is production-rate and weather-driven — panels per day, turbines per month, vessels and weather windows offshore. We help you build realistic renewables schedules and manage grid-connection milestones.',
  heroVariant:
    'We support utility-scale solar, onshore wind, offshore wind (including marine installation and weather windows), battery energy storage systems (BESS), and the grid-connection and energisation milestones that gate revenue. Scheduling leans on production rates, logistics and weather allowances in Primavera P6.',
  lifecycle: [
    'Utility-scale solar installation and production rates',
    'Onshore wind civil, erection and electrical',
    'Offshore wind marine installation and weather windows',
    'Battery energy storage system (BESS) builds',
    'Grid connection, energisation and testing',
    'Logistics and weather-driven sequencing',
  ],
  focus: 'solar, onshore/offshore wind and BESS scheduling with production-rate durations, logistics and weather-window planning',
  techLinks: [P6_PRO_LINK, SYNCHRO_LINK],
  geoLinks: [UK_LINK, USA_LINK],
});

export const infrastructureRail = industryPage({
  slug: 'rail-metro-infrastructure-scheduling-job-support',
  industry: 'Rail, Metro & Infrastructure',
  title: 'Rail, Metro & Infrastructure Scheduling Job Support | Proxy Tech Support',
  description:
    'Rail, metro and infrastructure scheduling job support — real-time Primavera P6 help for railways, metro, highways, bridges, tunnels, airports and ports, with possessions and phasing, plus interview assistance.',
  keywords: [
    'rail metro scheduling job support', 'infrastructure primavera p6', 'railway construction schedule',
    'metro tunnelling schedule', 'highways bridges planning', 'airport port scheduling',
  ],
  h1: 'Rail, Metro & Infrastructure Scheduling Job Support',
  tagline:
    'Real-time Primavera P6 support for rail, metro and civil infrastructure — railways, metro and tunnelling, highways, bridges, airports and ports, with possessions, phasing and interface management.',
  painIntro:
    'Infrastructure schedules are dominated by access: possessions, road/rail closures, phasing and third-party interfaces. We help you plan around those constraints and keep the programme defensible.',
  heroVariant:
    'We support railways and electrification, metro and tunnelling (TBM drives, stations), highways and bridges, airports and ports, and water/wastewater infrastructure. These programmes live on possessions and closures, complex phasing, and heavy third-party interface management — all in Primavera P6.',
  lifecycle: [
    'Railway civils, track and electrification',
    'Metro tunnelling (TBM) and station construction',
    'Highways, bridges and structures',
    'Airports, ports and marine works',
    'Possessions, closures and phasing',
    'Third-party and stakeholder interface management',
  ],
  focus: 'rail, metro and civil infrastructure scheduling with possessions/closures, complex phasing, and third-party interface management',
  techLinks: [P6_PRO_LINK, SYNCHRO_LINK],
  geoLinks: [UK_LINK, UAE_LINK],
});

export const semiconductorScheduling = industryPage({
  slug: 'semiconductor-fab-scheduling-job-support',
  industry: 'Semiconductor',
  title: 'Semiconductor Fab Construction Scheduling Job Support | Proxy Tech Support',
  description:
    'Semiconductor fab construction scheduling job support — real-time Primavera P6 help for cleanrooms, tool install/hook-up, utilities readiness and commissioning on fab projects, plus interview assistance.',
  keywords: [
    'semiconductor fab scheduling job support', 'fab construction primavera p6', 'cleanroom schedule',
    'tool install hookup schedule', 'semiconductor commissioning', 'fab planning engineer',
  ],
  h1: 'Semiconductor Fab Construction Scheduling Job Support',
  tagline:
    'Real-time Primavera P6 support for semiconductor fabrication plants — cleanroom construction, tool install and hook-up, utility readiness, and the aggressive milestones that define fab builds.',
  painIntro:
    'Fab construction is schedule-driven to an extreme — tool-install and hook-up milestones are set by the business, and utility readiness has to be perfectly timed to them. We help planners hit those unforgiving dates.',
  heroVariant:
    'We support semiconductor fab construction — base-build and cleanroom fit-out, extensive process utilities (ultrapure water, gases, chemicals, exhaust), tool move-in, install and hook-up, and commissioning — all scheduled to meet aggressive tool-in and first-wafer milestones in Primavera P6.',
  lifecycle: [
    'Base-build and cleanroom construction',
    'Process utilities — UPW, gases, chemicals, exhaust',
    'Tool move-in, install and hook-up sequencing',
    'Utility readiness tied to tool-install milestones',
    'Commissioning and qualification',
    'Tool-in and first-wafer milestone management',
  ],
  focus: 'fab cleanroom construction, process-utility readiness, and tool install/hook-up sequencing to aggressive fab milestones',
  techLinks: [P6_PRO_LINK, SYNCHRO_LINK],
  geoLinks: [USA_LINK, UK_LINK],
});

export const pharmaScheduling = industryPage({
  slug: 'pharmaceutical-facility-planning-job-support',
  industry: 'Pharmaceutical & Life Sciences',
  title: 'Pharmaceutical Facility Planning Job Support | Proxy Tech Support',
  description:
    'Pharmaceutical and life-sciences facility planning job support — real-time Primavera P6 help for GMP facilities, cleanrooms, utilities and the commissioning-qualification-validation (CQV) path, plus interview assistance.',
  keywords: [
    'pharmaceutical facility planning job support', 'pharma primavera p6', 'gmp facility schedule',
    'cqv commissioning qualification validation', 'pharma cleanroom schedule', 'life sciences planning',
  ],
  h1: 'Pharmaceutical Facility Planning Job Support',
  tagline:
    'Real-time Primavera P6 support for pharmaceutical and life-sciences facilities — GMP manufacturing, cleanrooms, clean utilities, and the commissioning-qualification-validation (CQV) sequence that gates production.',
  painIntro:
    'Pharma projects do not finish at mechanical completion — they finish when the facility is qualified and validated. CQV sits on the critical path and has its own documentation discipline. We help planners schedule it properly.',
  heroVariant:
    'We support pharmaceutical and biotech facility planning — GMP manufacturing areas, cleanrooms, clean utilities (WFI, clean steam, process gases), and the commissioning-qualification-validation (CQV: C&Q, IQ/OQ/PQ) sequence that controls handover to production. Ireland and Switzerland are major hubs. We schedule it in Primavera P6.',
  lifecycle: [
    'GMP manufacturing areas and cleanroom construction',
    'Clean utilities — WFI, clean steam, process gases',
    'Process equipment install and hook-up',
    'Commissioning and qualification (C&Q)',
    'IQ/OQ/PQ validation sequencing',
    'Handover to production and regulatory readiness',
  ],
  focus: 'GMP facility and cleanroom scheduling, clean-utility readiness, and commissioning-qualification-validation (CQV) sequencing',
  techLinks: [P6_PRO_LINK, SYNCHRO_LINK],
  extra: [DATACENTRE_INDUSTRY_LINK],
  geoLinks: [UK_LINK, USA_LINK],
});

export const miningScheduling = industryPage({
  slug: 'mining-project-controls-job-support',
  industry: 'Mining & Metals',
  title: 'Mining Project Controls Job Support | Primavera P6 | Proxy Tech Support',
  description:
    'Mining project controls job support — real-time Primavera P6 help for mine development, mineral processing plants, remote logistics, equipment mobilization and shutdowns, plus proxy interview assistance.',
  keywords: [
    'mining project controls job support', 'mining primavera p6', 'mineral processing plant schedule',
    'mine shutdown planning', 'remote mining logistics schedule', 'mining planning engineer perth',
  ],
  h1: 'Mining Project Controls Job Support',
  tagline:
    'Real-time Primavera P6 support for mining and metals — mine development, mineral processing plants, remote logistics and mobilization, and the plant shutdowns that dominate Australian and global mining schedules.',
  painIntro:
    'Mining schedules are shaped by remoteness and logistics — fly-in-fly-out labour, long supply chains, weather seasons, and shutdowns that have to be planned to the hour. We support mining planners on the real constraints.',
  heroVariant:
    'We support mine development and infrastructure, mineral processing and smelter plants, remote-site logistics and equipment mobilization, and the plant shutdowns/turnarounds that are central to mining operations (especially in Perth and Western Australia). Scheduling has to respect FIFO rosters, wet seasons and long lead logistics in Primavera P6.',
  lifecycle: [
    'Mine development and site infrastructure',
    'Mineral processing plants and smelters',
    'Remote logistics and equipment mobilization',
    'FIFO roster and seasonal (wet-season) constraints',
    'Plant shutdowns and turnarounds',
    'Commissioning and ramp-up',
  ],
  focus: 'mine development and processing-plant scheduling, remote logistics and mobilization, and plant shutdown/turnaround planning',
  techLinks: [P6_PRO_LINK, ACUMEN_LINK],
  geoLinks: [KSA_LINK, UK_LINK],
});

export const commercialConstruction = industryPage({
  slug: 'commercial-construction-scheduling-job-support',
  industry: 'Commercial Construction',
  title: 'Commercial Construction Scheduling Job Support | Proxy Tech Support',
  description:
    'Commercial construction scheduling job support — real-time Primavera P6 and Asta help for high-rise, mixed-use and commercial buildings: structure, envelope, fit-out and handover, plus interview assistance.',
  keywords: [
    'commercial construction scheduling job support', 'high rise construction schedule', 'building construction primavera p6',
    'mixed use development schedule', 'fit-out schedule', 'construction scheduler building',
  ],
  h1: 'Commercial Construction Scheduling Job Support',
  tagline:
    'Real-time Primavera P6 and Asta Powerproject support for commercial construction — high-rise and mixed-use buildings, from substructure and superstructure through envelope, MEP and fit-out to handover.',
  painIntro:
    'Building schedules live on buildable cycle times — floor cycles, envelope, and the long MEP-and-fit-out tail that usually controls completion. We help you build schedules the site and the trades will actually follow.',
  heroVariant:
    'We support commercial and mixed-use buildings and high-rise towers — substructure and superstructure floor cycles, envelope/façade, MEP rough-in and fit-out, vertical transportation, and testing/handover. These schedules depend on realistic cycle times and tight trade coordination in Primavera P6 or Asta Powerproject.',
  lifecycle: [
    'Substructure, basements and foundations',
    'Superstructure floor cycles and cores',
    'Envelope and façade',
    'MEP rough-in, fit-out and vertical transport',
    'Testing, commissioning and handover',
    'Trade coordination and look-ahead management',
  ],
  focus: 'high-rise and commercial building scheduling with floor-cycle planning, envelope, MEP and fit-out sequencing',
  techLinks: [P6_PRO_LINK, SYNCHRO_LINK],
  geoLinks: [USA_LINK, UAE_LINK],
});

export const industrialManufacturing = industryPage({
  slug: 'advanced-manufacturing-scheduling-job-support',
  industry: 'Advanced Manufacturing',
  title: 'Advanced Manufacturing Scheduling Job Support | Proxy Tech Support',
  description:
    'Advanced manufacturing scheduling job support — real-time Primavera P6 help for automotive, battery gigafactories, electronics and industrial production facilities, equipment install and ramp-up, plus interview assistance.',
  keywords: [
    'advanced manufacturing scheduling job support', 'gigafactory schedule primavera p6', 'battery plant schedule',
    'automotive plant construction', 'industrial facility planning', 'manufacturing commissioning schedule',
  ],
  h1: 'Advanced Manufacturing Scheduling Job Support',
  tagline:
    'Real-time Primavera P6 support for advanced manufacturing — automotive plants, battery gigafactories, electronics and industrial production facilities, from base-build through equipment install, commissioning and ramp-up.',
  painIntro:
    'Gigafactories and advanced plants are racing to production, with equipment install and ramp-up driving the schedule. We help planners sequence base-build and process equipment to hit start-of-production dates.',
  heroVariant:
    'We support automotive and EV plants, battery gigafactories, electronics and other industrial production facilities — base-build, process and production equipment install and hook-up, utilities, and the commissioning and ramp-up to start-of-production (SOP). These schedules are milestone-driven and equipment-led in Primavera P6.',
  lifecycle: [
    'Base-build and production hall construction',
    'Process utilities and infrastructure',
    'Production equipment install and hook-up',
    'Commissioning and line qualification',
    'Ramp-up to start-of-production (SOP)',
    'Milestone and equipment-delivery coordination',
  ],
  focus: 'manufacturing plant and gigafactory scheduling with equipment install/hook-up and commissioning/ramp-up to start-of-production',
  techLinks: [P6_PRO_LINK, SYNCHRO_LINK],
  geoLinks: [USA_LINK, UK_LINK],
});

export const primaveraIndustryPages: LandingPageConfig[] = [
  dataCentreScheduling,
  epcScheduling,
  oilGasPlanning,
  lngScheduling,
  nuclearEnergy,
  renewablesScheduling,
  infrastructureRail,
  semiconductorScheduling,
  pharmaScheduling,
  miningScheduling,
  commercialConstruction,
  industrialManufacturing,
];

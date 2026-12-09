import type { LandingPageConfig, LandingRelatedLink } from '../landing-pages';
import {
  p6Page,
  relatedLinks,
  jobSupportHighlights,
  p6CountryFaqs,
  EXISTING,
  PC_MASTER_HUB_LINK,
  P6_JOB_HUB_LINK,
  COUNTRIES_HUB_LINK,
  CITIES_HUB_LINK,
  INTERVIEW_HUB_LINK,
  ROLES_HUB_LINK,
  INDUSTRIES_HUB_LINK,
  PROFILE_HUB_LINK,
  MARKETING_HUB_LINK,
  DATACENTRE_INDUSTRY_LINK,
  EPC_INDUSTRY_LINK,
  OILGAS_INDUSTRY_LINK,
  PLANNING_ENGINEER_ROLE_LINK,
  PROJECT_SCHEDULER_ROLE_LINK,
  DATACENTRE_SCHEDULER_ROLE_LINK,
  P6_PRO_LINK,
  OPC_LINK,
  USA_LINK,
  UK_LINK,
  KSA_LINK,
  UAE_LINK,
} from './shared';

/**
 * Country cluster. Each page maps the real planning / project-controls market of a country —
 * the project types driving demand, local role terminology, software and reporting expectations —
 * and links to cities, roles, industries and the commercial services. Content distinguishes
 * observed December 2026 conditions from 2027 outlooks and never invents vacancies or salaries.
 */

function countryPage(cfg: {
  slug: string;
  country: string;
  tz: string;
  title: string;
  description: string;
  keywords: string[];
  h1: string;
  tagline: string;
  painIntro: string;
  heroVariant: string;
  terminology: string;
  market: string[];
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
    heroEyebrow: `${cfg.country} Planning & Controls`,
    painIntro: cfg.painIntro,
    heroVariant: cfg.heroVariant,
    geoLine: `Real-time Primavera P6, planning-engineer and project-controls support for professionals working on ${cfg.country} projects — aligned to local hours and standards.`,
    timezoneNote: `Aligned with ${cfg.tz} business hours and available for urgent schedule submissions and reporting deadlines.`,
    techSnippet: cfg.terminology,
    highlights: jobSupportHighlights,
    faqs: p6CountryFaqs(cfg.country, cfg.tz),
    useCasesSection: { title: `The ${cfg.country} Planning & Project Controls Market`, cases: cfg.market },
    proxySection: {
      title: `${cfg.country} Interview, Profile & Candidate Marketing`,
      intro: `We support planners and project-controls professionals in ${cfg.country} end to end — live project help, proxy interview assistance for local employers, and profile engineering and candidate marketing tuned to the ${cfg.country} market.`,
      points: [
        `Live proxy interview assistance for ${cfg.country} planning and controls interviews`,
        `Profile engineering using ${cfg.country} CV conventions and local role terminology`,
        `Candidate marketing to ${cfg.country} consultancies, contractors and developers`,
        'Authorized, confidential support — no fabricated experience, no guaranteed outcomes',
      ],
    },
    relatedLinks: relatedLinks({
      geoLinks: [CITIES_HUB_LINK, COUNTRIES_HUB_LINK],
      techLinks: cfg.techLinks ?? [P6_PRO_LINK, OPC_LINK],
      problemLink: ROLES_HUB_LINK,
      proxyLink: INTERVIEW_HUB_LINK,
      additionalLinks: [PC_MASTER_HUB_LINK, P6_JOB_HUB_LINK, PROFILE_HUB_LINK, MARKETING_HUB_LINK, ...(cfg.extra ?? [])],
    }),
  });
}

export const usaCountry = countryPage({
  slug: 'usa-primavera-p6-proxy-job-support',
  country: 'USA',
  tz: 'US Eastern, Central, Mountain and Pacific',
  title: 'USA Primavera P6 Proxy Job Support | Project Controls | Proxy Tech Support',
  description:
    'USA Primavera P6 proxy job support — real-time scheduling, EVM and project-controls help plus proxy interview assistance for project schedulers, integrated master schedulers and controls engineers across US data centre, EPC and energy projects.',
  keywords: [
    'usa primavera p6 proxy job support', 'project scheduler job support usa', 'project controls usa',
    'data center scheduler usa', 'integrated master scheduler usa', 'primavera p6 interview proxy usa',
  ],
  h1: 'USA Primavera P6 & Project Controls Proxy Job Support',
  tagline:
    'Real-time Primavera P6 and project-controls support for the US market — data centres, EPC and energy, infrastructure and manufacturing — with proxy interview assistance across all US time zones.',
  painIntro:
    'The US is the biggest planning and controls market in the world right now, led by the AI data-centre build-out. Whether you are a Project Scheduler, Integrated Master Scheduler or Project Controls Specialist, we support your live work and your interviews.',
  heroVariant:
    'US employers typically use the titles Project Scheduler, P6 Scheduler, Construction/Data Center Scheduler, Integrated Master Scheduler and Project Controls Specialist. Schedule quality is often judged against DCMA 14-point and client requirements, and EVM is standard on federal and large commercial work. We align to those expectations across all US time zones.',
  terminology: 'US role terms we align to include Project Scheduler, P6 Scheduler, Construction/Data Center Scheduler, Integrated Master Scheduler and Project Controls Specialist — with DCMA-quality and EVM expectations.',
  market: [
    'AI data centre and mission-critical construction (Northern Virginia, Texas, Phoenix)',
    'EPC, oil & gas and LNG on the Gulf Coast',
    'Semiconductor fabs and advanced manufacturing',
    'Federal and defense programmes with EVM/DCMA requirements',
    'Infrastructure, transit and utility modernization',
    'Pharma and healthcare facility construction',
  ],
  techLinks: [P6_PRO_LINK, OPC_LINK],
  extra: [DATACENTRE_INDUSTRY_LINK, PROJECT_SCHEDULER_ROLE_LINK, EXISTING.jobSupportUSA],
});

export const canadaCountry = countryPage({
  slug: 'canada-primavera-p6-proxy-job-support',
  country: 'Canada',
  tz: 'Canadian Eastern, Central, Mountain and Pacific',
  title: 'Canada Primavera P6 Proxy Job Support | Project Controls | Proxy Tech Support',
  description:
    'Canada Primavera P6 proxy job support — real-time scheduling, cost-controls and EVM help plus proxy interview assistance for project controls planners and schedulers across Canadian energy, mining, infrastructure and data centre projects.',
  keywords: [
    'canada primavera p6 proxy job support', 'project controls canada', 'planner scheduler canada',
    'cost controls specialist canada', 'primavera p6 interview proxy canada', 'project controls engineer canada',
  ],
  h1: 'Canada Primavera P6 & Project Controls Proxy Job Support',
  tagline:
    'Real-time Primavera P6 and project-controls support for Canada — oil sands and energy, mining, infrastructure and data centres — with proxy interview assistance across Canadian time zones.',
  painIntro:
    'Canadian project controls spans Alberta energy and oil sands, mining, major infrastructure and a growing data-centre sector. We support planners and controls engineers on live Canadian projects and in interviews.',
  heroVariant:
    'Canadian employers commonly use Project Controls Planner, Planner/Scheduler, Cost Controls Specialist and Project Controls Engineer. Energy, oil sands and mining drive strong cost-and-schedule controls practice, especially in Alberta. We align to Canadian terminology and reporting standards.',
  terminology: 'Canadian role terms we align to include Project Controls Planner, Planner/Scheduler, Cost Controls Specialist and Project Controls Engineer.',
  market: [
    'Alberta oil sands, energy and petrochemical',
    'Mining and metals across Canada',
    'Infrastructure, transit and public capital programmes',
    'Data centre and industrial construction',
    'Nuclear refurbishment and power',
    'Integrated cost-and-schedule controls practice',
  ],
  techLinks: [P6_PRO_LINK, OPC_LINK],
  extra: [OILGAS_INDUSTRY_LINK],
});

export const ukCountry = countryPage({
  slug: 'uk-primavera-p6-proxy-job-support',
  country: 'UK',
  tz: 'UK GMT/BST',
  title: 'UK Primavera P6 Proxy Job Support | Planner & Project Controls | Proxy Tech Support',
  description:
    'UK Primavera P6 proxy job support — real-time planning and project-controls help plus proxy interview assistance for P6 planners, senior planners and programme planners across UK infrastructure, nuclear, data centre and construction projects.',
  keywords: [
    'uk primavera p6 proxy job support', 'p6 planner job support uk', 'project planner uk',
    'programme planner uk', 'project controls engineer uk', 'primavera p6 interview proxy uk',
  ],
  h1: 'UK Primavera P6 & Project Controls Proxy Job Support',
  tagline:
    'Real-time Primavera P6, Asta Powerproject and project-controls support for the UK — major infrastructure, nuclear, data centres and construction — with proxy interview assistance aligned to GMT/BST.',
  painIntro:
    'The UK runs some of the world’s largest infrastructure and nuclear programmes, plus a fast-growing data-centre market. UK planners often work in both Primavera P6 and Asta Powerproject. We support the real work and the interviews.',
  heroVariant:
    'UK employers use Planner, Senior Planner, Project Planner, Programme Planner and Project Controls Engineer, and frequently work in Asta Powerproject alongside Primavera P6. Major programmes (rail, nuclear, water, data centres) demand strong planning and controls. We align to UK terminology and NEC/standard reporting practice.',
  terminology: 'UK role terms we align to include Planner, Senior Planner, Project Planner, Programme Planner and Project Controls Engineer — often using Asta Powerproject alongside Primavera P6.',
  market: [
    'Major rail and infrastructure programmes',
    'Nuclear new-build and decommissioning',
    'Data centre construction (London and regions)',
    'Water, energy and utilities capital programmes',
    'Commercial and residential construction',
    'Pharma and life-sciences facilities',
  ],
  techLinks: [P6_PRO_LINK, OPC_LINK],
  extra: [EXISTING.jobSupportUK],
});

export const irelandCountry = countryPage({
  slug: 'ireland-primavera-p6-proxy-job-support',
  country: 'Ireland',
  tz: 'Irish GMT/IST',
  title: 'Ireland Primavera P6 Proxy Job Support | Data Centre & Pharma | Proxy Tech Support',
  description:
    'Ireland Primavera P6 proxy job support — real-time planning and project-controls help plus proxy interview assistance for construction and data centre planners across Ireland’s data centre, pharmaceutical and life-sciences construction boom.',
  keywords: [
    'ireland primavera p6 proxy job support', 'data centre planner ireland', 'construction planner ireland',
    'pharma facility planning ireland', 'project controls ireland', 'primavera p6 interview proxy ireland',
  ],
  h1: 'Ireland Primavera P6 & Project Controls Proxy Job Support',
  tagline:
    'Real-time Primavera P6 support for Ireland — the data centre and pharmaceutical/life-sciences construction hub of Europe — with proxy interview assistance for construction and data centre planners.',
  painIntro:
    'Ireland is one of Europe’s most intense construction markets for data centres and pharma/life-sciences facilities. Mercury, Jones Engineering and others run major fit-out and MEP programmes. We support planners on that work.',
  heroVariant:
    'Irish demand centres on data centre construction and pharmaceutical/life-sciences facilities, with heavy MEP and commissioning content. Common titles include Data Centre Planner, Construction Planner and Senior Project Planner. We align to Irish market expectations and CQV/commissioning-driven schedules.',
  terminology: 'Irish role terms we align to include Data Centre Planner, Construction Planner and Senior Project Planner — with strong MEP and commissioning content.',
  market: [
    'Hyperscale data centre construction and fit-out',
    'Pharmaceutical and life-sciences (GMP/CQV) facilities',
    'MEP-heavy construction programmes',
    'Commercial and residential construction',
    'Medical device and biotech facilities',
    'Commissioning and CQV-driven schedules',
  ],
  techLinks: [P6_PRO_LINK, OPC_LINK],
  extra: [DATACENTRE_INDUSTRY_LINK, DATACENTRE_SCHEDULER_ROLE_LINK],
});

export const germanyCountry = countryPage({
  slug: 'germany-primavera-p6-proxy-job-support',
  country: 'Germany',
  tz: 'Central European (CET/CEST)',
  title: 'Germany Primavera P6 Proxy Job Support | Project Controls | Proxy Tech Support',
  description:
    'Germany Primavera P6 proxy job support — real-time planning and project-controls help plus proxy interview assistance for Terminplaner and Projektsteuerung roles across German data centre, industrial and infrastructure projects.',
  keywords: [
    'germany primavera p6 proxy job support', 'terminplaner primavera p6', 'projektsteuerung support',
    'project controls germany', 'data centre scheduler germany', 'primavera p6 interview proxy germany',
  ],
  h1: 'Germany Primavera P6 & Project Controls Proxy Job Support',
  tagline:
    'Real-time Primavera P6 and project-controls support for Germany — data centres (Frankfurt), industrial and automotive, and infrastructure — with proxy interview assistance aligned to CET/CEST.',
  painIntro:
    'Germany combines a fast-growing data-centre market (Frankfurt is a major European hub) with deep industrial, automotive and infrastructure construction. We support planners and Projektsteuerung professionals on live German projects.',
  heroVariant:
    'German employers use Terminplaner, Projektplaner, Projektsteuerung and Project Scheduler, often alongside German-standard reporting. Frankfurt data centres, gigafactories, and industrial/infrastructure programmes drive demand. We provide support in English aligned to CET/CEST and German market practice.',
  terminology: 'German role terms we align to include Terminplaner, Projektplaner, Projektsteuerung and Project Scheduler.',
  market: [
    'Frankfurt and regional data centre construction',
    'Automotive, battery and industrial plants',
    'Infrastructure and rail programmes',
    'Energy transition and grid projects',
    'Pharmaceutical and chemical facilities',
    'Projektsteuerung (project-control) practice',
  ],
  techLinks: [P6_PRO_LINK, OPC_LINK],
  extra: [DATACENTRE_INDUSTRY_LINK],
});

export const netherlandsCountry = countryPage({
  slug: 'netherlands-primavera-p6-proxy-job-support',
  country: 'Netherlands',
  tz: 'Central European (CET/CEST)',
  title: 'Netherlands Primavera P6 Proxy Job Support | Project Controls | Proxy Tech Support',
  description:
    'Netherlands Primavera P6 proxy job support — real-time planning and project-controls help plus proxy interview assistance for planners across Dutch data centre, energy, infrastructure and industrial projects.',
  keywords: [
    'netherlands primavera p6 proxy job support', 'project controls netherlands', 'planner netherlands',
    'data centre scheduler amsterdam', 'energy project controls netherlands', 'primavera p6 interview proxy netherlands',
  ],
  h1: 'Netherlands Primavera P6 & Project Controls Proxy Job Support',
  tagline:
    'Real-time Primavera P6 and project-controls support for the Netherlands — data centres (Amsterdam), energy and ports, infrastructure and industrial — with proxy interview assistance aligned to CET/CEST.',
  painIntro:
    'The Netherlands hosts major data-centre, energy, port and infrastructure construction. We support planners and project-controls engineers on live Dutch projects and in interviews.',
  heroVariant:
    'Dutch demand spans data centres (Amsterdam metro), energy transition and offshore wind, Rotterdam port and petrochemical, and infrastructure. English is widely used in project teams. We align to CET/CEST and Dutch market reporting practice.',
  terminology: 'In the Netherlands, project teams commonly use English titles — Planner, Project Scheduler, Project Controls Engineer — alongside Dutch equivalents.',
  market: [
    'Amsterdam metro data centre construction',
    'Offshore wind and energy transition',
    'Rotterdam port and petrochemical',
    'Infrastructure and rail',
    'Industrial and manufacturing facilities',
    'High-tech and semiconductor-adjacent projects',
  ],
  techLinks: [P6_PRO_LINK, OPC_LINK],
  extra: [DATACENTRE_INDUSTRY_LINK],
});

export const saudiCountry = countryPage({
  slug: 'saudi-arabia-primavera-p6-proxy-job-support',
  country: 'Saudi Arabia',
  tz: 'Arabia Standard Time (AST)',
  title: 'Saudi Arabia Primavera P6 Proxy Job Support | Planning Engineer | Proxy Tech Support',
  description:
    'Saudi Arabia Primavera P6 proxy job support — real-time planning-engineer and project-controls help plus proxy interview assistance for giga-project, EPC, oil & gas and infrastructure planning across the Kingdom.',
  keywords: [
    'saudi arabia primavera p6 proxy job support', 'planning engineer saudi arabia', 'project controls ksa',
    'giga project planning engineer', 'epc planning engineer riyadh', 'primavera p6 interview proxy saudi arabia',
  ],
  h1: 'Saudi Arabia Primavera P6 & Planning Engineer Proxy Job Support',
  tagline:
    'Real-time Primavera P6 and planning-engineer support for Saudi Arabia — giga-projects, EPC and energy, and infrastructure — with proxy interview assistance aligned to Arabia Standard Time.',
  painIntro:
    'Saudi Arabia is running the largest construction programme on earth. Planning engineers are in intense demand across giga-projects, EPC, energy and infrastructure. We support planners on live Kingdom projects and in interviews.',
  heroVariant:
    'Saudi employers use Planning Engineer, Senior Planning Engineer, Civil/MEP Planning Engineer, Project Control Engineer and Cost Control Engineer. Work spans giga-projects, Saudi Aramco and energy EPC, and nationwide infrastructure — with heavy progress-reporting and client-schedule discipline. We align to AST and Kingdom reporting standards.',
  terminology: 'Saudi role terms we align to include Planning Engineer, Senior Planning Engineer, Civil/MEP Planning Engineer, Project Control Engineer and Cost Control Engineer.',
  market: [
    'Giga-projects and large-scale developments',
    'Saudi Aramco and energy EPC',
    'Oil & gas, petrochemical and industrial',
    'Nationwide infrastructure, rail and metro',
    'Commercial, hospitality and residential construction',
    'Intensive progress reporting and client schedule discipline',
  ],
  techLinks: [P6_PRO_LINK, OPC_LINK],
  extra: [EPC_INDUSTRY_LINK, PLANNING_ENGINEER_ROLE_LINK],
});

export const uaeCountry = countryPage({
  slug: 'uae-primavera-p6-proxy-job-support',
  country: 'UAE',
  tz: 'Gulf Standard Time (GST)',
  title: 'UAE Primavera P6 Proxy Job Support | Planning Engineer Dubai | Proxy Tech Support',
  description:
    'UAE Primavera P6 proxy job support — real-time planning-engineer and project-controls help plus proxy interview assistance for construction, EPC, energy and infrastructure planning across Dubai and Abu Dhabi.',
  keywords: [
    'uae primavera p6 proxy job support', 'planning engineer dubai', 'planning engineer abu dhabi',
    'project controls uae', 'epc planning engineer uae', 'primavera p6 interview proxy dubai',
  ],
  h1: 'UAE Primavera P6 & Planning Engineer Proxy Job Support',
  tagline:
    'Real-time Primavera P6 and planning-engineer support for the UAE — Dubai and Abu Dhabi construction, ADNOC and energy EPC, and infrastructure — with proxy interview assistance aligned to Gulf Standard Time.',
  painIntro:
    'The UAE is a magnet for planning engineers across construction, EPC, energy and infrastructure. Progress reporting and client schedules are exacting. We support planners on live UAE projects and in interviews.',
  heroVariant:
    'UAE employers use Planning Engineer, Senior Planning Engineer, Civil/MEP Planning Engineer, Project Control Engineer and Cost Control Engineer. Work spans Dubai high-rise and infrastructure, ADNOC and energy EPC in Abu Dhabi, and major developments — with demanding client reporting. We align to GST and UAE market practice.',
  terminology: 'UAE role terms we align to include Planning Engineer, Senior Planning Engineer, Civil/MEP Planning Engineer, Project Control Engineer and Cost Control Engineer.',
  market: [
    'Dubai high-rise, mixed-use and infrastructure',
    'ADNOC and energy EPC in Abu Dhabi',
    'Oil & gas, petrochemical and industrial',
    'Airports, metro and transport infrastructure',
    'Hospitality, retail and residential developments',
    'Demanding client progress-reporting culture',
  ],
  techLinks: [P6_PRO_LINK, OPC_LINK],
  extra: [EPC_INDUSTRY_LINK, PLANNING_ENGINEER_ROLE_LINK],
});

export const qatarCountry = countryPage({
  slug: 'qatar-primavera-p6-proxy-job-support',
  country: 'Qatar',
  tz: 'Arabia Standard Time (AST)',
  title: 'Qatar Primavera P6 Proxy Job Support | Planning Engineer | Proxy Tech Support',
  description:
    'Qatar Primavera P6 proxy job support — real-time planning-engineer and project-controls help plus proxy interview assistance for LNG, energy, infrastructure and construction planning across Qatar.',
  keywords: [
    'qatar primavera p6 proxy job support', 'planning engineer qatar', 'project controls doha',
    'lng planning engineer qatar', 'epc planning engineer qatar', 'primavera p6 interview proxy qatar',
  ],
  h1: 'Qatar Primavera P6 & Planning Engineer Proxy Job Support',
  tagline:
    'Real-time Primavera P6 and planning-engineer support for Qatar — LNG expansion, energy and petrochemical, and infrastructure — with proxy interview assistance aligned to Arabia Standard Time.',
  painIntro:
    'Qatar’s LNG expansion and continued infrastructure investment keep planning engineers in strong demand. We support planners on live Qatari projects, especially in energy and LNG, and in interviews.',
  heroVariant:
    'Qatari demand is led by LNG expansion (Ras Laffan), energy and petrochemical EPC, and infrastructure. Titles follow the Gulf pattern — Planning Engineer, Senior Planning Engineer, Project Control Engineer. We align to AST and Qatari client reporting standards.',
  terminology: 'Qatari role terms we align to include Planning Engineer, Senior Planning Engineer, Civil/MEP Planning Engineer and Project Control Engineer.',
  market: [
    'LNG expansion at Ras Laffan and Mesaieed',
    'Energy, petrochemical and industrial EPC',
    'Infrastructure and public capital programmes',
    'Commercial and residential construction',
    'Marine and port works',
    'Gulf-standard client reporting discipline',
  ],
  techLinks: [P6_PRO_LINK, OPC_LINK],
  extra: [OILGAS_INDUSTRY_LINK],
});

export const omanCountry = countryPage({
  slug: 'oman-primavera-p6-proxy-job-support',
  country: 'Oman',
  tz: 'Gulf Standard Time (GST)',
  title: 'Oman Primavera P6 Proxy Job Support | Planning Engineer | Proxy Tech Support',
  description:
    'Oman Primavera P6 proxy job support — real-time planning-engineer and project-controls help plus proxy interview assistance for energy, industrial, infrastructure and green-hydrogen projects across Oman.',
  keywords: [
    'oman primavera p6 proxy job support', 'planning engineer oman', 'project controls muscat',
    'green hydrogen oman schedule', 'epc planning engineer oman', 'primavera p6 interview proxy oman',
  ],
  h1: 'Oman Primavera P6 & Planning Engineer Proxy Job Support',
  tagline:
    'Real-time Primavera P6 and planning-engineer support for Oman — energy and petrochemical, Duqm industrial, green hydrogen and infrastructure — with proxy interview assistance aligned to Gulf Standard Time.',
  painIntro:
    'Oman is investing in energy, industrial zones (Duqm), green hydrogen and infrastructure, sustaining demand for planning engineers. We support planners on live Omani projects and in interviews.',
  heroVariant:
    'Omani demand centres on energy and petrochemical, the Duqm industrial and port zone, emerging green-hydrogen megaprojects, and infrastructure. Titles follow the Gulf pattern. We align to GST and Omani client reporting standards.',
  terminology: 'Omani role terms we align to include Planning Engineer, Senior Planning Engineer and Project Control Engineer.',
  market: [
    'Energy, petrochemical and refining',
    'Duqm industrial zone and port',
    'Green-hydrogen megaprojects',
    'Infrastructure and tourism developments',
    'Mining and minerals',
    'Gulf-standard client reporting discipline',
  ],
  techLinks: [P6_PRO_LINK, OPC_LINK],
  extra: [OILGAS_INDUSTRY_LINK],
});

export const australiaCountry = countryPage({
  slug: 'australia-primavera-p6-proxy-job-support',
  country: 'Australia',
  tz: 'Australian Eastern, Central and Western',
  title: 'Australia Primavera P6 Proxy Job Support | Project Controls | Proxy Tech Support',
  description:
    'Australia Primavera P6 proxy job support — real-time planning and project-controls help plus proxy interview assistance for mining, shutdowns, infrastructure and energy projects across Perth, Sydney and Brisbane.',
  keywords: [
    'australia primavera p6 proxy job support', 'project scheduler australia', 'shutdown planner perth',
    'mining project controls australia', 'project controls specialist australia', 'primavera p6 interview proxy australia',
  ],
  h1: 'Australia Primavera P6 & Project Controls Proxy Job Support',
  tagline:
    'Real-time Primavera P6 and project-controls support for Australia — mining and shutdowns, infrastructure and energy — with proxy interview assistance across Australian time zones.',
  painIntro:
    'Australian planning is dominated by mining, shutdowns/turnarounds and major infrastructure, especially from Perth and the eastern seaboard. We support planners and schedulers on live Australian projects and in interviews.',
  heroVariant:
    'Australian employers use Project Planner, Project Scheduler, Shutdown Planner, Maintenance Planner and Project Controls Specialist. Mining and resources (Perth/WA), shutdowns, and east-coast infrastructure drive demand, with FIFO and seasonal constraints. We align to Australian time zones and market practice.',
  terminology: 'Australian role terms we align to include Project Planner, Project Scheduler, Shutdown Planner, Maintenance Planner and Project Controls Specialist.',
  market: [
    'Mining and resources (Perth and Western Australia)',
    'Plant shutdowns and turnarounds',
    'East-coast infrastructure and transit',
    'Energy, renewables and gas',
    'Commercial and industrial construction',
    'FIFO and seasonal scheduling constraints',
  ],
  techLinks: [P6_PRO_LINK, OPC_LINK],
  extra: [EXISTING.p6InterviewArticle],
});

export const singaporeCountry = countryPage({
  slug: 'singapore-primavera-p6-proxy-job-support',
  country: 'Singapore',
  tz: 'Singapore Standard Time (SGT)',
  title: 'Singapore Primavera P6 Proxy Job Support | Project Controls | Proxy Tech Support',
  description:
    'Singapore Primavera P6 proxy job support — real-time planning and project-controls help plus proxy interview assistance for semiconductor, data centre, petrochemical and infrastructure projects across Singapore.',
  keywords: [
    'singapore primavera p6 proxy job support', 'project controls singapore', 'planning engineer singapore',
    'semiconductor fab scheduler singapore', 'data centre planner singapore', 'primavera p6 interview proxy singapore',
  ],
  h1: 'Singapore Primavera P6 & Project Controls Proxy Job Support',
  tagline:
    'Real-time Primavera P6 and project-controls support for Singapore — semiconductor fabs, data centres, Jurong petrochemical and infrastructure — with proxy interview assistance aligned to SGT.',
  painIntro:
    'Singapore is an Asia-Pacific hub for semiconductor fabs, data centres and petrochemical, with demanding, world-class project-controls expectations. We support planners on live Singapore projects and in interviews.',
  heroVariant:
    'Singapore demand spans semiconductor fab construction, data centres, Jurong Island petrochemical, and public infrastructure. Project-controls standards are high and often MNC-driven. We align to SGT and international reporting practice.',
  terminology: 'In Singapore, common titles include Planning Engineer, Project Scheduler and Project Controls Engineer, often under MNC project-controls standards.',
  market: [
    'Semiconductor fab construction',
    'Data centre construction',
    'Jurong Island petrochemical and energy',
    'Public infrastructure and transit',
    'Pharmaceutical and biomedical facilities',
    'High, MNC-driven project-controls standards',
  ],
  techLinks: [P6_PRO_LINK, OPC_LINK],
});

export const malaysiaCountry = countryPage({
  slug: 'malaysia-primavera-p6-proxy-job-support',
  country: 'Malaysia',
  tz: 'Malaysia Standard Time (MYT)',
  title: 'Malaysia Primavera P6 Proxy Job Support | Project Controls | Proxy Tech Support',
  description:
    'Malaysia Primavera P6 proxy job support — real-time planning and project-controls help plus proxy interview assistance for oil & gas, data centre, semiconductor and infrastructure projects across Malaysia.',
  keywords: [
    'malaysia primavera p6 proxy job support', 'project controls malaysia', 'planning engineer kuala lumpur',
    'data centre planner johor', 'oil gas planning malaysia', 'primavera p6 interview proxy malaysia',
  ],
  h1: 'Malaysia Primavera P6 & Project Controls Proxy Job Support',
  tagline:
    'Real-time Primavera P6 and project-controls support for Malaysia — oil & gas, the Johor data-centre surge, semiconductor and infrastructure — with proxy interview assistance aligned to MYT.',
  painIntro:
    'Malaysia combines established oil & gas (Petronas) project controls with a fast-growing Johor data-centre market and semiconductor/electronics investment. We support planners on live Malaysian projects and in interviews.',
  heroVariant:
    'Malaysian demand spans oil & gas and petrochemical (Petronas and supply chain), the rapidly expanding Johor Bahru data-centre cluster, semiconductor/electronics in Penang, and infrastructure. We align to MYT and local market practice.',
  terminology: 'In Malaysia, common titles include Planning Engineer, Project Scheduler and Project Control Engineer.',
  market: [
    'Oil & gas and petrochemical (Petronas ecosystem)',
    'Johor Bahru data-centre surge',
    'Penang semiconductor and electronics',
    'Infrastructure and transit',
    'Commercial and industrial construction',
    'Regional EPC contracting base',
  ],
  techLinks: [P6_PRO_LINK, OPC_LINK],
  extra: [DATACENTRE_INDUSTRY_LINK],
});

export const switzerlandCountry = countryPage({
  slug: 'switzerland-primavera-p6-proxy-job-support',
  country: 'Switzerland',
  tz: 'Central European (CET/CEST)',
  title: 'Switzerland Primavera P6 Proxy Job Support | Pharma & Infrastructure | Proxy Tech Support',
  description:
    'Switzerland Primavera P6 proxy job support — real-time planning and project-controls help plus proxy interview assistance for pharmaceutical, infrastructure and industrial projects across Basel, Zurich and Geneva.',
  keywords: [
    'switzerland primavera p6 proxy job support', 'pharma planning switzerland', 'project controls zurich',
    'basel pharma facility schedule', 'infrastructure planning switzerland', 'primavera p6 interview proxy switzerland',
  ],
  h1: 'Switzerland Primavera P6 & Project Controls Proxy Job Support',
  tagline:
    'Real-time Primavera P6 and project-controls support for Switzerland — pharmaceutical and life-sciences (Basel), infrastructure and industrial — with proxy interview assistance aligned to CET/CEST.',
  painIntro:
    'Switzerland’s pharmaceutical and life-sciences sector (Basel) and major infrastructure (tunnels, rail) sustain demand for high-quality planning and project controls. We support planners on live Swiss projects and in interviews.',
  heroVariant:
    'Swiss demand is led by pharma/life-sciences facilities (Basel region — Roche, Novartis supply chain), infrastructure and tunnelling, and industrial projects — with exacting quality and CQV content. We provide English-language support aligned to CET/CEST and Swiss standards.',
  terminology: 'In Switzerland, common titles include Project Scheduler, Planning Engineer and Project Controls Engineer, often with strong pharma/CQV content.',
  market: [
    'Pharmaceutical and life-sciences facilities (Basel)',
    'Infrastructure, rail and tunnelling',
    'Industrial and precision-manufacturing facilities',
    'Energy and utilities',
    'Commercial construction',
    'High-quality, CQV-driven schedules',
  ],
  techLinks: [P6_PRO_LINK, OPC_LINK],
});

export const denmarkCountry = countryPage({
  slug: 'denmark-primavera-p6-proxy-job-support',
  country: 'Denmark',
  tz: 'Central European (CET/CEST)',
  title: 'Denmark Primavera P6 Proxy Job Support | Offshore Wind & Pharma | Proxy Tech Support',
  description:
    'Denmark Primavera P6 proxy job support — real-time planning and project-controls help plus proxy interview assistance for offshore wind, pharmaceutical and infrastructure projects across Copenhagen and Kalundborg.',
  keywords: [
    'denmark primavera p6 proxy job support', 'offshore wind planning denmark', 'project controls copenhagen',
    'pharma facility schedule kalundborg', 'infrastructure planning denmark', 'primavera p6 interview proxy denmark',
  ],
  h1: 'Denmark Primavera P6 & Project Controls Proxy Job Support',
  tagline:
    'Real-time Primavera P6 and project-controls support for Denmark — offshore wind, pharmaceutical (Novo Nordisk expansion), and infrastructure — with proxy interview assistance aligned to CET/CEST.',
  painIntro:
    'Denmark leads European offshore wind and is investing heavily in pharmaceutical capacity (Kalundborg). Both drive demand for strong planning and project controls. We support planners on live Danish projects and in interviews.',
  heroVariant:
    'Danish demand centres on offshore wind (development and installation), large-scale pharmaceutical facility expansion (Kalundborg/Novo Nordisk supply chain), and infrastructure. We provide English-language support aligned to CET/CEST and Danish market practice.',
  terminology: 'In Denmark, project teams commonly use English titles — Project Scheduler, Planning Engineer, Project Controls Engineer.',
  market: [
    'Offshore wind development and installation',
    'Large-scale pharmaceutical facility expansion (Kalundborg)',
    'Infrastructure and energy',
    'Industrial and manufacturing',
    'Power-to-X and green-energy projects',
    'CQV and commissioning-driven pharma schedules',
  ],
  techLinks: [P6_PRO_LINK, OPC_LINK],
});

export const primaveraCountryPages: LandingPageConfig[] = [
  usaCountry,
  canadaCountry,
  ukCountry,
  irelandCountry,
  germanyCountry,
  netherlandsCountry,
  saudiCountry,
  uaeCountry,
  qatarCountry,
  omanCountry,
  australiaCountry,
  singaporeCountry,
  malaysiaCountry,
  switzerlandCountry,
  denmarkCountry,
];

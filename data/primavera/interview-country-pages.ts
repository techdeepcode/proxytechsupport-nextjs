import type { LandingPageConfig, LandingRelatedLink } from '../landing-pages';
import {
  interviewPage,
  interviewCountryFaqs,
  relatedLinks,
  EXISTING,
  PC_MASTER_HUB_LINK,
  INTERVIEW_HUB_LINK,
  KNOWLEDGE_HUB_LINK,
  P6_SCHEDULER_INTERVIEW_LINK,
  PLANNING_ENGINEER_INTERVIEW_LINK,
  PROJECT_SCHEDULER_INTERVIEW_LINK,
  TECH_EXERCISES_LINK,
  P6_INTERVIEW_USA_LINK,
  P6_INTERVIEW_UK_LINK,
} from './interview-shared';

/**
 * Additive country-level Primavera P6 / project-controls INTERVIEW proxy support pages.
 * Extends interview coverage to the countries the Job Support cluster already serves (and the
 * priority market New Zealand), beyond the five country interview pages that already exist
 * (USA, UK, Saudi Arabia, UAE, Australia). Interview intent only. India is deliberately excluded.
 */

type CountryDef = {
  token: string;            // slug suffix, e.g. 'canada'
  country: string;
  tz: string;
  jobHref: string;          // existing Job Support country page to cross-link
  tagline: string;
  focus: string;            // original local market context
  heroVariant: string;
  cases: string[];
  keywords: string[];
};

const COUNTRY_DEFS: CountryDef[] = [
  {
    token: 'canada',
    country: 'Canada',
    tz: 'Eastern, Central, Mountain and Pacific (ET–PT) business hours',
    jobHref: '/canada-primavera-p6-proxy-job-support/',
    tagline:
      'Real-time Primavera P6 and project-controls interview support and mock interviews for planning, scheduling and controls roles across Canada — mining, oil sands, LNG, transit, nuclear and hyperscale data-centre programmes.',
    focus:
      'Canadian hiring spans Alberta oil sands and LNG, Ontario/Québec transit and nuclear refurbishment, and a fast-growing data-centre build-out — so interviews mix heavy-industry turnaround scheduling with infrastructure and mission-critical delivery.',
    heroVariant:
      'We prepare you for Canadian planning and project-controls interviews — IMS discipline, EVM and progress measurement, resource and cost loading, and the AACE-aligned terminology Canadian owners and EPCs favour — with mock interviews and discreet real-time guidance calibrated to the employer and province.',
    cases: [
      'Oil sands and LNG turnaround/EPC scheduling scenarios',
      'Transit, rail and nuclear-refurbishment interview topics',
      'EVM, progress measurement and cost-loading questions',
      'Data-centre and mission-critical sequence scenarios',
      'Bilingual (EN/FR) interview contexts in Québec',
      'AACE-aligned project-controls terminology',
    ],
    keywords: ['canada primavera p6 interview proxy support', 'project controls interview canada', 'planning engineer interview canada', 'scheduler interview toronto calgary', 'primavera p6 interview canada'],
  },
  {
    token: 'ireland',
    country: 'Ireland',
    tz: 'Irish Standard Time (GMT/IST) business hours',
    jobHref: '/ireland-primavera-p6-proxy-job-support/',
    tagline:
      'Real-time Primavera P6 and project-controls interview support and mock interviews for planning and scheduling roles across Ireland — hyperscale data centres, pharma/biopharma and semiconductor facilities.',
    focus:
      'Ireland is one of Europe’s densest hubs for hyperscale data centres, GMP pharma/biopharma plants and semiconductor fabs, so planning interviews lean heavily on mission-critical commissioning, cleanroom sequencing and MEP-intensive delivery.',
    heroVariant:
      'We prepare you for Irish planning and controls interviews — data-centre Level 1–5 commissioning and IST, GMP/cleanroom sequencing, long-lead MEP coordination — plus the universal Primavera P6 fundamentals, with employer-calibrated mock interviews and real-time guidance.',
    cases: [
      'Hyperscale data-centre commissioning (L1–L5) and IST scenarios',
      'GMP pharma / biopharma cleanroom sequencing questions',
      'Semiconductor fab fit-out and tool-install scheduling',
      'Long-lead MEP coordination and interface management',
      'Main-contractor vs owner project-controls expectations',
      'Primavera P6 fundamentals and DCMA quality',
    ],
    keywords: ['ireland primavera p6 interview proxy support', 'project controls interview ireland', 'data centre scheduler interview dublin', 'planning engineer interview ireland', 'pharma scheduler interview ireland'],
  },
  {
    token: 'germany',
    country: 'Germany',
    tz: 'Central European Time (CET/CEST) business hours',
    jobHref: '/germany-primavera-p6-proxy-job-support/',
    tagline:
      'Real-time Primavera P6 and project-controls interview support and mock interviews for planning and scheduling roles across Germany — automotive and battery gigafactories, chemical/process plants, rail and energy infrastructure.',
    focus:
      'German hiring centres on automotive and battery gigafactories, large chemical and process plants, rail and grid infrastructure, and a growing data-centre market around Frankfurt — with a strong emphasis on rigorous, documented scheduling and controls process.',
    heroVariant:
      'We prepare you for German planning and controls interviews — gigafactory and process-plant sequencing, rail and grid programmes, and the structured, standards-driven controls approach German owners expect — with mock interviews and discreet real-time guidance, including English-language interviews common at international employers.',
    cases: [
      'Automotive / battery gigafactory ramp-up scheduling',
      'Chemical and process-plant EPC and turnaround scenarios',
      'Rail, grid and energy-infrastructure interview topics',
      'Frankfurt data-centre delivery scenarios',
      'Rigorous documentation and controls-process questions',
      'English-language interviews at international employers',
    ],
    keywords: ['germany primavera p6 interview proxy support', 'project controls interview germany', 'planning engineer interview frankfurt', 'scheduler interview berlin munich', 'primavera p6 interview germany'],
  },
  {
    token: 'netherlands',
    country: 'Netherlands',
    tz: 'Central European Time (CET/CEST) business hours',
    jobHref: '/netherlands-primavera-p6-proxy-job-support/',
    tagline:
      'Real-time Primavera P6 and project-controls interview support and mock interviews for planning and scheduling roles across the Netherlands — ports and energy, offshore wind, semiconductors and data centres.',
    focus:
      'Dutch hiring is driven by the Rotterdam port and energy complex, offshore wind, the Eindhoven/Brainport semiconductor ecosystem and Amsterdam data centres — so interviews emphasise marine/offshore sequencing, energy-transition projects and high-tech facility delivery.',
    heroVariant:
      'We prepare you for Netherlands planning and controls interviews — offshore wind and marine sequencing, port/energy EPC, semiconductor tool-install and data-centre delivery — with employer-calibrated mock interviews and real-time guidance, in the English-language interviews common across Dutch employers.',
    cases: [
      'Offshore wind and marine construction scheduling scenarios',
      'Rotterdam port / energy-transition EPC topics',
      'Semiconductor (Brainport) tool-install sequencing',
      'Amsterdam data-centre delivery scenarios',
      'Interface and weather-window risk questions',
      'Primavera P6 fundamentals and schedule risk',
    ],
    keywords: ['netherlands primavera p6 interview proxy support', 'project controls interview netherlands', 'offshore wind scheduler interview', 'planning engineer interview amsterdam rotterdam', 'primavera p6 interview netherlands'],
  },
  {
    token: 'qatar',
    country: 'Qatar',
    tz: 'Arabian Standard Time (AST, GMT+3) business hours',
    jobHref: '/qatar-primavera-p6-proxy-job-support/',
    tagline:
      'Real-time Primavera P6 and project-controls interview support and mock interviews for planning and scheduling roles across Qatar — LNG expansion, oil & gas, infrastructure and major capital programmes.',
    focus:
      'Qatar’s hiring is anchored by the North Field LNG expansion, downstream and petrochemical projects, and ongoing infrastructure — so planning interviews emphasise large-scale EPC, long-lead procurement and owner/PMC reporting discipline.',
    heroVariant:
      'We prepare you for Qatar planning and controls interviews — LNG and oil & gas EPC sequencing, long-lead procurement, and the PMC/owner reporting standards used on Gulf megaprojects — with mock interviews and discreet real-time guidance aligned to AST interview times.',
    cases: [
      'LNG expansion and gas-processing EPC scenarios',
      'Downstream / petrochemical scheduling questions',
      'Long-lead procurement and interface management',
      'PMC and owner project-controls reporting expectations',
      'Infrastructure and major-programme interview topics',
      'Primavera P6 fundamentals, EVM and DCMA quality',
    ],
    keywords: ['qatar primavera p6 interview proxy support', 'project controls interview qatar', 'lng scheduler interview doha', 'planning engineer interview qatar', 'primavera p6 interview doha'],
  },
  {
    token: 'oman',
    country: 'Oman',
    tz: 'Gulf Standard Time (GST, GMT+4) business hours',
    jobHref: '/oman-primavera-p6-proxy-job-support/',
    tagline:
      'Real-time Primavera P6 and project-controls interview support and mock interviews for planning and scheduling roles across Oman — oil & gas, downstream at Duqm/Sohar, green-hydrogen and infrastructure.',
    focus:
      'Oman’s pipeline centres on oil & gas, the Duqm and Sohar industrial/downstream zones, emerging green-hydrogen megaprojects and transport infrastructure — so interviews emphasise EPC sequencing, industrial-zone delivery and energy-transition programmes.',
    heroVariant:
      'We prepare you for Oman planning and controls interviews — upstream/downstream EPC, industrial-zone and green-hydrogen programmes, and Gulf PMC/owner reporting standards — with mock interviews and real-time guidance aligned to GST interview times.',
    cases: [
      'Oil & gas upstream and downstream EPC scenarios',
      'Duqm / Sohar industrial-zone delivery topics',
      'Green-hydrogen and energy-transition megaproject scheduling',
      'Transport and infrastructure interview questions',
      'PMC/owner reporting and progress-measurement expectations',
      'Primavera P6 fundamentals and schedule recovery',
    ],
    keywords: ['oman primavera p6 interview proxy support', 'project controls interview oman', 'planning engineer interview muscat', 'green hydrogen scheduler interview oman', 'primavera p6 interview oman'],
  },
  {
    token: 'singapore',
    country: 'Singapore',
    tz: 'Singapore Time (SGT, GMT+8) business hours',
    jobHref: '/singapore-primavera-p6-proxy-job-support/',
    tagline:
      'Real-time Primavera P6 and project-controls interview support and mock interviews for planning and scheduling roles across Singapore — data centres, semiconductors, pharma, rail and the Jurong Island energy/chemical complex.',
    focus:
      'Singapore is a regional hub for data centres, semiconductor fabs, pharma/biologics, rail (incl. cross-border links) and the Jurong Island chemical/energy complex — so planning interviews emphasise high-tech facility delivery, strict interface control and dense-urban construction logistics.',
    heroVariant:
      'We prepare you for Singapore planning and controls interviews — fab and data-centre delivery, GMP pharma, Jurong Island EPC and rail — with employer-calibrated mock interviews and real-time guidance aligned to SGT and the English-language interview norm.',
    cases: [
      'Semiconductor fab and data-centre delivery scenarios',
      'Jurong Island chemical/energy EPC topics',
      'GMP pharma / biologics cleanroom sequencing',
      'Rail and dense-urban construction logistics',
      'Interface control and constraint-driven scheduling',
      'Primavera P6 fundamentals and EVM',
    ],
    keywords: ['singapore primavera p6 interview proxy support', 'project controls interview singapore', 'data centre scheduler interview singapore', 'planning engineer interview singapore', 'primavera p6 interview singapore'],
  },
  {
    token: 'malaysia',
    country: 'Malaysia',
    tz: 'Malaysia Time (MYT, GMT+8) business hours',
    jobHref: '/malaysia-primavera-p6-proxy-job-support/',
    tagline:
      'Real-time Primavera P6 and project-controls interview support and mock interviews for planning and scheduling roles across Malaysia — oil & gas, the Johor–Singapore data-centre surge, semiconductors (Penang) and infrastructure.',
    focus:
      'Malaysian hiring spans oil & gas (upstream and downstream), the rapid Johor Bahru data-centre surge, the Penang semiconductor cluster and transport infrastructure — so interviews mix EPC sequencing with mission-critical and high-tech facility delivery.',
    heroVariant:
      'We prepare you for Malaysian planning and controls interviews — oil & gas EPC, hyperscale data-centre delivery in Johor, Penang semiconductor fit-out and infrastructure — with mock interviews and real-time guidance aligned to MYT interview times.',
    cases: [
      'Oil & gas upstream/downstream EPC scenarios',
      'Johor Bahru hyperscale data-centre delivery topics',
      'Penang semiconductor fit-out and tool-install scheduling',
      'Infrastructure and transport interview questions',
      'Owner/PMC progress and cost-reporting expectations',
      'Primavera P6 fundamentals and schedule quality',
    ],
    keywords: ['malaysia primavera p6 interview proxy support', 'project controls interview malaysia', 'data centre scheduler interview johor', 'planning engineer interview kuala lumpur', 'primavera p6 interview malaysia'],
  },
  {
    token: 'switzerland',
    country: 'Switzerland',
    tz: 'Central European Time (CET/CEST) business hours',
    jobHref: '/switzerland-primavera-p6-proxy-job-support/',
    tagline:
      'Real-time Primavera P6 and project-controls interview support and mock interviews for planning and scheduling roles across Switzerland — pharma/life sciences, precision manufacturing, rail/tunnels and energy infrastructure.',
    focus:
      'Swiss hiring is driven by Basel/Zurich pharma and life sciences, precision manufacturing, complex rail and tunnel infrastructure, and energy projects — so interviews emphasise GMP facility delivery, high-precision sequencing and rigorous, quality-led controls.',
    heroVariant:
      'We prepare you for Swiss planning and controls interviews — GMP pharma facility delivery, precision manufacturing, rail/tunnel programmes — and the meticulous, documentation-driven controls approach Swiss employers expect, with mock interviews and real-time guidance (EN/DE/FR contexts).',
    cases: [
      'GMP pharma / life-sciences facility sequencing',
      'Precision-manufacturing and cleanroom scenarios',
      'Rail and tunnel infrastructure interview topics',
      'Quality-led, documentation-heavy controls questions',
      'Multilingual (EN/DE/FR) interview contexts',
      'Primavera P6 fundamentals and schedule risk',
    ],
    keywords: ['switzerland primavera p6 interview proxy support', 'project controls interview switzerland', 'pharma scheduler interview basel zurich', 'planning engineer interview switzerland', 'primavera p6 interview switzerland'],
  },
  {
    token: 'denmark',
    country: 'Denmark',
    tz: 'Central European Time (CET/CEST) business hours',
    jobHref: '/denmark-primavera-p6-proxy-job-support/',
    tagline:
      'Real-time Primavera P6 and project-controls interview support and mock interviews for planning and scheduling roles across Denmark — offshore wind, Power-to-X, pharma and major infrastructure.',
    focus:
      'Denmark is a global centre for offshore wind and Power-to-X (green hydrogen/e-fuels), alongside pharma at Kalundborg and major infrastructure — so planning interviews emphasise offshore/marine sequencing, energy-transition programmes and weather-window risk.',
    heroVariant:
      'We prepare you for Danish planning and controls interviews — offshore wind and Power-to-X sequencing, GMP pharma, and infrastructure — with mock interviews and real-time guidance, in the English-language interviews common at Danish energy employers.',
    cases: [
      'Offshore wind and marine-installation sequencing',
      'Power-to-X / green-hydrogen megaproject scheduling',
      'GMP pharma (Kalundborg) facility delivery',
      'Weather-window and marine-risk scheduling questions',
      'Energy-transition programme interview topics',
      'Primavera P6 fundamentals and Monte Carlo risk',
    ],
    keywords: ['denmark primavera p6 interview proxy support', 'project controls interview denmark', 'offshore wind scheduler interview denmark', 'planning engineer interview copenhagen', 'primavera p6 interview denmark'],
  },
  {
    token: 'new-zealand',
    country: 'New Zealand',
    tz: 'New Zealand Time (NZST/NZDT, GMT+12/13) business hours',
    jobHref: '/job-support-newzealand/',
    tagline:
      'Real-time Primavera P6 and project-controls interview support and mock interviews for planning and scheduling roles across New Zealand — transport and water infrastructure, energy, seismic-resilient construction and data centres.',
    focus:
      'New Zealand hiring is driven by transport and three-waters infrastructure, renewable energy, seismic-resilient construction and an emerging data-centre market — so interviews emphasise infrastructure delivery, resilience/ consenting constraints and pragmatic resource-constrained scheduling.',
    heroVariant:
      'We prepare you for New Zealand planning and controls interviews — infrastructure and water programmes, renewable energy, seismic-resilient and data-centre delivery — with mock interviews and real-time guidance aligned to NZ interview times.',
    cases: [
      'Transport and three-waters infrastructure scenarios',
      'Renewable-energy and grid interview topics',
      'Seismic-resilience and consenting-constraint scheduling',
      'Emerging data-centre delivery scenarios',
      'Resource-constrained, pragmatic scheduling questions',
      'Primavera P6 fundamentals and progress reporting',
    ],
    keywords: ['new zealand primavera p6 interview proxy support', 'project controls interview new zealand', 'planning engineer interview auckland', 'scheduler interview wellington', 'primavera p6 interview new zealand'],
  },
];

function countryInterviewPage(d: CountryDef): LandingPageConfig {
  const jobLink: LandingRelatedLink = { label: `${d.country} Primavera P6 job support`, href: d.jobHref };
  // Two sibling interview-country anchors for geo cross-linking (avoid self-link).
  const geoLinks: LandingRelatedLink[] =
    d.token === 'canada' || d.token === 'ireland'
      ? [P6_INTERVIEW_USA_LINK, P6_INTERVIEW_UK_LINK]
      : [P6_INTERVIEW_UK_LINK, P6_INTERVIEW_USA_LINK];
  return interviewPage({
    slug: `primavera-p6-interview-proxy-support-${d.token}`,
    title: `${d.country} Primavera P6 Interview Proxy Support | Proxy Tech Support`,
    description:
      `${d.country} Primavera P6 and project-controls interview proxy support — real-time interview guidance and mock interviews for planning-engineer, scheduler and controls roles, calibrated to ${d.country} employers, software and reporting standards. Authorized preparation only; no guaranteed selection.`,
    keywords: d.keywords,
    h1: `${d.country} Primavera P6 & Project Controls Interview Proxy Support`,
    tagline: d.tagline,
    painIntro:
      `Planning and project-controls interviews in ${d.country} are competitive and technical. We prepare you for the exact topics, software and scenarios ${d.country} employers test — and back you live.`,
    heroVariant: d.heroVariant,
    faqs: interviewCountryFaqs(d.country, d.tz),
    useCasesTitle: `${d.country} Planning & Controls Interviews — What We Prepare You For`,
    cases: d.cases,
    proxyTitle: `${d.country} Interview Proxy Support & Mock Interviews`,
    proxyIntro:
      `We combine employer-calibrated mock interviews with discreet real-time guidance during your live ${d.country} interview — always as authorized preparation and coaching, never impersonation or covert assessment participation.`,
    proxyPoints: [
      `Mock interviews calibrated to ${d.country} employers and formats`,
      'Live, discreet guidance on CPM, EVM, DCMA, risk and scenarios',
      'Primavera P6 practical-exercise preparation',
      'Confidential, authorized, no guaranteed-outcome promises',
    ],
    relatedLinks: relatedLinks({
      geoLinks,
      techLinks: [P6_SCHEDULER_INTERVIEW_LINK, PLANNING_ENGINEER_INTERVIEW_LINK],
      problemLink: INTERVIEW_HUB_LINK,
      proxyLink: EXISTING.proxyInterviewSupport,
      additionalLinks: [PC_MASTER_HUB_LINK, KNOWLEDGE_HUB_LINK, TECH_EXERCISES_LINK, PROJECT_SCHEDULER_INTERVIEW_LINK, jobLink],
    }),
    timezoneNote: `Interview support aligned with ${d.tz}, including early-morning and evening rounds.`,
  });
}

export const primaveraInterviewCountryPages: LandingPageConfig[] = COUNTRY_DEFS.map(countryInterviewPage);

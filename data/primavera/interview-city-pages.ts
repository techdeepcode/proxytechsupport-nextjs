import type { LandingPageConfig, LandingRelatedLink } from '../landing-pages';
import {
  interviewPage,
  interviewCityFaqs,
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
 * Additive city-level Primavera P6 / project-controls INTERVIEW proxy support pages. Mirrors the
 * existing Job Support city registry (the source of truth) with interview-intent pages, each
 * carrying a distinct local engineering/hiring angle (no location-swapped duplication). City
 * pages nest under their country's interview page in breadcrumbs. Interview intent only.
 */

export type InterviewCityMeta = { city: string; country: string; countrySlug: string };

type CityDef = {
  cityToken: string;        // slug prefix, e.g. 'washington-dc'
  city: string;
  country: string;
  countryToken: string;     // interview country page suffix, e.g. 'usa'
  focus: string;            // distinct local interview/hiring angle
  cases: string[];
  keywords: string[];
};

const CITY_DEFS: CityDef[] = [
  // ─── USA ──────────────────────────────────────────────────────────────────
  { cityToken: 'houston', city: 'Houston', country: 'USA', countryToken: 'usa',
    focus: 'Houston interviews skew to LNG, refining and petrochemical EPC and turnarounds — the energy capital’s contractors and owners test heavy-industry scheduling and shutdown delivery.',
    cases: ['LNG and refinery EPC scheduling scenarios', 'Turnaround / shutdown planning questions', 'Oil & gas progress and cost-loading topics', 'EPC contractor vs owner controls expectations', 'Negative-float and recovery scenarios', 'Primavera P6 fundamentals and EVM'],
    keywords: ['houston primavera p6 interview proxy support', 'lng scheduler interview houston', 'epc planning engineer interview houston', 'project controls interview houston'] },
  { cityToken: 'ashburn', city: 'Ashburn', country: 'USA', countryToken: 'usa',
    focus: 'Ashburn is the heart of "Data Center Alley", so interviews are dominated by hyperscale and colocation delivery — fast-track MEP, commissioning and long-lead electrical gear.',
    cases: ['Hyperscale/colocation data-centre delivery scenarios', 'MEP density and fast-track sequencing', 'Level 1–5 commissioning and IST questions', 'Long-lead electrical/generator procurement', 'Mission-critical milestone and interface topics', 'Primavera P6 fundamentals and schedule quality'],
    keywords: ['ashburn primavera p6 interview proxy support', 'data center scheduler interview ashburn', 'mission critical scheduler interview virginia', 'project controls interview ashburn'] },
  { cityToken: 'dallas', city: 'Dallas', country: 'USA', countryToken: 'usa',
    focus: 'Dallas–Fort Worth interviews span commercial and mixed-use construction, data centres, aviation and a deep EPC/engineering base across North Texas.',
    cases: ['Commercial and mixed-use construction scenarios', 'Data-centre and aviation delivery topics', 'Resource-loading and look-ahead questions', 'GC vs owner/developer controls expectations', 'Progress reporting and S-curve topics', 'Primavera P6 fundamentals and CPM'],
    keywords: ['dallas primavera p6 interview proxy support', 'project controls interview dallas', 'construction scheduler interview dallas fort worth', 'planning engineer interview dallas'] },
  { cityToken: 'austin', city: 'Austin', country: 'USA', countryToken: 'usa',
    focus: 'Austin interviews are driven by semiconductor fabs and advanced manufacturing alongside fast commercial growth — tool-install sequencing and cleanroom delivery feature heavily.',
    cases: ['Semiconductor fab and tool-install sequencing', 'Cleanroom and advanced-manufacturing delivery', 'Fast-track commercial construction scenarios', 'Long-lead and interface-management questions', 'Constraint-driven scheduling topics', 'Primavera P6 fundamentals and schedule risk'],
    keywords: ['austin primavera p6 interview proxy support', 'semiconductor scheduler interview austin', 'project controls interview austin', 'planning engineer interview austin'] },
  { cityToken: 'phoenix', city: 'Phoenix', country: 'USA', countryToken: 'usa',
    focus: 'Phoenix/Chandler/Mesa interviews are powered by a semiconductor and data-centre megaproject wave, with heavy fab fit-out and mission-critical delivery demand.',
    cases: ['Semiconductor fab megaproject scheduling', 'Data-centre delivery and commissioning topics', 'Tool-install and cleanroom sequencing', 'Long-lead procurement and interface questions', 'Resource and manpower-ramp scenarios', 'Primavera P6 fundamentals and EVM'],
    keywords: ['phoenix primavera p6 interview proxy support', 'semiconductor scheduler interview phoenix', 'data center scheduler interview arizona', 'project controls interview phoenix'] },
  { cityToken: 'new-york', city: 'New York', country: 'USA', countryToken: 'usa',
    focus: 'New York interviews emphasise dense-urban high-rise, transit/infrastructure and complex phasing/logistics under tight site and regulatory constraints.',
    cases: ['High-rise and dense-urban construction scenarios', 'Transit and infrastructure interview topics', 'Phasing, logistics and site-constraint questions', 'Interface and stakeholder-heavy scheduling', 'Progress and variance reporting topics', 'Primavera P6 fundamentals and CPM'],
    keywords: ['new york primavera p6 interview proxy support', 'construction scheduler interview new york', 'project controls interview nyc', 'planning engineer interview new york'] },
  { cityToken: 'chicago', city: 'Chicago', country: 'USA', countryToken: 'usa',
    focus: 'Chicago interviews span commercial construction, infrastructure, rail and industrial/manufacturing across the Midwest hub.',
    cases: ['Commercial and infrastructure construction scenarios', 'Rail and transit scheduling topics', 'Industrial/manufacturing delivery questions', 'Resource-loading and recovery scenarios', 'Reporting and look-ahead topics', 'Primavera P6 fundamentals and DCMA quality'],
    keywords: ['chicago primavera p6 interview proxy support', 'project controls interview chicago', 'construction scheduler interview chicago', 'planning engineer interview chicago'] },
  { cityToken: 'atlanta', city: 'Atlanta', country: 'USA', countryToken: 'usa',
    focus: 'Atlanta interviews are driven by a surging data-centre market, commercial construction and logistics/aviation infrastructure across the Southeast.',
    cases: ['Data-centre delivery and commissioning scenarios', 'Commercial construction scheduling topics', 'Logistics and aviation infrastructure questions', 'Fast-track and manpower-ramp scenarios', 'Progress and cost-reporting topics', 'Primavera P6 fundamentals and EVM'],
    keywords: ['atlanta primavera p6 interview proxy support', 'data center scheduler interview atlanta', 'project controls interview atlanta', 'planning engineer interview atlanta'] },
  { cityToken: 'seattle', city: 'Seattle', country: 'USA', countryToken: 'usa',
    focus: 'Seattle interviews span aerospace, data centres, commercial construction and infrastructure across the Pacific Northwest.',
    cases: ['Aerospace and advanced-manufacturing scenarios', 'Data-centre and commercial delivery topics', 'Infrastructure scheduling questions', 'Interface and long-lead topics', 'Resource and reporting scenarios', 'Primavera P6 fundamentals and schedule risk'],
    keywords: ['seattle primavera p6 interview proxy support', 'project controls interview seattle', 'aerospace scheduler interview seattle', 'planning engineer interview seattle'] },
  { cityToken: 'washington-dc', city: 'Washington DC', country: 'USA', countryToken: 'usa',
    focus: 'Washington DC metro interviews mix federal/government capital programmes, data centres and transit — with an emphasis on EVM, compliance and documented controls.',
    cases: ['Federal/government capital-programme scenarios', 'EVM and compliance-driven controls questions', 'Data-centre and transit delivery topics', 'IMS and DCMA schedule-quality questions', 'Progress and earned-value reporting topics', 'Primavera P6 fundamentals and EVM'],
    keywords: ['washington dc primavera p6 interview proxy support', 'federal scheduler interview washington dc', 'project controls interview dc', 'evm analyst interview washington'] },
  // ─── Canada ─────────────────────────────────────────────────────────────────
  { cityToken: 'toronto', city: 'Toronto', country: 'Canada', countryToken: 'canada',
    focus: 'Toronto interviews span transit expansion, nuclear refurbishment, commercial high-rise and a growing data-centre market across the GTA.',
    cases: ['Transit-expansion and rail scheduling scenarios', 'Nuclear-refurbishment outage topics', 'High-rise and commercial delivery questions', 'Data-centre delivery scenarios', 'EVM and progress-measurement topics', 'Primavera P6 fundamentals and AACE terminology'],
    keywords: ['toronto primavera p6 interview proxy support', 'project controls interview toronto', 'transit scheduler interview toronto', 'planning engineer interview toronto'] },
  { cityToken: 'calgary', city: 'Calgary', country: 'Canada', countryToken: 'canada',
    focus: 'Calgary interviews are anchored by oil sands, energy and pipelines — heavy-industry EPC, turnarounds and energy-transition programmes.',
    cases: ['Oil sands and pipeline EPC scenarios', 'Turnaround and shutdown planning questions', 'Energy-transition/carbon-capture topics', 'Cost-loading and EVM scenarios', 'Recovery and acceleration questions', 'Primavera P6 fundamentals and DCMA quality'],
    keywords: ['calgary primavera p6 interview proxy support', 'oil sands scheduler interview calgary', 'project controls interview calgary', 'planning engineer interview calgary'] },
  { cityToken: 'vancouver', city: 'Vancouver', country: 'Canada', countryToken: 'canada',
    focus: 'Vancouver interviews span transit/infrastructure, LNG (BC), commercial high-rise and renewable energy across British Columbia.',
    cases: ['Transit and infrastructure scheduling scenarios', 'LNG and energy EPC topics', 'High-rise and mixed-use delivery questions', 'Interface and consenting-constraint scenarios', 'Progress and reporting topics', 'Primavera P6 fundamentals and CPM'],
    keywords: ['vancouver primavera p6 interview proxy support', 'project controls interview vancouver', 'lng scheduler interview bc', 'planning engineer interview vancouver'] },
  // ─── UK ───────────────────────────────────────────────────────────────────
  { cityToken: 'london', city: 'London', country: 'UK', countryToken: 'uk',
    focus: 'London interviews span major infrastructure, rail, commercial high-rise, data centres and nuclear — with strong NEC/contract and programme-controls emphasis.',
    cases: ['Major infrastructure and rail scheduling scenarios', 'High-rise and commercial delivery topics', 'Data-centre delivery questions', 'NEC/contract-aware programme-controls topics', 'EVM and reporting scenarios', 'Primavera P6 fundamentals and DCMA quality'],
    keywords: ['london primavera p6 interview proxy support', 'project controls interview london', 'planning engineer interview london', 'rail scheduler interview london'] },
  { cityToken: 'manchester', city: 'Manchester', country: 'UK', countryToken: 'uk',
    focus: 'Manchester and the North West interviews span infrastructure, nuclear, commercial construction and a growing data-centre/industrial base.',
    cases: ['Infrastructure and rail scheduling scenarios', 'Nuclear and energy delivery topics', 'Commercial and industrial construction questions', 'Resource-loading and recovery scenarios', 'Progress and look-ahead reporting topics', 'Primavera P6 fundamentals and CPM'],
    keywords: ['manchester primavera p6 interview proxy support', 'project controls interview manchester', 'planning engineer interview manchester', 'scheduler interview north west uk'] },
  { cityToken: 'aberdeen', city: 'Aberdeen', country: 'UK', countryToken: 'uk',
    focus: 'Aberdeen interviews are driven by oil & gas and offshore energy — offshore/subsea sequencing, decommissioning and the energy transition to offshore wind.',
    cases: ['Offshore oil & gas and subsea sequencing', 'Decommissioning scheduling scenarios', 'Offshore-wind energy-transition topics', 'Weather-window and marine-risk questions', 'Cost and progress-measurement topics', 'Primavera P6 fundamentals and schedule risk'],
    keywords: ['aberdeen primavera p6 interview proxy support', 'oil gas scheduler interview aberdeen', 'offshore scheduler interview aberdeen', 'project controls interview aberdeen'] },
  // ─── Ireland ────────────────────────────────────────────────────────────────
  { cityToken: 'dublin', city: 'Dublin', country: 'Ireland', countryToken: 'ireland',
    focus: 'Dublin interviews are dominated by hyperscale data centres, pharma/biopharma and semiconductor facilities — mission-critical commissioning and GMP sequencing lead.',
    cases: ['Hyperscale data-centre commissioning (L1–L5) scenarios', 'GMP pharma / biopharma sequencing topics', 'Semiconductor fit-out questions', 'Long-lead MEP coordination topics', 'Interface and milestone scenarios', 'Primavera P6 fundamentals and schedule quality'],
    keywords: ['dublin primavera p6 interview proxy support', 'data centre scheduler interview dublin', 'pharma scheduler interview dublin', 'project controls interview dublin'] },
  { cityToken: 'cork', city: 'Cork', country: 'Ireland', countryToken: 'ireland',
    focus: 'Cork interviews are driven by pharma/biopharma and chemical manufacturing plus energy — GMP facility delivery and process-plant sequencing feature strongly.',
    cases: ['GMP pharma / biopharma facility sequencing', 'Chemical and process-plant EPC scenarios', 'Energy and infrastructure delivery topics', 'Cleanroom and tie-in questions', 'Progress and cost-reporting scenarios', 'Primavera P6 fundamentals and EVM'],
    keywords: ['cork primavera p6 interview proxy support', 'pharma scheduler interview cork', 'project controls interview cork', 'planning engineer interview cork'] },
  // ─── Saudi Arabia ─────────────────────────────────────────────────────────
  { cityToken: 'riyadh', city: 'Riyadh', country: 'Saudi Arabia', countryToken: 'saudi-arabia',
    focus: 'Riyadh interviews are driven by giga-projects, infrastructure and commercial megaprojects — massive, multi-interface programmes under PMC/owner controls.',
    cases: ['Giga-project and megaprogramme scheduling scenarios', 'Infrastructure and commercial delivery topics', 'Multi-interface and phasing questions', 'PMC/owner reporting-standard topics', 'Resource and manpower-ramp scenarios', 'Primavera P6 fundamentals and EVM'],
    keywords: ['riyadh primavera p6 interview proxy support', 'giga project scheduler interview riyadh', 'project controls interview riyadh', 'planning engineer interview riyadh'] },
  { cityToken: 'jeddah', city: 'Jeddah', country: 'Saudi Arabia', countryToken: 'saudi-arabia',
    focus: 'Jeddah and the Western Region interviews span infrastructure, coastal/tourism giga-developments and ports — large multi-package programmes.',
    cases: ['Coastal/tourism giga-development scenarios', 'Infrastructure and ports scheduling topics', 'Multi-package programme questions', 'Interface and long-lead topics', 'Progress and cost-reporting scenarios', 'Primavera P6 fundamentals and DCMA quality'],
    keywords: ['jeddah primavera p6 interview proxy support', 'project controls interview jeddah', 'planning engineer interview jeddah', 'giga project scheduler interview jeddah'] },
  { cityToken: 'dammam', city: 'Dammam', country: 'Saudi Arabia', countryToken: 'saudi-arabia',
    focus: 'Dammam/Al Khobar/Jubail (Eastern Province) interviews are driven by oil & gas, petrochemical and industrial EPC at the heart of Saudi energy.',
    cases: ['Oil & gas and petrochemical EPC scenarios', 'Industrial-city (Jubail) delivery topics', 'Turnaround and shutdown questions', 'Long-lead procurement and interface topics', 'Cost and progress-measurement scenarios', 'Primavera P6 fundamentals and schedule recovery'],
    keywords: ['dammam primavera p6 interview proxy support', 'oil gas scheduler interview dammam', 'jubail epc scheduler interview', 'project controls interview eastern province'] },
  // ─── UAE ──────────────────────────────────────────────────────────────────
  { cityToken: 'dubai', city: 'Dubai', country: 'UAE', countryToken: 'uae',
    focus: 'Dubai interviews span high-rise, mixed-use, hospitality, aviation and infrastructure megaprojects — fast-track, high-interface commercial delivery.',
    cases: ['High-rise and mixed-use megaproject scenarios', 'Hospitality and aviation delivery topics', 'Fast-track and phasing questions', 'Consultant/PMC reporting-standard topics', 'Resource and look-ahead scenarios', 'Primavera P6 fundamentals and CPM'],
    keywords: ['dubai primavera p6 interview proxy support', 'project controls interview dubai', 'planning engineer interview dubai', 'construction scheduler interview dubai'] },
  { cityToken: 'abu-dhabi', city: 'Abu Dhabi', country: 'UAE', countryToken: 'uae',
    focus: 'Abu Dhabi interviews are driven by oil & gas, energy, nuclear, cultural and infrastructure megaprojects under strong owner/PMC controls.',
    cases: ['Oil & gas and energy EPC scenarios', 'Nuclear and infrastructure delivery topics', 'Cultural/landmark megaproject questions', 'Owner/PMC reporting-standard topics', 'EVM and progress-measurement scenarios', 'Primavera P6 fundamentals and EVM'],
    keywords: ['abu dhabi primavera p6 interview proxy support', 'oil gas scheduler interview abu dhabi', 'project controls interview abu dhabi', 'planning engineer interview abu dhabi'] },
  // ─── Qatar ──────────────────────────────────────────────────────────────────
  { cityToken: 'doha', city: 'Doha', country: 'Qatar', countryToken: 'qatar',
    focus: 'Doha interviews are driven by LNG expansion, infrastructure and downstream projects — large EPC programmes with long-lead procurement and owner/PMC reporting.',
    cases: ['LNG expansion and gas-processing scenarios', 'Infrastructure and downstream delivery topics', 'Long-lead procurement and interface questions', 'PMC/owner reporting-standard topics', 'Progress and cost-measurement scenarios', 'Primavera P6 fundamentals and EVM'],
    keywords: ['doha primavera p6 interview proxy support', 'lng scheduler interview doha', 'project controls interview doha', 'planning engineer interview doha'] },
  // ─── Australia ──────────────────────────────────────────────────────────────
  { cityToken: 'perth', city: 'Perth', country: 'Australia', countryToken: 'australia',
    focus: 'Perth interviews are driven by mining, resources, LNG and oil & gas — remote, logistics-heavy EPC and shutdown delivery across Western Australia.',
    cases: ['Mining and resources project scenarios', 'LNG and oil & gas EPC topics', 'Remote-site logistics and shutdown questions', 'Owner/EPCM reporting-standard topics', 'Cost and progress-measurement scenarios', 'Primavera P6 fundamentals and schedule risk'],
    keywords: ['perth primavera p6 interview proxy support', 'mining scheduler interview perth', 'lng scheduler interview perth', 'project controls interview perth'] },
  { cityToken: 'sydney', city: 'Sydney', country: 'Australia', countryToken: 'australia',
    focus: 'Sydney interviews span major transport infrastructure, commercial high-rise, data centres and water — large public and private programmes.',
    cases: ['Transport and metro infrastructure scenarios', 'High-rise and commercial delivery topics', 'Data-centre and water delivery questions', 'Interface and stakeholder-heavy scheduling', 'Progress and reporting scenarios', 'Primavera P6 fundamentals and EVM'],
    keywords: ['sydney primavera p6 interview proxy support', 'project controls interview sydney', 'metro scheduler interview sydney', 'planning engineer interview sydney'] },
  { cityToken: 'melbourne', city: 'Melbourne', country: 'Australia', countryToken: 'australia',
    focus: 'Melbourne interviews are driven by major transport/rail infrastructure, commercial construction and renewable energy across Victoria.',
    cases: ['Rail and transport infrastructure scenarios', 'Commercial construction delivery topics', 'Renewable-energy scheduling questions', 'Resource-loading and recovery scenarios', 'Progress and look-ahead reporting topics', 'Primavera P6 fundamentals and CPM'],
    keywords: ['melbourne primavera p6 interview proxy support', 'project controls interview melbourne', 'rail scheduler interview melbourne', 'planning engineer interview melbourne'] },
  { cityToken: 'brisbane', city: 'Brisbane', country: 'Australia', countryToken: 'australia',
    focus: 'Brisbane and Queensland interviews span resources, infrastructure, Olympics-driven construction and energy across the state.',
    cases: ['Resources and energy project scenarios', 'Infrastructure and Olympics-driven construction topics', 'Logistics and remote-site questions', 'Interface and phasing scenarios', 'Progress and cost-reporting topics', 'Primavera P6 fundamentals and schedule quality'],
    keywords: ['brisbane primavera p6 interview proxy support', 'project controls interview brisbane', 'resources scheduler interview queensland', 'planning engineer interview brisbane'] },
  // ─── Germany ────────────────────────────────────────────────────────────────
  { cityToken: 'frankfurt', city: 'Frankfurt', country: 'Germany', countryToken: 'germany',
    focus: 'Frankfurt interviews are driven by Europe’s largest data-centre market plus finance-sector fit-out and infrastructure — mission-critical delivery leads.',
    cases: ['Hyperscale/colocation data-centre scenarios', 'Mission-critical commissioning topics', 'Commercial fit-out and infrastructure questions', 'Long-lead electrical/MEP topics', 'Documentation-driven controls scenarios', 'Primavera P6 fundamentals and schedule quality'],
    keywords: ['frankfurt primavera p6 interview proxy support', 'data center scheduler interview frankfurt', 'project controls interview frankfurt', 'planning engineer interview frankfurt'] },
  { cityToken: 'berlin', city: 'Berlin', country: 'Germany', countryToken: 'germany',
    focus: 'Berlin/Brandenburg interviews span gigafactory and advanced manufacturing, infrastructure and a growing data-centre market.',
    cases: ['Gigafactory ramp-up scheduling scenarios', 'Advanced-manufacturing delivery topics', 'Infrastructure and data-centre questions', 'Manpower-ramp and interface scenarios', 'Documentation-driven controls topics', 'Primavera P6 fundamentals and EVM'],
    keywords: ['berlin primavera p6 interview proxy support', 'gigafactory scheduler interview berlin', 'project controls interview berlin', 'planning engineer interview berlin'] },
  // ─── Netherlands ──────────────────────────────────────────────────────────
  { cityToken: 'amsterdam', city: 'Amsterdam', country: 'Netherlands', countryToken: 'netherlands',
    focus: 'Amsterdam interviews are driven by data centres, commercial construction and infrastructure — mission-critical and dense-urban delivery.',
    cases: ['Data-centre delivery and commissioning scenarios', 'Commercial construction topics', 'Dense-urban and infrastructure questions', 'Interface and long-lead topics', 'Progress and reporting scenarios', 'Primavera P6 fundamentals and schedule quality'],
    keywords: ['amsterdam primavera p6 interview proxy support', 'data center scheduler interview amsterdam', 'project controls interview amsterdam', 'planning engineer interview amsterdam'] },
  { cityToken: 'rotterdam', city: 'Rotterdam', country: 'Netherlands', countryToken: 'netherlands',
    focus: 'Rotterdam interviews are driven by the port and energy complex, offshore wind and energy-transition projects — marine/offshore and process sequencing lead.',
    cases: ['Port and energy-complex EPC scenarios', 'Offshore wind and marine sequencing topics', 'Energy-transition (hydrogen/CCS) questions', 'Weather-window and interface scenarios', 'Cost and progress-measurement topics', 'Primavera P6 fundamentals and schedule risk'],
    keywords: ['rotterdam primavera p6 interview proxy support', 'offshore wind scheduler interview rotterdam', 'project controls interview rotterdam', 'planning engineer interview rotterdam'] },
  // ─── Malaysia ─────────────────────────────────────────────────────────────
  { cityToken: 'kuala-lumpur', city: 'Kuala Lumpur', country: 'Malaysia', countryToken: 'malaysia',
    focus: 'Kuala Lumpur interviews span commercial high-rise, infrastructure, oil & gas (head-office EPC) and a growing data-centre market.',
    cases: ['Commercial high-rise and infrastructure scenarios', 'Oil & gas EPC (head-office) topics', 'Data-centre delivery questions', 'Resource-loading and recovery scenarios', 'Progress and cost-reporting topics', 'Primavera P6 fundamentals and EVM'],
    keywords: ['kuala lumpur primavera p6 interview proxy support', 'project controls interview kuala lumpur', 'oil gas scheduler interview kl', 'planning engineer interview kuala lumpur'] },
  { cityToken: 'johor-bahru', city: 'Johor Bahru', country: 'Malaysia', countryToken: 'malaysia',
    focus: 'Johor Bahru interviews are driven by the hyperscale data-centre surge and industrial/manufacturing growth tied to the Johor–Singapore corridor.',
    cases: ['Hyperscale data-centre delivery scenarios', 'Mission-critical commissioning topics', 'Industrial/manufacturing delivery questions', 'Long-lead electrical/MEP and interface topics', 'Manpower-ramp and fast-track scenarios', 'Primavera P6 fundamentals and schedule quality'],
    keywords: ['johor bahru primavera p6 interview proxy support', 'data center scheduler interview johor', 'project controls interview johor bahru', 'planning engineer interview johor'] },
];

const COUNTRY_LABEL: Record<string, string> = {
  usa: 'USA', uk: 'UK', canada: 'Canada', ireland: 'Ireland', germany: 'Germany',
  netherlands: 'Netherlands', 'saudi-arabia': 'Saudi Arabia', uae: 'UAE', qatar: 'Qatar',
  australia: 'Australia', malaysia: 'Malaysia',
};

function cityInterviewPage(d: CityDef): LandingPageConfig {
  const countryInterviewLink: LandingRelatedLink = {
    label: `${COUNTRY_LABEL[d.countryToken]} Primavera P6 interview support`,
    href: `/primavera-p6-interview-proxy-support-${d.countryToken}/`,
  };
  const jobCityLink: LandingRelatedLink = {
    label: `${d.city} Primavera P6 job support`,
    href: `/${d.cityToken}-primavera-p6-proxy-job-support/`,
  };
  return interviewPage({
    slug: `${d.cityToken}-primavera-p6-interview-proxy-support`,
    title: `${d.city} Primavera P6 Interview Proxy Support | Proxy Tech Support`,
    description:
      `${d.city} Primavera P6 and project-controls interview proxy support — real-time interview guidance and mock interviews for planning, scheduling and controls roles tied to ${d.city} (${d.country}) projects and employers. Authorized preparation only; no guaranteed selection.`,
    keywords: d.keywords,
    h1: `${d.city} Primavera P6 & Project Controls Interview Proxy Support`,
    tagline:
      `Real-time Primavera P6 interview support and mock interviews for planning, scheduling and project-controls roles in ${d.city} — calibrated to the employers and project types hiring locally.`,
    painIntro: `${d.focus}`,
    heroVariant:
      `We prepare you for ${d.city} planning and controls interviews with employer-calibrated mock interviews and discreet real-time guidance — covering the local project types above plus the universal Primavera P6 fundamentals (CPM, float, baselines, updates, EVM and DCMA quality). Preparation is authorized coaching, never impersonation or covert assessment participation.`,
    faqs: interviewCityFaqs(d.city, d.country, d.focus),
    useCasesTitle: `${d.city} Interviews — What We Prepare You For`,
    cases: d.cases,
    proxyTitle: `${d.city} Mock Interviews & Live Interview Guidance`,
    proxyIntro:
      `From an employer-calibrated mock interview to discreet real-time guidance during the live round, we prepare you for the exact topics ${d.city} planning and controls interviews test.`,
    proxyPoints: [
      `Mock interviews calibrated to ${d.city} employers and project types`,
      'Live, discreet guidance on technical and scenario questions',
      'Primavera P6 practical-exercise preparation',
      'Confidential, authorized, no local-office or guaranteed-outcome claims',
    ],
    relatedLinks: relatedLinks({
      geoLinks: [countryInterviewLink, jobCityLink],
      techLinks: [P6_SCHEDULER_INTERVIEW_LINK, PLANNING_ENGINEER_INTERVIEW_LINK],
      problemLink: INTERVIEW_HUB_LINK,
      proxyLink: EXISTING.proxyInterviewSupport,
      additionalLinks: [PC_MASTER_HUB_LINK, KNOWLEDGE_HUB_LINK, TECH_EXERCISES_LINK],
    }),
    timezoneNote: `Interview support aligned to ${d.city} business hours, including early-morning and evening rounds.`,
  });
}

export const primaveraInterviewCityPages: LandingPageConfig[] = CITY_DEFS.map(cityInterviewPage);

export const primaveraInterviewCityBreadcrumbMap: Record<string, InterviewCityMeta> = Object.fromEntries(
  CITY_DEFS.map((d) => [
    `${d.cityToken}-primavera-p6-interview-proxy-support`,
    { city: d.city, country: d.country, countrySlug: `primavera-p6-interview-proxy-support-${d.countryToken}` },
  ]),
);

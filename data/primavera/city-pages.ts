import type { LandingPageConfig, LandingRelatedLink } from '../landing-pages';
import {
  p6Page,
  relatedLinks,
  jobSupportHighlights,
  p6CityFaqs,
  PC_MASTER_HUB_LINK,
  P6_JOB_HUB_LINK,
  CITIES_HUB_LINK,
  COUNTRIES_HUB_LINK,
  INTERVIEW_HUB_LINK,
  PROFILE_HUB_LINK,
  DATACENTRE_INDUSTRY_LINK,
  EPC_INDUSTRY_LINK,
  OILGAS_INDUSTRY_LINK,
  DATACENTRE_SCHEDULER_ROLE_LINK,
  PLANNING_ENGINEER_ROLE_LINK,
  P6_PRO_LINK,
  OPC_LINK,
} from './shared';

/**
 * City cluster. Each page is built around the REAL local project ecosystem of an engineering
 * hub — never generic location-swapped content and never a fake local office/address. The
 * cityBreadcrumbMap nests each city under its parent country for breadcrumbs
 * (Home > Primavera P6 & Project Controls > Country > City), consumed by LandingPageTemplate.
 */

export type CityMeta = { city: string; country: string; countrySlug: string };

type CityDef = {
  slug: string;
  city: string;
  country: string;
  countrySlug: string;
  focusLead: string; // one-sentence local emphasis (used in hero + FAQs)
  market: string[];
  keywords: string[];
  extra?: LandingRelatedLink[];
};

const CITY_DEFS: CityDef[] = [
  // ─── USA ──────────────────────────────────────────────────────────────────
  {
    slug: 'houston-primavera-p6-proxy-job-support',
    city: 'Houston', country: 'USA', countrySlug: 'usa-primavera-p6-proxy-job-support',
    focusLead: 'Houston runs on LNG, energy and EPC — refineries, petrochemical, LNG export terminals and the engineering contractors that build them.',
    market: [
      'LNG export terminals and liquefaction (Gulf Coast)',
      'Refinery and petrochemical EPC and turnarounds',
      'Oil & gas upstream and midstream engineering',
      'EPC contractor and owner project-controls teams',
      'Industrial and chemical plant construction',
      'Energy-transition and carbon-capture projects',
    ],
    keywords: ['houston primavera p6 proxy job support', 'lng scheduler houston', 'epc planning engineer houston', 'project controls houston', 'oil gas scheduler houston'],
    extra: [OILGAS_INDUSTRY_LINK, EPC_INDUSTRY_LINK],
  },
  {
    slug: 'ashburn-primavera-p6-proxy-job-support',
    city: 'Ashburn', country: 'USA', countrySlug: 'usa-primavera-p6-proxy-job-support',
    focusLead: 'Ashburn and Northern Virginia are the data-centre capital of the world — hyperscale and colocation mission-critical construction at enormous scale.',
    market: [
      'Hyperscale data centre construction (Data Center Alley)',
      'Colocation and wholesale facilities',
      'Mission-critical electrical and mechanical builds',
      'Long-lead switchgear, generator and chiller procurement',
      'Level 1–5 commissioning and integrated systems testing',
      'A deep bench of general contractors and MEP trades',
    ],
    keywords: ['ashburn primavera p6 proxy job support', 'data center scheduler ashburn', 'northern virginia data center planner', 'mission critical scheduler ashburn', 'data center alley project controls'],
    extra: [DATACENTRE_INDUSTRY_LINK, DATACENTRE_SCHEDULER_ROLE_LINK],
  },
  {
    slug: 'dallas-primavera-p6-proxy-job-support',
    city: 'Dallas', country: 'USA', countrySlug: 'usa-primavera-p6-proxy-job-support',
    focusLead: 'Dallas–Fort Worth combines data centres, commercial construction and a growing industrial and semiconductor base across North Texas.',
    market: [
      'Data centre construction across DFW',
      'Commercial and mixed-use construction',
      'Industrial and logistics facilities',
      'Semiconductor and advanced manufacturing (North Texas)',
      'Infrastructure and transit programmes',
      'Corporate campus and healthcare construction',
    ],
    keywords: ['dallas primavera p6 proxy job support', 'project scheduler dallas', 'data center scheduler dallas', 'construction planner dallas', 'project controls dfw'],
    extra: [DATACENTRE_INDUSTRY_LINK],
  },
  {
    slug: 'austin-primavera-p6-proxy-job-support',
    city: 'Austin', country: 'USA', countrySlug: 'usa-primavera-p6-proxy-job-support',
    focusLead: 'Austin is driven by semiconductor fabs and advanced manufacturing alongside fast commercial and data-centre growth in Central Texas.',
    market: [
      'Semiconductor fab construction and tool install',
      'Advanced manufacturing facilities',
      'Data centre construction',
      'Commercial and corporate-campus construction',
      'Infrastructure and utility expansion',
      'Cleanroom and high-tech fit-out',
    ],
    keywords: ['austin primavera p6 proxy job support', 'semiconductor fab scheduler austin', 'project controls austin', 'construction planner austin', 'data center scheduler austin'],
  },
  {
    slug: 'phoenix-primavera-p6-proxy-job-support',
    city: 'Phoenix', country: 'USA', countrySlug: 'usa-primavera-p6-proxy-job-support',
    focusLead: 'Phoenix and Chandler have become a major semiconductor and data-centre construction hub across the Valley.',
    market: [
      'Semiconductor fab mega-construction (Chandler, North Phoenix)',
      'Data centre construction',
      'Advanced manufacturing and supplier facilities',
      'Commercial and industrial construction',
      'Water and utility infrastructure',
      'Cleanroom and process-utility work',
    ],
    keywords: ['phoenix primavera p6 proxy job support', 'semiconductor fab scheduler phoenix', 'chandler fab planner', 'data center scheduler phoenix', 'project controls phoenix'],
  },
  {
    slug: 'new-york-primavera-p6-proxy-job-support',
    city: 'New York', country: 'USA', countrySlug: 'usa-primavera-p6-proxy-job-support',
    focusLead: 'New York is dominated by high-rise and mixed-use construction, major infrastructure and transit, and complex urban logistics.',
    market: [
      'High-rise and mixed-use construction',
      'Major transit and infrastructure programmes',
      'Commercial fit-out and renovation',
      'Healthcare and institutional construction',
      'Utility and resiliency infrastructure',
      'Dense urban-logistics and phasing constraints',
    ],
    keywords: ['new york primavera p6 proxy job support', 'construction scheduler new york', 'project controls nyc', 'high rise scheduler new york', 'infrastructure planner new york'],
  },
  {
    slug: 'chicago-primavera-p6-proxy-job-support',
    city: 'Chicago', country: 'USA', countrySlug: 'usa-primavera-p6-proxy-job-support',
    focusLead: 'Chicago blends commercial and industrial construction, data centres, transit infrastructure and manufacturing across the Midwest.',
    market: [
      'Commercial and high-rise construction',
      'Data centre and industrial construction',
      'Transit and infrastructure programmes',
      'Manufacturing and logistics facilities',
      'Healthcare and institutional projects',
      'Utility and energy infrastructure',
    ],
    keywords: ['chicago primavera p6 proxy job support', 'project scheduler chicago', 'construction planner chicago', 'project controls chicago', 'data center scheduler chicago'],
  },
  {
    slug: 'atlanta-primavera-p6-proxy-job-support',
    city: 'Atlanta', country: 'USA', countrySlug: 'usa-primavera-p6-proxy-job-support',
    focusLead: 'Atlanta is a fast-growing hub for data centres, commercial construction, manufacturing and infrastructure across the Southeast.',
    market: [
      'Data centre construction across metro Atlanta',
      'Commercial and corporate-campus construction',
      'Manufacturing (including EV and battery)',
      'Infrastructure and airport expansion',
      'Healthcare and institutional projects',
      'Logistics and industrial facilities',
    ],
    keywords: ['atlanta primavera p6 proxy job support', 'data center scheduler atlanta', 'project controls atlanta', 'construction planner atlanta', 'project scheduler atlanta'],
    extra: [DATACENTRE_INDUSTRY_LINK],
  },
  {
    slug: 'seattle-primavera-p6-proxy-job-support',
    city: 'Seattle', country: 'USA', countrySlug: 'usa-primavera-p6-proxy-job-support',
    focusLead: 'Seattle is driven by data centres, aerospace and advanced manufacturing, tech campuses and infrastructure across the Pacific Northwest.',
    market: [
      'Data centre construction (regional)',
      'Aerospace and advanced manufacturing',
      'Corporate tech-campus construction',
      'Infrastructure and transit',
      'Healthcare and institutional projects',
      'Utility and energy infrastructure',
    ],
    keywords: ['seattle primavera p6 proxy job support', 'project controls seattle', 'data center scheduler seattle', 'construction planner seattle', 'aerospace scheduler seattle'],
  },
  {
    slug: 'washington-dc-primavera-p6-proxy-job-support',
    city: 'Washington DC', country: 'USA', countrySlug: 'usa-primavera-p6-proxy-job-support',
    focusLead: 'Washington DC centres on federal programmes with EVM/DCMA requirements, institutional construction and nearby data-centre growth.',
    market: [
      'Federal programmes with EVM and DCMA requirements',
      'Institutional and government construction',
      'Data centre growth in the broader region',
      'Infrastructure and transit',
      'Healthcare and research facilities',
      'Defense and security programmes',
    ],
    keywords: ['washington dc primavera p6 proxy job support', 'integrated master scheduler dc', 'evm analyst washington dc', 'federal project controls', 'project scheduler washington dc'],
  },
  // ─── Canada ─────────────────────────────────────────────────────────────────
  {
    slug: 'toronto-primavera-p6-proxy-job-support',
    city: 'Toronto', country: 'Canada', countrySlug: 'canada-primavera-p6-proxy-job-support',
    focusLead: 'Toronto is driven by transit and infrastructure, commercial and high-rise construction, nuclear refurbishment nearby and data centres.',
    market: [
      'Major transit and infrastructure programmes',
      'High-rise and commercial construction',
      'Nuclear refurbishment (Ontario)',
      'Data centre and industrial construction',
      'Healthcare and institutional projects',
      'Utility and energy infrastructure',
    ],
    keywords: ['toronto primavera p6 proxy job support', 'project controls toronto', 'planner scheduler toronto', 'construction planner toronto', 'infrastructure scheduler toronto'],
  },
  {
    slug: 'calgary-primavera-p6-proxy-job-support',
    city: 'Calgary', country: 'Canada', countrySlug: 'canada-primavera-p6-proxy-job-support',
    focusLead: 'Calgary is the heart of Canadian energy project controls — oil & gas, pipelines and energy-transition work across Alberta.',
    market: [
      'Oil & gas and oil sands project controls',
      'Pipelines and midstream',
      'Energy-transition and carbon-capture projects',
      'Industrial and plant construction',
      'Turnarounds and brownfield modifications',
      'Integrated cost-and-schedule controls practice',
    ],
    keywords: ['calgary primavera p6 proxy job support', 'oil gas project controls calgary', 'cost controls specialist calgary', 'planner scheduler calgary', 'energy scheduler calgary'],
    extra: [OILGAS_INDUSTRY_LINK],
  },
  {
    slug: 'vancouver-primavera-p6-proxy-job-support',
    city: 'Vancouver', country: 'Canada', countrySlug: 'canada-primavera-p6-proxy-job-support',
    focusLead: 'Vancouver combines LNG and energy on the BC coast, major infrastructure and transit, and commercial construction.',
    market: [
      'LNG and energy projects (BC coast)',
      'Infrastructure and transit programmes',
      'Commercial and high-rise construction',
      'Port and marine works',
      'Mining and resources support',
      'Utility and hydro infrastructure',
    ],
    keywords: ['vancouver primavera p6 proxy job support', 'project controls vancouver', 'lng scheduler vancouver', 'construction planner vancouver', 'infrastructure scheduler vancouver'],
  },
  // ─── UK ──────────────────────────────────────────────────────────────────────
  {
    slug: 'london-primavera-p6-proxy-job-support',
    city: 'London', country: 'UK', countrySlug: 'uk-primavera-p6-proxy-job-support',
    focusLead: 'London is driven by major infrastructure and transit, high-rise and commercial construction, data centres and utilities.',
    market: [
      'Major rail and transit infrastructure',
      'High-rise and commercial construction',
      'Data centre construction',
      'Water and utility capital programmes',
      'Healthcare and institutional projects',
      'Asta Powerproject and Primavera P6 planning',
    ],
    keywords: ['london primavera p6 proxy job support', 'senior planner london', 'project controls london', 'programme planner london', 'asta powerproject london'],
  },
  {
    slug: 'manchester-primavera-p6-proxy-job-support',
    city: 'Manchester', country: 'UK', countrySlug: 'uk-primavera-p6-proxy-job-support',
    focusLead: 'Manchester anchors Northern England construction — commercial, infrastructure, data centres and advanced manufacturing.',
    market: [
      'Commercial and residential construction',
      'Infrastructure and transit (North West)',
      'Data centre and industrial construction',
      'Advanced manufacturing facilities',
      'Healthcare and institutional projects',
      'Energy and utility works',
    ],
    keywords: ['manchester primavera p6 proxy job support', 'project planner manchester', 'project controls manchester', 'construction planner manchester', 'senior planner manchester'],
  },
  {
    slug: 'aberdeen-primavera-p6-proxy-job-support',
    city: 'Aberdeen', country: 'UK', countrySlug: 'uk-primavera-p6-proxy-job-support',
    focusLead: 'Aberdeen is the UK oil & gas and energy-transition capital — offshore, subsea, decommissioning and offshore wind.',
    market: [
      'Offshore oil & gas projects and modifications',
      'Subsea and topsides engineering',
      'Decommissioning programmes',
      'Offshore wind and energy transition',
      'Brownfield and shutdown work',
      'Energy EPC project controls',
    ],
    keywords: ['aberdeen primavera p6 proxy job support', 'oil gas planner aberdeen', 'offshore scheduler aberdeen', 'decommissioning planner aberdeen', 'project controls aberdeen'],
    extra: [OILGAS_INDUSTRY_LINK],
  },
  // ─── Ireland ───────────────────────────────────────────────────────────────
  {
    slug: 'dublin-primavera-p6-proxy-job-support',
    city: 'Dublin', country: 'Ireland', countrySlug: 'ireland-primavera-p6-proxy-job-support',
    focusLead: 'Dublin is Europe’s data-centre and pharmaceutical construction hub — hyperscale facilities and GMP/CQV life-sciences plants with heavy MEP content.',
    market: [
      'Hyperscale data centre construction and fit-out',
      'Pharmaceutical and life-sciences (GMP/CQV) facilities',
      'MEP-intensive construction programmes',
      'Commercial and residential construction',
      'Medical device and biotech facilities',
      'Commissioning and CQV-driven schedules',
    ],
    keywords: ['dublin primavera p6 proxy job support', 'data centre planner dublin', 'pharma facility scheduler dublin', 'construction planner dublin', 'project controls dublin'],
    extra: [DATACENTRE_INDUSTRY_LINK, DATACENTRE_SCHEDULER_ROLE_LINK],
  },
  {
    slug: 'cork-primavera-p6-proxy-job-support',
    city: 'Cork', country: 'Ireland', countrySlug: 'ireland-primavera-p6-proxy-job-support',
    focusLead: 'Cork is a pharmaceutical and life-sciences manufacturing centre with pharma, biotech and industrial construction.',
    market: [
      'Pharmaceutical and biotech manufacturing facilities',
      'GMP and CQV-driven construction',
      'Industrial and chemical plants',
      'Data centre and tech facilities',
      'Commercial and institutional construction',
      'Commissioning and validation schedules',
    ],
    keywords: ['cork primavera p6 proxy job support', 'pharma facility scheduler cork', 'project controls cork', 'construction planner cork', 'cqv scheduler cork'],
  },
  // ─── Saudi Arabia ────────────────────────────────────────────────────────────
  {
    slug: 'riyadh-primavera-p6-proxy-job-support',
    city: 'Riyadh', country: 'Saudi Arabia', countrySlug: 'saudi-arabia-primavera-p6-proxy-job-support',
    focusLead: 'Riyadh is at the centre of Saudi giga-project and large-scale development construction, plus nationwide infrastructure.',
    market: [
      'Giga-projects and large-scale developments',
      'Commercial, hospitality and residential construction',
      'Infrastructure, metro and transport',
      'Government and institutional programmes',
      'Industrial and logistics facilities',
      'Intensive client progress-reporting culture',
    ],
    keywords: ['riyadh primavera p6 proxy job support', 'planning engineer riyadh', 'giga project planner riyadh', 'project controls riyadh', 'senior planning engineer riyadh'],
    extra: [PLANNING_ENGINEER_ROLE_LINK],
  },
  {
    slug: 'jeddah-primavera-p6-proxy-job-support',
    city: 'Jeddah', country: 'Saudi Arabia', countrySlug: 'saudi-arabia-primavera-p6-proxy-job-support',
    focusLead: 'Jeddah drives Red Sea coast construction — developments, ports, infrastructure and tourism megaprojects.',
    market: [
      'Red Sea coast developments and tourism megaprojects',
      'Ports and marine works',
      'Commercial and residential construction',
      'Infrastructure and transport',
      'Industrial and logistics facilities',
      'Hospitality and mixed-use projects',
    ],
    keywords: ['jeddah primavera p6 proxy job support', 'planning engineer jeddah', 'project controls jeddah', 'red sea project planner', 'senior planning engineer jeddah'],
    extra: [PLANNING_ENGINEER_ROLE_LINK],
  },
  {
    slug: 'dammam-primavera-p6-proxy-job-support',
    city: 'Dammam', country: 'Saudi Arabia', countrySlug: 'saudi-arabia-primavera-p6-proxy-job-support',
    focusLead: 'Dammam, Jubail and the Eastern Province are the heart of Saudi oil & gas, petrochemical and industrial EPC.',
    market: [
      'Saudi Aramco and energy EPC',
      'Jubail petrochemical and industrial complexes',
      'Oil & gas upstream and downstream',
      'Shutdowns and turnarounds',
      'Industrial and port infrastructure',
      'EPC contractor project-controls teams',
    ],
    keywords: ['dammam primavera p6 proxy job support', 'epc planning engineer dammam', 'oil gas planner jubail', 'project controls eastern province', 'aramco scheduler dammam'],
    extra: [OILGAS_INDUSTRY_LINK, EPC_INDUSTRY_LINK],
  },
  // ─── UAE ──────────────────────────────────────────────────────────────────────
  {
    slug: 'dubai-primavera-p6-proxy-job-support',
    city: 'Dubai', country: 'UAE', countrySlug: 'uae-primavera-p6-proxy-job-support',
    focusLead: 'Dubai is a global construction hub — high-rise and mixed-use, infrastructure, airports and data centres.',
    market: [
      'High-rise, mixed-use and hospitality construction',
      'Infrastructure, metro and roads',
      'Airport and aviation expansion',
      'Data centre construction',
      'Retail and residential developments',
      'Demanding client progress-reporting culture',
    ],
    keywords: ['dubai primavera p6 proxy job support', 'planning engineer dubai', 'project controls dubai', 'senior planning engineer dubai', 'construction planner dubai'],
    extra: [PLANNING_ENGINEER_ROLE_LINK],
  },
  {
    slug: 'abu-dhabi-primavera-p6-proxy-job-support',
    city: 'Abu Dhabi', country: 'UAE', countrySlug: 'uae-primavera-p6-proxy-job-support',
    focusLead: 'Abu Dhabi centres on ADNOC and energy EPC, plus major infrastructure, industrial and cultural developments.',
    market: [
      'ADNOC and energy EPC (onshore and offshore)',
      'Oil & gas, petrochemical and industrial',
      'Infrastructure and transport',
      'Cultural, institutional and residential developments',
      'Energy-transition and hydrogen projects',
      'Demanding client progress-reporting culture',
    ],
    keywords: ['abu dhabi primavera p6 proxy job support', 'planning engineer abu dhabi', 'adnoc scheduler', 'epc planning engineer abu dhabi', 'project controls abu dhabi'],
    extra: [OILGAS_INDUSTRY_LINK, EPC_INDUSTRY_LINK],
  },
  // ─── Qatar ────────────────────────────────────────────────────────────────────
  {
    slug: 'doha-primavera-p6-proxy-job-support',
    city: 'Doha', country: 'Qatar', countrySlug: 'qatar-primavera-p6-proxy-job-support',
    focusLead: 'Doha and Ras Laffan drive Qatar’s LNG expansion, energy EPC and nationwide infrastructure.',
    market: [
      'LNG expansion at Ras Laffan',
      'Energy, petrochemical and industrial EPC',
      'Infrastructure and public programmes',
      'Commercial and residential construction',
      'Marine and port works',
      'Gulf-standard client reporting discipline',
    ],
    keywords: ['doha primavera p6 proxy job support', 'lng planning engineer qatar', 'planning engineer doha', 'project controls doha', 'epc scheduler qatar'],
    extra: [OILGAS_INDUSTRY_LINK],
  },
  // ─── Australia ─────────────────────────────────────────────────────────────────
  {
    slug: 'perth-primavera-p6-proxy-job-support',
    city: 'Perth', country: 'Australia', countrySlug: 'australia-primavera-p6-proxy-job-support',
    focusLead: 'Perth is the mining, shutdowns and industrial-planning capital of Australia — resources, LNG and plant turnarounds.',
    market: [
      'Mining and resources project controls',
      'Plant shutdowns and turnarounds',
      'LNG and energy projects',
      'Remote-site logistics and mobilization (FIFO)',
      'Mineral processing and industrial facilities',
      'Seasonal and remote scheduling constraints',
    ],
    keywords: ['perth primavera p6 proxy job support', 'shutdown planner perth', 'mining project controls perth', 'maintenance planner perth', 'project scheduler perth'],
    extra: [OILGAS_INDUSTRY_LINK],
  },
  {
    slug: 'sydney-primavera-p6-proxy-job-support',
    city: 'Sydney', country: 'Australia', countrySlug: 'australia-primavera-p6-proxy-job-support',
    focusLead: 'Sydney drives east-coast infrastructure and transit, commercial construction and data centres.',
    market: [
      'Major transit and infrastructure programmes',
      'Commercial and high-rise construction',
      'Data centre construction',
      'Healthcare and institutional projects',
      'Utility and energy infrastructure',
      'Airport and transport works',
    ],
    keywords: ['sydney primavera p6 proxy job support', 'project scheduler sydney', 'infrastructure planner sydney', 'project controls sydney', 'construction planner sydney'],
  },
  {
    slug: 'melbourne-primavera-p6-proxy-job-support',
    city: 'Melbourne', country: 'Australia', countrySlug: 'australia-primavera-p6-proxy-job-support',
    focusLead: 'Melbourne combines major transport infrastructure, commercial construction and industrial projects across Victoria.',
    market: [
      'Major road and rail infrastructure',
      'Commercial and residential construction',
      'Industrial and logistics facilities',
      'Data centre and utility projects',
      'Healthcare and institutional construction',
      'Water and energy infrastructure',
    ],
    keywords: ['melbourne primavera p6 proxy job support', 'project scheduler melbourne', 'infrastructure planner melbourne', 'project controls melbourne', 'construction planner melbourne'],
  },
  {
    slug: 'brisbane-primavera-p6-proxy-job-support',
    city: 'Brisbane', country: 'Australia', countrySlug: 'australia-primavera-p6-proxy-job-support',
    focusLead: 'Brisbane and Queensland drive resources, LNG, infrastructure and a build-up toward the 2032 Games.',
    market: [
      'Resources and mining support',
      'LNG and energy (Gladstone, Curtis Island)',
      'Infrastructure and transport programmes',
      'Commercial and residential construction',
      'Games-related infrastructure build-up',
      'Industrial and port works',
    ],
    keywords: ['brisbane primavera p6 proxy job support', 'project controls brisbane', 'lng scheduler queensland', 'infrastructure planner brisbane', 'project scheduler brisbane'],
  },
  // ─── Germany ───────────────────────────────────────────────────────────────────
  {
    slug: 'frankfurt-primavera-p6-proxy-job-support',
    city: 'Frankfurt', country: 'Germany', countrySlug: 'germany-primavera-p6-proxy-job-support',
    focusLead: 'Frankfurt is continental Europe’s leading data-centre market, alongside industrial engineering and infrastructure.',
    market: [
      'Data centre construction (largest EU hub)',
      'Industrial and manufacturing facilities',
      'Infrastructure and transit',
      'Commercial and institutional construction',
      'Energy and utility projects',
      'Projektsteuerung (project-control) practice',
    ],
    keywords: ['frankfurt primavera p6 proxy job support', 'data centre scheduler frankfurt', 'terminplaner frankfurt', 'project controls frankfurt', 'data center planner frankfurt'],
    extra: [DATACENTRE_INDUSTRY_LINK, DATACENTRE_SCHEDULER_ROLE_LINK],
  },
  {
    slug: 'berlin-primavera-p6-proxy-job-support',
    city: 'Berlin', country: 'Germany', countrySlug: 'germany-primavera-p6-proxy-job-support',
    focusLead: 'Berlin and Brandenburg combine gigafactory and manufacturing construction with infrastructure and commercial projects.',
    market: [
      'Gigafactory and manufacturing construction',
      'Data centre and industrial facilities',
      'Infrastructure and transit',
      'Commercial and residential construction',
      'Energy-transition projects',
      'Projektsteuerung practice',
    ],
    keywords: ['berlin primavera p6 proxy job support', 'gigafactory scheduler berlin', 'terminplaner berlin', 'project controls berlin', 'manufacturing planner berlin'],
  },
  // ─── Netherlands ─────────────────────────────────────────────────────────────
  {
    slug: 'amsterdam-primavera-p6-proxy-job-support',
    city: 'Amsterdam', country: 'Netherlands', countrySlug: 'netherlands-primavera-p6-proxy-job-support',
    focusLead: 'Amsterdam is a major European data-centre and commercial construction market with strong infrastructure activity.',
    market: [
      'Data centre construction (Amsterdam metro)',
      'Commercial and residential construction',
      'Infrastructure and transit',
      'Energy-transition and offshore-wind support',
      'Industrial and logistics facilities',
      'High-tech and semiconductor-adjacent projects',
    ],
    keywords: ['amsterdam primavera p6 proxy job support', 'data centre scheduler amsterdam', 'project controls amsterdam', 'construction planner amsterdam', 'project scheduler amsterdam'],
    extra: [DATACENTRE_INDUSTRY_LINK],
  },
  {
    slug: 'rotterdam-primavera-p6-proxy-job-support',
    city: 'Rotterdam', country: 'Netherlands', countrySlug: 'netherlands-primavera-p6-proxy-job-support',
    focusLead: 'Rotterdam centres on the port, petrochemical and energy-transition construction — Europe’s largest port complex.',
    market: [
      'Port and marine infrastructure',
      'Petrochemical and industrial EPC',
      'Energy-transition and hydrogen projects',
      'Logistics and terminal facilities',
      'Infrastructure and utility works',
      'Brownfield and modification projects',
    ],
    keywords: ['rotterdam primavera p6 proxy job support', 'petrochemical planner rotterdam', 'port project controls rotterdam', 'energy transition scheduler rotterdam', 'epc planner rotterdam'],
    extra: [OILGAS_INDUSTRY_LINK, EPC_INDUSTRY_LINK],
  },
  // ─── Malaysia ────────────────────────────────────────────────────────────────
  {
    slug: 'kuala-lumpur-primavera-p6-proxy-job-support',
    city: 'Kuala Lumpur', country: 'Malaysia', countrySlug: 'malaysia-primavera-p6-proxy-job-support',
    focusLead: 'Kuala Lumpur drives Malaysian infrastructure, commercial construction and the regional oil & gas and EPC base.',
    market: [
      'Infrastructure and transit programmes',
      'Commercial and high-rise construction',
      'Oil & gas and petrochemical EPC (Petronas ecosystem)',
      'Data centre growth',
      'Industrial and manufacturing facilities',
      'Regional EPC contracting base',
    ],
    keywords: ['kuala lumpur primavera p6 proxy job support', 'planning engineer kuala lumpur', 'project controls kl', 'oil gas planner malaysia', 'epc scheduler kuala lumpur'],
    extra: [OILGAS_INDUSTRY_LINK],
  },
  {
    slug: 'johor-bahru-primavera-p6-proxy-job-support',
    city: 'Johor Bahru', country: 'Malaysia', countrySlug: 'malaysia-primavera-p6-proxy-job-support',
    focusLead: 'Johor Bahru is a surging data-centre and industrial construction market on the Singapore border.',
    market: [
      'Data centre construction surge',
      'Industrial and manufacturing facilities',
      'Commercial and mixed-use construction',
      'Infrastructure and utility expansion',
      'Logistics and port-adjacent facilities',
      'Cross-border (Singapore) project links',
    ],
    keywords: ['johor bahru primavera p6 proxy job support', 'data centre planner johor', 'project controls johor bahru', 'construction planner johor', 'data center scheduler johor'],
    extra: [DATACENTRE_INDUSTRY_LINK],
  },
];

export const primaveraCityBreadcrumbMap: Record<string, CityMeta> = Object.fromEntries(
  CITY_DEFS.map((c) => [c.slug, { city: c.city, country: c.country, countrySlug: c.countrySlug }]),
);

function cityPage(def: CityDef): LandingPageConfig {
  const parentLink: LandingRelatedLink = { label: `${def.country} Primavera P6 support`, href: `/${def.countrySlug}/` };
  return p6Page({
    slug: def.slug,
    title: `${def.city} Primavera P6 Proxy Job Support | Project Controls | Proxy Tech Support`,
    description: `${def.city} Primavera P6 proxy job support — real-time planning and project-controls help plus proxy interview assistance for ${def.city} (${def.country}) projects. ${def.focusLead}`,
    keywords: def.keywords,
    h1: `${def.city} Primavera P6 & Project Controls Proxy Job Support`,
    tagline: `Real-time Primavera P6 and project-controls support for ${def.city} projects — ${def.focusLead} We align to ${def.city} working hours and local reporting standards.`,
    heroEyebrow: `${def.city} Planning & Controls`,
    painIntro: `Working on a ${def.city} project and facing a tough schedule update, a DCMA review, or a planning-engineer interview? We put a senior planner beside you — on your real ${def.city} schedule, in real time, and confidentially.`,
    heroVariant: `${def.focusLead} Rather than generic location-swapped content, this page reflects the real ${def.city} project ecosystem and the planning, scheduling and project-controls roles it creates — and we never invent a local office or address. Support is delivered to ${def.city} working hours by our in-house planners.`,
    geoLine: `Real-time Primavera P6 and project-controls support for professionals working on ${def.city} (${def.country}) projects.`,
    timezoneNote: `Aligned with ${def.city} business hours and available for urgent schedule submissions and reporting deadlines.`,
    highlights: jobSupportHighlights,
    faqs: p6CityFaqs(def.city, def.country, def.focusLead),
    useCasesSection: { title: `The ${def.city} Project Ecosystem`, cases: def.market },
    proxySection: {
      title: `${def.city} Interview, Profile & Candidate Marketing`,
      intro: `We support ${def.city} planners end to end — live project help, proxy interview assistance for local employers, and profile engineering and candidate marketing tuned to the ${def.city} market.`,
      points: [
        `Live proxy interview assistance for ${def.city} planning and controls interviews`,
        `Profile engineering around genuine ${def.city}-relevant project experience`,
        `Candidate marketing to ${def.city} employers and contractors`,
        'Authorized, confidential support — no fake local office, no guaranteed outcomes',
      ],
    },
    relatedLinks: relatedLinks({
      geoLinks: [parentLink, CITIES_HUB_LINK],
      techLinks: [P6_PRO_LINK, OPC_LINK],
      problemLink: COUNTRIES_HUB_LINK,
      proxyLink: INTERVIEW_HUB_LINK,
      additionalLinks: [PC_MASTER_HUB_LINK, P6_JOB_HUB_LINK, PROFILE_HUB_LINK, ...(def.extra ?? [])],
    }),
  });
}

export const primaveraCityPages: LandingPageConfig[] = CITY_DEFS.map(cityPage);

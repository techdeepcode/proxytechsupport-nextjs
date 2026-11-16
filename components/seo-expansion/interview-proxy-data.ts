/**
 * Per-country content for the additive Interview Proxy expansion sections.
 * Keyed by the country suffix of each existing page slug. All copy is
 * differentiated per country (geography, time zones, industries, round
 * emphasis) — no section is identical across countries.
 *
 * Every internal link below was verified against the live route inventory.
 */
import type { SxLinkGroup } from './ui';

export interface RoundExample {
  label: string;
  text: string;
}

export interface InterviewProxyCountry {
  key: string;
  /** Display name, e.g. "USA" */
  name: string;
  /** Natural-sentence form, e.g. "the USA" */
  proper: string;
  /** Existing Interview Proxy landing page for this country. */
  proxyUrl: string;
  /** Existing Get Interview Scheduled page for this country. */
  scheduledUrl: string;
  /** Existing Job Support page for this country. */
  jobSupportUrl: string;
  cities: string[];
  timezones: string;
  industries: string[];
  /** Ordered round-example keys emphasised for this market. */
  roundOrder: string[];
  /** Country/regional AI-ML Interview Proxy link (country-specific preferred). */
  aimlLink: { label: string; href: string };
}

/* Shared technical round examples (Part 5.3). Reused across markets but each
 * country orders and frames them around its own hiring emphasis. */
export const ROUND_EXAMPLES: Record<string, RoundExample> = {
  devops: {
    label: 'Senior DevOps / SRE round',
    text: 'Investigating Kubernetes deployment failures, readiness and liveness checks, rollback strategy, and production observability under load.',
  },
  data: {
    label: 'Data Engineering round',
    text: 'Investigating missing records, CDC pipeline failures, Spark performance tuning, and source-to-target reconciliation across a data platform.',
  },
  genai: {
    label: 'AI / GenAI round',
    text: 'Designing a production RAG application with retrieval evaluation, access permissions, embedding refresh, and scalable deployment.',
  },
  fullstack: {
    label: 'Full-Stack round',
    text: 'Designing API integrations, debugging state management, handling authentication flows, and improving end-to-end application performance.',
  },
  security: {
    label: 'Cybersecurity round',
    text: 'Designing IAM controls, investigating a security incident, and implementing cloud security architecture across accounts.',
  },
  cloud: {
    label: 'Cloud architecture round',
    text: 'Designing a resilient multi-region cloud architecture with cost, scaling, networking, and failover trade-offs discussed live.',
  },
  java: {
    label: 'Enterprise Java round',
    text: 'Designing Spring Boot microservices, handling transactions and concurrency, and debugging performance in a production enterprise system.',
  },
};

/** Round types referenced in the "Already Have an Interview Scheduled?" block. */
export const INTERVIEW_ROUND_TYPES = [
  'Technical screening',
  'Live coding round',
  'System design round',
  'Architecture interview',
  'Hiring manager round',
  'Senior engineer technical discussion',
  'Client technical interview',
  'Final technical round',
  'AI/ML technical interview',
  'DevOps technical interview',
  'Cloud architecture interview',
  'Data Engineering technical interview',
];

/** Fields pre-filled in the Interview Proxy WhatsApp enquiry (Part 13). */
export const PROXY_ENQUIRY_FIELDS = [
  'Country',
  'Technology',
  'Role',
  'Interview round',
  'Interview date',
  'Interview time',
  'Interview time zone',
];

/**
 * Technology Interview Proxy directory (Part 5.2). The AI/ML entry is swapped
 * per country for the country/regional variant; everything else points to the
 * best existing global specialist page. Each link appears once.
 */
export function techDirectory(aiml: { label: string; href: string }): SxLinkGroup[] {
  return [
    {
      title: 'AI, ML & GenAI',
      links: [
        aiml,
        { label: 'AI/ML Interview Proxy', href: '/ai-ml-proxy-interview-support/' },
        { label: 'MLOps Interview Proxy', href: '/mlops-proxy-interview-support/' },
        { label: 'GenAI Interview Proxy', href: '/genai-interview-proxy-support/' },
        { label: 'LLM Interview Proxy', href: '/llm-interview-proxy-support/' },
        { label: 'RAG Interview Proxy', href: '/rag-interview-proxy-support/' },
        { label: 'Agentic AI Interview Proxy', href: '/agentic-ai-interview-proxy-support/' },
        { label: 'AI Solutions Architect', href: '/ai-architect-interview-proxy-support/' },
      ],
    },
    {
      title: 'DevOps, Cloud & SRE',
      links: [
        { label: 'DevOps Interview Proxy', href: '/devops-proxy-interview-support/' },
        { label: 'SRE Interview Proxy', href: '/sre-proxy-interview-support/' },
        { label: 'AWS AI/ML Support', href: '/aws-ai-ml-job-support/' },
        { label: 'Kubernetes & AI Infra', href: '/kubernetes-ai-job-support/' },
      ],
    },
    {
      title: 'Data Engineering',
      links: [
        { label: 'Databricks Interview Proxy', href: '/azure-databricks-ai-proxy-job-support/' },
        { label: 'Data Engineer Interview Proxy', href: '/amazon-data-engineer-proxy-interview-support/' },
        { label: 'RAG on AWS', href: '/aws-rag-interview-proxy-support/' },
      ],
    },
    {
      title: 'Software Engineering',
      links: [
        { label: 'Java Interview Proxy', href: '/java-proxy-interview-support/' },
        { label: '.NET / C# Interview Proxy', href: '/dotnet-proxy-interview-support/' },
        { label: 'Angular Interview Proxy', href: '/angular-proxy-interview-support/' },
        { label: 'Python AI/ML Interview', href: '/python-ai-ml-interview-support/' },
      ],
    },
    {
      title: 'Enterprise Technology',
      links: [
        { label: 'Workday Interview Proxy', href: '/workday-proxy-interview-support/' },
        { label: 'UiPath / RPA Interview Proxy', href: '/uipath-proxy-interview-support/' },
        { label: 'Cybersecurity Interview Proxy', href: '/amazon-security-engineer-proxy-interview-support/' },
        { label: 'Amazon Interview & Career', href: '/amazon-interview-career-support/' },
      ],
    },
  ];
}

export const INTERVIEW_PROXY_COUNTRIES: Record<string, InterviewProxyCountry> = {
  usa: {
    key: 'usa',
    name: 'USA',
    proper: 'the USA',
    proxyUrl: '/proxy-interview-usa/',
    scheduledUrl: '/get-interview-scheduled-usa/',
    jobSupportUrl: '/job-support-usa/',
    cities: ['Texas', 'Dallas', 'Austin', 'Houston', 'New York', 'New Jersey', 'Seattle', 'California', 'Atlanta', 'Virginia'],
    timezones: 'Eastern, Central, Mountain and Pacific',
    industries: ['Senior software engineering (L4/L5/L6-style expectations)', 'Live coding & system design', 'AI engineering', 'Cloud & DevOps', 'Data Engineering', 'Enterprise software'],
    roundOrder: ['devops', 'genai', 'data', 'fullstack', 'security'],
    aimlLink: { label: 'AI/ML Interview Proxy — USA', href: '/ai-ml-interview-proxy-support-usa/' },
  },
  canada: {
    key: 'canada',
    name: 'Canada',
    proper: 'Canada',
    proxyUrl: '/proxy-interview-canada/',
    scheduledUrl: '/get-interview-scheduled-canada/',
    jobSupportUrl: '/job-support-canada/',
    cities: ['Toronto', 'Mississauga', 'Waterloo', 'Kitchener', 'Vancouver', 'Calgary', 'Ottawa', 'Montreal'],
    timezones: 'Eastern, Central, Mountain and Pacific (Canadian time zones)',
    industries: ['Banking & fintech engineering', 'Data Engineering (Databricks, SQL)', 'Enterprise Java', 'Azure', 'DevOps & cloud', 'AI/ML', 'QA Automation', 'Workday'],
    roundOrder: ['data', 'java', 'devops', 'genai', 'security'],
    aimlLink: { label: 'AI/ML Interview Proxy — Canada', href: '/ai-ml-interview-proxy-support-canada/' },
  },
  uk: {
    key: 'uk',
    name: 'UK',
    proper: 'the UK',
    proxyUrl: '/proxy-interview-uk/',
    scheduledUrl: '/get-interview-scheduled-uk/',
    jobSupportUrl: '/job-support-uk/',
    cities: ['London', 'Manchester', 'Birmingham', 'Leeds', 'Edinburgh', 'Glasgow'],
    timezones: 'GMT / BST',
    industries: ['Fintech engineering', 'Consulting technology roles', 'System architecture', 'Pair programming & technical assessment rounds', 'DevOps & SRE', 'Cybersecurity', 'Data Engineering', 'Client-facing technical discussions'],
    roundOrder: ['fullstack', 'devops', 'security', 'data', 'genai'],
    aimlLink: { label: 'AI/ML Interview Proxy — UK', href: '/ai-ml-interview-proxy-support-uk/' },
  },
  germany: {
    key: 'germany',
    name: 'Germany',
    proper: 'Germany',
    proxyUrl: '/proxy-interview-germany/',
    scheduledUrl: '/get-interview-scheduled-germany/',
    jobSupportUrl: '/job-support-germany/',
    cities: ['Berlin', 'Munich', 'Frankfurt', 'Hamburg', 'Stuttgart'],
    timezones: 'CET / CEST',
    industries: ['Enterprise Java', 'SAP', 'Cloud Engineering', 'Automotive technology', 'AI/ML', 'Data Engineering', 'Software architecture', 'DevOps & infrastructure engineering'],
    roundOrder: ['java', 'cloud', 'data', 'devops', 'genai'],
    aimlLink: { label: 'AI/ML Interview Proxy — Europe', href: '/ai-ml-interview-proxy-support-europe/' },
  },
  ireland: {
    key: 'ireland',
    name: 'Ireland',
    proper: 'Ireland',
    proxyUrl: '/interview-proxy-support-ireland/',
    scheduledUrl: '/get-interview-scheduled-ireland/',
    jobSupportUrl: '/job-support-ireland/',
    cities: ['Dublin', 'Cork', 'Galway', 'Limerick'],
    timezones: 'GMT / IST (Irish Standard Time)',
    industries: ['Cloud & infrastructure engineering', 'DevOps & SRE', 'Cybersecurity', 'Data Engineering', 'Enterprise software', 'Software development', 'Multinational technology employer interviews'],
    roundOrder: ['cloud', 'devops', 'security', 'data', 'genai'],
    aimlLink: { label: 'AI/ML Interview Proxy — Europe', href: '/ai-ml-interview-proxy-support-europe/' },
  },
  spain: {
    key: 'spain',
    name: 'Spain',
    proper: 'Spain',
    proxyUrl: '/proxy-interview-spain/',
    scheduledUrl: '/get-interview-scheduled-spain/',
    jobSupportUrl: '/job-support-spain/',
    cities: ['Madrid', 'Barcelona', 'Valencia', 'Málaga', 'Bilbao'],
    timezones: 'CET / CEST (mainland Spain)',
    industries: ['Software development', 'Java & Python', 'Cloud infrastructure', 'Data Engineering', 'AI & GenAI', 'DevOps', 'Banking technology', 'Cybersecurity'],
    roundOrder: ['java', 'genai', 'cloud', 'data', 'security'],
    aimlLink: { label: 'AI/ML Interview Proxy — Europe', href: '/ai-ml-interview-proxy-support-europe/' },
  },
};

export const INTERVIEW_PROXY_SLUG_TO_KEY: Record<string, string> = {
  'proxy-interview-usa': 'usa',
  'proxy-interview-canada': 'canada',
  'proxy-interview-uk': 'uk',
  'proxy-interview-germany': 'germany',
  'interview-proxy-support-ireland': 'ireland',
  'proxy-interview-spain': 'spain',
};

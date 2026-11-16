/**
 * Per-country content for the additive Get Interview Scheduled expansion
 * (Part 6). Complements — does not duplicate — the existing geo template's
 * Profile Engineering philosophy and process sections. All internal links
 * verified against the live route inventory.
 */

export interface GetScheduledCountry {
  key: string;
  name: string;
  proper: string;
  /** Existing Interview Proxy page for this country (Part 6.4 cross-link). */
  proxyUrl: string;
  /** Technology career-path links (Part 6.6) — only pages that exist. */
  careerLinks: { label: string; href: string }[];
}

/* Shared verified career-path pages available for every country. */
const SHARED_CAREER_LINKS = [
  { label: 'AI Engineer — Profile Positioning', href: '/ai-engineer-profile-positioning/' },
  { label: 'AI Solutions Architect — Profile Positioning', href: '/ai-architect-profile-positioning/' },
  { label: 'AI/ML Candidate Marketing', href: '/ai-ml-candidate-marketing/' },
  { label: 'Job Application & Candidate Marketing', href: '/job-application-candidate-marketing/' },
];

/** Audience framing for the "Applied to hundreds of jobs" block (Part 6.1). */
export const APPLIED_AUDIENCE = [
  'Applied to 100+ jobs',
  'Applied to 500+ jobs',
  'Applied to 1,000+ jobs',
  'Received few recruiter responses',
  'Struggling with resume visibility',
  'Have an unfocused LinkedIn profile',
  'Relevant experience but poor shortlisting results',
  'Need more targeted job applications',
  'Want more relevant technical interview opportunities',
];

/** Factors that actually move shortlisting (Part 6.1). */
export const APPLIED_FACTORS = [
  'Resume relevance to the specific role',
  'Technical specialization and depth',
  'Experience positioning and seniority alignment',
  'Required skills coverage',
  'Work authorization and location eligibility',
  'Recruiter visibility and searchability',
  'Targeted outreach vs. mass applying',
  'Overall application quality',
];

/** Static job-search diagnostic questions (Part 6.5). */
export const DIAGNOSTIC_QUESTIONS = [
  'What is your primary target role?',
  'How many years of relevant experience do you have?',
  'Which country are you targeting?',
  'Are you applying to roles that match your experience?',
  'Are you receiving recruiter screening calls?',
  'Does your LinkedIn profile match your resume?',
  'Are your project descriptions specific and measurable?',
  'Are you applying to positions compatible with your work authorization?',
];

/** Profile Marketing activities (Part 6.3) — a distinct service. */
export const PROFILE_MARKETING_POINTS = [
  'Identifying relevant opportunities for your target role',
  'Targeted job application campaigns',
  'Recruiter discovery and relevant outreach',
  'Application follow-up',
  'Profile visibility in the active market',
  'Response tracking',
  'Interview pipeline organization',
];

/** Fields pre-filled in the Get Interview Scheduled WhatsApp enquiry (Part 13). */
export const SCHEDULED_ENQUIRY_FIELDS = [
  'Country',
  'Target role',
  'Technology',
  'Years of experience',
  'Applications submitted',
  'Recruiter responses',
];

function careerLinks(countrySpecific: { label: string; href: string }[]): { label: string; href: string }[] {
  return [...countrySpecific, ...SHARED_CAREER_LINKS];
}

export const GET_SCHEDULED_COUNTRIES: Record<string, GetScheduledCountry> = {
  'get-interview-scheduled-usa': {
    key: 'usa', name: 'USA', proper: 'the USA',
    proxyUrl: '/proxy-interview-usa/',
    careerLinks: careerLinks([
      { label: 'AI/ML Candidate Marketing — USA', href: '/ai-ml-candidate-marketing-usa/' },
      { label: 'Candidate Marketing — USA', href: '/job-application-candidate-marketing-usa/' },
    ]),
  },
  'get-interview-scheduled-canada': {
    key: 'canada', name: 'Canada', proper: 'Canada',
    proxyUrl: '/proxy-interview-canada/',
    careerLinks: careerLinks([
      { label: 'AI/ML Candidate Marketing — Canada', href: '/ai-ml-candidate-marketing-canada/' },
      { label: 'Candidate Marketing — Canada', href: '/job-application-candidate-marketing-canada/' },
    ]),
  },
  'get-interview-scheduled-uk': {
    key: 'uk', name: 'UK', proper: 'the UK',
    proxyUrl: '/proxy-interview-uk/',
    careerLinks: careerLinks([
      { label: 'AI/ML Candidate Marketing — UK', href: '/ai-ml-candidate-marketing-uk/' },
      { label: 'Candidate Marketing — UK', href: '/job-application-candidate-marketing-uk/' },
    ]),
  },
  'get-interview-scheduled-germany': {
    key: 'germany', name: 'Germany', proper: 'Germany',
    proxyUrl: '/proxy-interview-germany/',
    careerLinks: careerLinks([
      { label: 'AI/ML Candidate Marketing — Germany', href: '/ai-ml-candidate-marketing-germany/' },
    ]),
  },
  'get-interview-scheduled-ireland': {
    key: 'ireland', name: 'Ireland', proper: 'Ireland',
    proxyUrl: '/interview-proxy-support-ireland/',
    careerLinks: careerLinks([
      { label: 'AI/ML Candidate Marketing — Ireland', href: '/ai-ml-candidate-marketing-ireland/' },
    ]),
  },
  'get-interview-scheduled-spain': {
    key: 'spain', name: 'Spain', proper: 'Spain',
    proxyUrl: '/proxy-interview-spain/',
    careerLinks: careerLinks([]),
  },
};

import type { LandingPageConfig, LandingFaqItem, LandingRelatedLink } from '../landing-pages';
import {
  p6Page,
  relatedLinks,
  interviewHighlights,
  p6InterviewFaqs,
  EXISTING,
  PC_MASTER_HUB_LINK,
  INTERVIEW_HUB_LINK,
  KNOWLEDGE_HUB_LINK,
  P6_JOB_HUB_LINK,
} from './shared';

/**
 * Shared building blocks for the ADDITIVE interview-vertical extension of the Primavera P6 /
 * Project Controls cluster. Interview search intent ONLY — these builders produce proxy
 * interview support + interview-preparation resources. They never create job-support, profile
 * engineering, candidate marketing or get-interview-scheduled pages (those already exist and are
 * out of scope for this extension).
 *
 * Positioning is accurate and authorized throughout: real-time interview guidance, mock
 * interviews, interview coaching and preparation. We never advertise concealed assistance during
 * an actual employer assessment, candidate impersonation, or any guaranteed interview/selection.
 * Hiring decisions are made solely by employers.
 *
 * Re-uses the cluster factory (p6Page / relatedLinks), the interviewHighlights set and the
 * generic p6InterviewFaqs generator from shared.ts, and adds interview-specific FAQ generators
 * for country, city, technical-topic and industry interview pages.
 */

// ─── Interview-cluster spoke anchor links (existing interview pages — cross-link, never dup) ──

export const P6_INTERVIEW_HUB_LINK = INTERVIEW_HUB_LINK; // '/primavera-p6-interview-proxy-support/'
export const P6_SCHEDULER_INTERVIEW_LINK: LandingRelatedLink = { label: 'Primavera P6 Scheduler interview support', href: '/primavera-p6-scheduler-interview-proxy-support/' };
export const PLANNING_ENGINEER_INTERVIEW_LINK: LandingRelatedLink = { label: 'Planning Engineer interview support', href: '/planning-engineer-interview-proxy-support/' };
export const PROJECT_SCHEDULER_INTERVIEW_LINK: LandingRelatedLink = { label: 'Project Scheduler interview support', href: '/project-scheduler-interview-proxy-support/' };
export const PC_ENGINEER_INTERVIEW_LINK: LandingRelatedLink = { label: 'Project Controls Engineer interview support', href: '/project-controls-engineer-interview-proxy-support/' };
export const TECH_EXERCISES_LINK: LandingRelatedLink = { label: 'Primavera P6 technical interview exercises', href: '/primavera-p6-technical-interview-exercises/' };
export const SCENARIO_QUESTIONS_LINK: LandingRelatedLink = { label: 'Planning Engineer scenario interview questions', href: '/planning-engineer-scenario-interview-questions/' };
export const P6_INTERVIEW_USA_LINK: LandingRelatedLink = { label: 'USA Primavera P6 interview support', href: '/primavera-p6-interview-proxy-support-usa/' };
export const P6_INTERVIEW_UK_LINK: LandingRelatedLink = { label: 'UK Primavera P6 interview support', href: '/primavera-p6-interview-proxy-support-uk/' };

// Re-export the knowledge-base + master/job hub anchors so content files import from one place.
export { PC_MASTER_HUB_LINK, INTERVIEW_HUB_LINK, KNOWLEDGE_HUB_LINK, P6_JOB_HUB_LINK, EXISTING, interviewHighlights, p6InterviewFaqs, relatedLinks };

// ─── Interview page builder ──────────────────────────────────────────────────

export function interviewPage(cfg: {
  slug: string;
  title: string;
  description: string;
  keywords: string[];
  h1: string;
  tagline: string;
  heroEyebrow?: string;
  painIntro: string;
  heroVariant: string;
  faqs: LandingFaqItem[];
  useCasesTitle: string;
  cases: string[];
  proxyTitle: string;
  proxyIntro: string;
  proxyPoints: string[];
  relatedLinks: ReturnType<typeof relatedLinks>;
  geoLine?: string;
  timezoneNote?: string;
}): LandingPageConfig {
  return p6Page({
    slug: cfg.slug,
    title: cfg.title,
    description: cfg.description,
    keywords: cfg.keywords,
    h1: cfg.h1,
    tagline: cfg.tagline,
    heroEyebrow: cfg.heroEyebrow ?? 'Interview Proxy Support',
    painIntro: cfg.painIntro,
    heroVariant: cfg.heroVariant,
    highlights: interviewHighlights,
    faqs: cfg.faqs,
    useCasesSection: { title: cfg.useCasesTitle, cases: cfg.cases },
    proxySection: { title: cfg.proxyTitle, intro: cfg.proxyIntro, points: cfg.proxyPoints },
    relatedLinks: cfg.relatedLinks,
    geoLine: cfg.geoLine,
    timezoneNote: cfg.timezoneNote,
  });
}

// ─── Interview FAQ generators (context-aware, materially distinct copy) ───────

/** Country-level Primavera P6 / project-controls interview FAQs. `tz` = business-hours note. */
export function interviewCountryFaqs(country: string, tz: string): LandingFaqItem[] {
  return [
    {
      question: `What Primavera P6 interview support do you provide in ${country}?`,
      answer: `We provide real-time, discreet proxy interview support and structured interview preparation for planning-engineer, project-scheduler and project-controls interviews in ${country}. Our in-house experts run mock interviews and give live guidance on CPM and float, baseline and variance, WBS and activity coding, resource and cost loading, Earned Value Management, schedule risk analysis and DCMA checks — calibrated to the roles, software and reporting standards ${country} employers actually hire for.`,
    },
    {
      question: `Which employers and formats do ${country} planning interviews use?`,
      answer: `We align to the interview formats used across ${country} — recruiter and technical screens, hiring-manager and panel rounds, practical Primavera P6 exercises and schedule-scenario walkthroughs — for consultancies, EPC contractors, data-centre developers, owner/operators and government programmes. We research the genuine, published requirements for each; we never fabricate an employer's confidential assessment questions.`,
    },
    {
      question: `What hours do you cover for ${country} interviews?`,
      answer: `We align with ${tz} and schedule mock interviews and live interview support to your exact interview slot, including early-morning and evening rounds.`,
    },
    {
      question: 'Is interview support confidential and authorized?',
      answer:
        'Yes. Every session is confidential. We provide interview preparation, coaching and real-time guidance; we do not impersonate candidates, join actual employer assessments under false pretences, or guarantee selection. Hiring decisions are made solely by employers.',
    },
    {
      question: 'How do I get started?',
      answer: `Message us on WhatsApp with your interview date, the role, the employer/format and likely topics. We assign the right planning or project-controls expert and run a pre-interview alignment session matched to your genuine experience.`,
    },
  ];
}

/** City-level interview FAQs. `focus` = local industry/hiring emphasis sentence. */
export function interviewCityFaqs(city: string, country: string, focus: string): LandingFaqItem[] {
  return [
    {
      question: `Do you provide Primavera P6 interview support for ${city} roles?`,
      answer: `Yes. We provide real-time proxy interview support and mock-interview preparation for planning, scheduling and project-controls interviews tied to ${city} (${country}) projects and employers. ${focus} We prepare you for the scheduling topics and scenarios those employers actually test, and align to ${city} interview times.`,
    },
    {
      question: `What do ${city} planning and controls interviews focus on?`,
      answer: `${focus} So interviews tend to probe the scheduling, progress, cost and risk skills those project types demand — on top of the universal Primavera P6 fundamentals (CPM, float, baselines, updates, EVM and DCMA quality).`,
    },
    {
      question: `Can you run a mock interview before my ${city} interview?`,
      answer: `Yes. We run a role- and employer-calibrated mock interview covering likely technical questions, a Primavera P6 exercise and a schedule scenario, then give you targeted feedback — and we can provide discreet real-time guidance during the live round.`,
    },
    {
      question: 'Is this confidential and authorized?',
      answer:
        'Yes. Sessions are confidential. We provide preparation and real-time interview guidance only — never impersonation, never covert participation in an actual employer assessment, and never a guaranteed outcome. We also never claim a local office in the city.',
    },
    {
      question: 'How do I get started?',
      answer: `Message us on WhatsApp with your ${city} interview details — role, employer/format and date — and we match you with the right planning or project-controls expert.`,
    },
  ];
}

/** Technical-topic interview FAQs. `topic` = the specialization; `summary` = one-line what-it-is. */
export function interviewTopicFaqs(topic: string, summary: string): LandingFaqItem[] {
  return [
    {
      question: `How is ${topic} tested in planning and project-controls interviews?`,
      answer: `${summary} In interviews it typically appears as a definition-plus-application question, a hand-calculation or a scenario — "walk me through how you would…" We prepare you to answer clearly and to demonstrate it on a Primavera P6 example the way interviewers expect.`,
    },
    {
      question: `What ${topic} questions should I expect?`,
      answer: `Expect fundamentals (what it is and why it matters), a practical application on a real schedule, and a judgement question about trade-offs or common mistakes. We cover the full range in mock interviews and provide real-time guidance during live technical rounds — using worked examples, never an employer's confidential question bank.`,
    },
    {
      question: `Can you help me demonstrate ${topic} on Primavera P6 live?`,
      answer: `Yes. Many interviews include a practical exercise. We prepare you to perform ${topic.toLowerCase()} in Primavera P6 under interview conditions and, where permitted, provide discreet real-time guidance so you can show the method confidently.`,
    },
    {
      question: 'Is the preparation realistic and honest?',
      answer:
        'Yes. We prepare you with genuine, widely-taught methods and realistic scenarios. We do not supply fabricated or leaked employer assessment questions, and we do not guarantee selection — only better, more confident preparation.',
    },
    {
      question: 'How do I get started?',
      answer: `Message us on WhatsApp with your interview date and the topics you want to cover. We assign the right expert and tailor the mock interview to your role and seniority.`,
    },
  ];
}

/** Industry interview FAQs. `industry` = the sector; `focus` = one-line sector emphasis. */
export function interviewIndustryFaqs(industry: string, focus: string): LandingFaqItem[] {
  return [
    {
      question: `What ${industry} planning interview support do you provide?`,
      answer: `We provide proxy interview support and mock-interview preparation for planning, scheduling and project-controls roles in ${industry}. ${focus} We prepare you for both the universal Primavera P6 fundamentals and the sequences, milestones and reporting that are specific to ${industry} interviews.`,
    },
    {
      question: `What makes ${industry} scheduling interviews different?`,
      answer: `${focus} Interviewers probe whether you understand that sector's critical sequences, long-lead items, interfaces and reporting expectations — not just generic CPM. We prepare you on exactly those sector-specific scenarios.`,
    },
    {
      question: `Do you cover the software ${industry} employers use?`,
      answer: `Yes — primarily Oracle Primavera P6, plus the risk, 4D and reporting tools common in ${industry} (such as Acumen/Safran Risk, SYNCHRO 4D and Power BI). We align the preparation to the stack named in your target role.`,
    },
    {
      question: 'Is interview support confidential and authorized?',
      answer:
        'Yes. Sessions are confidential. We provide preparation and real-time guidance only — never impersonation, covert assessment participation or guaranteed selection. Hiring decisions are the employer’s alone.',
    },
    {
      question: 'How do I get started?',
      answer: `Message us on WhatsApp with your role, the employer/format and your interview date, and we match you with an expert who knows ${industry} scheduling.`,
    },
  ];
}

import type { ComponentType } from 'react';
import { interviewArticleEntries } from '@/content/interview-articles';

export type InterviewFaq = { q: string; a: string };

export type InterviewData = {
  slug: string;
  /** When set, SEO canonical + structured data use this slug's URL (legacy alias). */
  canonicalSlug?: string;
  /** YYYY-MM-DD — sitemap lastmod + article modified signals; overrides `date` when newer. */
  lastmod?: string;
  title: string;
  description: string;
  date: string;
  layout?: string;
  keywords?: string;
  /** Optional `<title>` override (before the " | Proxy Tech Support" suffix). Falls back to `title`. */
  seoTitle?: string;
  /** Optional Open Graph / Twitter title override (no suffix). Falls back to the computed page title. */
  ogTitle?: string;
  /** Optional Open Graph / Twitter description override. Falls back to `description`. */
  ogDescription?: string;
  /** Optional Open Graph locale (e.g. "en_GB"). Defaults to "en_US" for existing articles. */
  ogLocale?: string;
  /** Optional article language for JSON-LD inLanguage (e.g. "en-GB"). Defaults to "en-US". */
  inLanguage?: string;
  /** FAQ pairs emitted as FAQPage JSON-LD structured data on the detail page. */
  faqs?: InterviewFaq[];
  /** Server Component that renders the interview body (HTML from body.html). */
  Article: ComponentType;
};

let cached: InterviewData[] | null = null;

function toInterviewData(): InterviewData[] {
  return interviewArticleEntries.map(({ meta, Article }) => ({
    slug: meta.slug,
    canonicalSlug: (meta as { canonicalSlug?: string }).canonicalSlug,
    lastmod: (meta as { lastmod?: string }).lastmod?.trim() || undefined,
    title: meta.title,
    description: meta.description,
    date: meta.date,
    layout: meta.layout,
    keywords: meta.keywords?.trim() ? meta.keywords : undefined,
    seoTitle: (meta as { seoTitle?: string }).seoTitle?.trim() || undefined,
    ogTitle: (meta as { ogTitle?: string }).ogTitle?.trim() || undefined,
    ogDescription: (meta as { ogDescription?: string }).ogDescription?.trim() || undefined,
    ogLocale: (meta as { ogLocale?: string }).ogLocale?.trim() || undefined,
    inLanguage: (meta as { inLanguage?: string }).inLanguage?.trim() || undefined,
    faqs: (meta as { faqs?: InterviewFaq[] }).faqs ?? undefined,
    Article,
  }));
}

export async function getAllInterviews(): Promise<InterviewData[]> {
  if (!cached) {
    cached = toInterviewData().sort((a, b) => (a.date < b.date ? 1 : -1));
  }
  return cached;
}

export async function getInterviewBySlug(slug: string): Promise<InterviewData | null> {
  const interviews = await getAllInterviews();
  return interviews.find((i) => i.slug === slug) ?? null;
}

export async function getAllInterviewSlugs(): Promise<string[]> {
  const interviews = await getAllInterviews();
  return interviews.map((i) => i.slug);
}

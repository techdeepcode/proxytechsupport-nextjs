import type { ComponentType } from 'react';
import { blogArticleEntries } from '@/content/blog-articles';
import type { ArticleFaq } from '@/components/ArticleStructuredData';

export type PostData = {
  slug: string;
  title: string;
  description: string;
  date: string;
  layout?: string;
  permalink?: string;
  keywords?: string;
  /** Optional `<title>` override (before the " | Proxy Tech Support" suffix). Falls back to `title`. */
  seoTitle?: string;
  /** Optional Open Graph / Twitter title override (no suffix). Falls back to the computed page title. */
  ogTitle?: string;
  /** Optional Open Graph / Twitter description override. Falls back to `description`. */
  ogDescription?: string;
  /** Optional Open Graph locale (e.g. "en_GB"). Defaults to "en_US" for existing posts. */
  ogLocale?: string;
  /** Optional article language for JSON-LD inLanguage (e.g. "en-GB"). Defaults to "en-US". */
  inLanguage?: string;
  /** Optional topic label for TechArticle `about` / `teaches` schema fields. */
  about?: string;
  /** Optional FAQs to emit as FAQPage JSON-LD alongside the article schema. */
  faqs?: ArticleFaq[];
  /** Override for og:article:modified_time when different from the published date. */
  lastmod?: string;
  /** Optional article-specific OG/Twitter/JSON-LD image path (e.g. /images/blog/x-og.png, 1200x630). Falls back to the site default. */
  ogImage?: string;
  /** Optional alt text for `ogImage`. */
  ogImageAlt?: string;
  /** Server Component that renders the article body (HTML/TSX). */
  Article: ComponentType;
};

let cached: PostData[] | null = null;

function toPostData(): PostData[] {
  return blogArticleEntries.map(({ meta, Article }) => ({
    slug: meta.slug,
    title: meta.title,
    description: meta.description,
    date: meta.date,
    keywords: meta.keywords?.trim() ? meta.keywords : undefined,
    layout: 'blog',
    permalink: meta.permalink?.trim() ? meta.permalink.trim() : undefined,
    seoTitle: (meta as Record<string, unknown>).seoTitle as string | undefined,
    ogTitle: (meta as Record<string, unknown>).ogTitle as string | undefined,
    ogDescription: (meta as Record<string, unknown>).ogDescription as string | undefined,
    ogLocale: (meta as Record<string, unknown>).ogLocale as string | undefined,
    inLanguage: (meta as Record<string, unknown>).inLanguage as string | undefined,
    about: (meta as Record<string, unknown>).about as string | undefined,
    faqs: (meta as Record<string, unknown>).faqs as ArticleFaq[] | undefined,
    lastmod: (meta as Record<string, unknown>).lastmod as string | undefined,
    ogImage: (meta as Record<string, unknown>).ogImage as string | undefined,
    ogImageAlt: (meta as Record<string, unknown>).ogImageAlt as string | undefined,
    Article,
  }));
}

export async function getAllPosts(): Promise<PostData[]> {
  if (!cached) {
    cached = toPostData().sort((a, b) => (a.date < b.date ? 1 : -1));
  }
  return cached;
}

export async function getPostBySlug(slug: string): Promise<PostData | null> {
  const posts = await getAllPosts();
  return posts.find((p) => p.slug === slug) ?? null;
}

export async function getAllPostSlugs(): Promise<string[]> {
  const posts = await getAllPosts();
  return posts.map((p) => p.slug);
}

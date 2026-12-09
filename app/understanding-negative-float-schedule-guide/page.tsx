import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'understanding-negative-float-schedule-guide')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_understanding_negative_float_schedule_guide() {
  return <LandingPageTemplate config={config} />;
}

import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'advanced-work-packaging-guide')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_advanced_work_packaging_guide() {
  return <LandingPageTemplate config={config} />;
}

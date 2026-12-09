import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'delay-analysis-methods-guide')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_delay_analysis_methods_guide() {
  return <LandingPageTemplate config={config} />;
}

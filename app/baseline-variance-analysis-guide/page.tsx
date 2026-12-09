import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'baseline-variance-analysis-guide')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_baseline_variance_analysis_guide() {
  return <LandingPageTemplate config={config} />;
}

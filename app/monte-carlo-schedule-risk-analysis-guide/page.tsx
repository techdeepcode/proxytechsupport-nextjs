import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'monte-carlo-schedule-risk-analysis-guide')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_monte_carlo_schedule_risk_analysis_guide() {
  return <LandingPageTemplate config={config} />;
}

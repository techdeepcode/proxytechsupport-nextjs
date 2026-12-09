import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'schedule-risk-analysis-training')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_schedule_risk_analysis_training() {
  return <LandingPageTemplate config={config} />;
}

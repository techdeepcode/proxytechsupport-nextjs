import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'ai-schedule-risk-prediction-job-support')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_ai_schedule_risk_prediction_job_support() {
  return <LandingPageTemplate config={config} />;
}

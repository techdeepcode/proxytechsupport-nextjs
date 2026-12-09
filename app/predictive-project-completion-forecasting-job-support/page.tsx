import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'predictive-project-completion-forecasting-job-support')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_predictive_project_completion_forecasting_job_support() {
  return <LandingPageTemplate config={config} />;
}

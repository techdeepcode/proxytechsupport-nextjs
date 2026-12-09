import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'semiconductor-fab-scheduling-job-support')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_semiconductor_fab_scheduling_job_support() {
  return <LandingPageTemplate config={config} />;
}

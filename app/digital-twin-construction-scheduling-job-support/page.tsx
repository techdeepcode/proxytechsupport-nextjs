import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'digital-twin-construction-scheduling-job-support')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_digital_twin_construction_scheduling_job_support() {
  return <LandingPageTemplate config={config} />;
}

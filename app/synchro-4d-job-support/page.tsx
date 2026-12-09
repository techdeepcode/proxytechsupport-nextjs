import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'synchro-4d-job-support')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_synchro_4d_job_support() {
  return <LandingPageTemplate config={config} />;
}

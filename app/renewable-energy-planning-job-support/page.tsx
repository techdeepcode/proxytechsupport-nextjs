import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'renewable-energy-planning-job-support')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_renewable_energy_planning_job_support() {
  return <LandingPageTemplate config={config} />;
}

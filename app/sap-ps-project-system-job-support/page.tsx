import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'sap-ps-project-system-job-support')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_sap_ps_project_system_job_support() {
  return <LandingPageTemplate config={config} />;
}

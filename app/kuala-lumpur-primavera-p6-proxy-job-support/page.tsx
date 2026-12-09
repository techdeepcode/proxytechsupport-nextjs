import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'kuala-lumpur-primavera-p6-proxy-job-support')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_kuala_lumpur_primavera_p6_proxy_job_support() {
  return <LandingPageTemplate config={config} />;
}

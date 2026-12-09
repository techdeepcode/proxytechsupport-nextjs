import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'primavera-p6-interview-proxy-support-saudi-arabia')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_primavera_p6_interview_proxy_support_saudi_arabia() {
  return <LandingPageTemplate config={config} />;
}

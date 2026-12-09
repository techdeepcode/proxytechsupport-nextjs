import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'rail-metro-infrastructure-interview-proxy-support')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_rail_metro_infrastructure_interview_proxy_support() {
  return <LandingPageTemplate config={config} />;
}

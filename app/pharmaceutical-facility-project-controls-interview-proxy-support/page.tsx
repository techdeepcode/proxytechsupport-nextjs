import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'pharmaceutical-facility-project-controls-interview-proxy-support')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_pharmaceutical_facility_project_controls_interview_proxy_support() {
  return <LandingPageTemplate config={config} />;
}

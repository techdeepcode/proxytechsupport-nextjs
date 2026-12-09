import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'project-controls-manager-interview-proxy-support')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_project_controls_manager_interview_proxy_support() {
  return <LandingPageTemplate config={config} />;
}

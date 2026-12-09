import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'planning-engineer-get-interview-scheduled')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_planning_engineer_get_interview_scheduled() {
  return <LandingPageTemplate config={config} />;
}

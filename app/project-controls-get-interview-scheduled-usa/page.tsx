import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'project-controls-get-interview-scheduled-usa')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_project_controls_get_interview_scheduled_usa() {
  return <LandingPageTemplate config={config} />;
}

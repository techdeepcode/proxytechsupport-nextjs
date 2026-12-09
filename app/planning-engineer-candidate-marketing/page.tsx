import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'planning-engineer-candidate-marketing')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_planning_engineer_candidate_marketing() {
  return <LandingPageTemplate config={config} />;
}

import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'dcma-14-point-assessment-guide')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_dcma_14_point_assessment_guide() {
  return <LandingPageTemplate config={config} />;
}

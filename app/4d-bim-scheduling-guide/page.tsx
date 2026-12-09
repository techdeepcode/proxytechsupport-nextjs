import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === '4d-bim-scheduling-guide')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_4d_bim_scheduling_guide() {
  return <LandingPageTemplate config={config} />;
}

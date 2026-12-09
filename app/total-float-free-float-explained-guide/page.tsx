import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'total-float-free-float-explained-guide')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_total_float_free_float_explained_guide() {
  return <LandingPageTemplate config={config} />;
}

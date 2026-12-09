import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'wbs-development-primavera-p6-guide')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_wbs_development_primavera_p6_guide() {
  return <LandingPageTemplate config={config} />;
}

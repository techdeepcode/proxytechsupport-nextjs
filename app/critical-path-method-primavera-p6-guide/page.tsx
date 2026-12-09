import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'critical-path-method-primavera-p6-guide')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_critical_path_method_primavera_p6_guide() {
  return <LandingPageTemplate config={config} />;
}

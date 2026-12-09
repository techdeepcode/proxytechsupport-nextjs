import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'primavera-p6-negative-float-troubleshooting-support')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_primavera_p6_negative_float_troubleshooting_support() {
  return <LandingPageTemplate config={config} />;
}

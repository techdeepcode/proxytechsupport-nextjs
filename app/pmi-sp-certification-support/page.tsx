import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'pmi-sp-certification-support')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_pmi_sp_certification_support() {
  return <LandingPageTemplate config={config} />;
}

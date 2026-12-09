import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'eps-obs-wbs-cbs-enterprise-structure-guide')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_eps_obs_wbs_cbs_enterprise_structure_guide() {
  return <LandingPageTemplate config={config} />;
}

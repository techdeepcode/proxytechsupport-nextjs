import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'schedule-logic-relationships-fs-ss-ff-sf-guide')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_schedule_logic_relationships_fs_ss_ff_sf_guide() {
  return <LandingPageTemplate config={config} />;
}

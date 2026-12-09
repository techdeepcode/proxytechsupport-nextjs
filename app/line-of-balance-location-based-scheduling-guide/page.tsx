import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'line-of-balance-location-based-scheduling-guide')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_line_of_balance_location_based_scheduling_guide() {
  return <LandingPageTemplate config={config} />;
}

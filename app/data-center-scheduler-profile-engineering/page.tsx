import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'data-center-scheduler-profile-engineering')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_data_center_scheduler_profile_engineering() {
  return <LandingPageTemplate config={config} />;
}

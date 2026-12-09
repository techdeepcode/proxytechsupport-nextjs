import type { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';
import { allPrimaveraClusterPages } from '@/data/primavera';
import { landingPageMetadata } from '@/lib/site-seo';

const config = allPrimaveraClusterPages.find((p) => p.slug === 'wbs-schedule-logic-interview-questions')!;

export const metadata: Metadata = landingPageMetadata(config);

export default function PrimaveraPage_wbs_schedule_logic_interview_questions() {
  return <LandingPageTemplate config={config} />;
}

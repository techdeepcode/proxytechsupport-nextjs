/**
 * Single self-dispatching addon rendered once inside LandingPageTemplate,
 * immediately before the footer. It inspects the page slug and renders the
 * correct additive six-country expansion block:
 *
 *   - proxy-interview-* / interview-proxy-support-ireland → Interview Proxy addons
 *   - job-support-{country}                               → Job Support cross-service
 *   - proxy-interview-support (hub)                       → six-country nav
 *   - anything else                                       → null (unrelated pages
 *     are completely unaffected)
 */
import InterviewProxyCountryAddons from './InterviewProxyCountryAddons';
import JobSupportCrossServiceAddons from './JobSupportCrossServiceAddons';
import SixCountryNav from './SixCountryNav';
import { INTERVIEW_PROXY_SLUG_TO_KEY } from './interview-proxy-data';

const JOB_SUPPORT_SLUGS = new Set([
  'job-support-usa', 'job-support-canada', 'job-support-uk',
  'job-support-germany', 'job-support-ireland', 'job-support-spain',
]);

const PROXY_HUB_ENTRIES = [
  { name: 'USA', links: [{ label: 'Proxy Interview — USA', href: '/proxy-interview-usa/' }] },
  { name: 'Canada', links: [{ label: 'Proxy Interview — Canada', href: '/proxy-interview-canada/' }] },
  { name: 'UK', links: [{ label: 'Proxy Interview — UK', href: '/proxy-interview-uk/' }] },
  { name: 'Germany', links: [{ label: 'Proxy Interview — Germany', href: '/proxy-interview-germany/' }] },
  { name: 'Ireland', links: [{ label: 'Interview Proxy Support — Ireland', href: '/interview-proxy-support-ireland/' }] },
  { name: 'Spain', links: [{ label: 'Proxy Interview — Spain', href: '/proxy-interview-spain/' }] },
];

export default function LandingPageSeoAddons({ slug }: { slug: string }) {
  if (slug in INTERVIEW_PROXY_SLUG_TO_KEY) {
    return <InterviewProxyCountryAddons slug={slug} />;
  }
  if (JOB_SUPPORT_SLUGS.has(slug)) {
    return <JobSupportCrossServiceAddons slug={slug} />;
  }
  if (slug === 'proxy-interview-support') {
    return (
      <SixCountryNav
        id="sx-proxy-hub-countries"
        eyebrow="Interview Proxy by Country"
        heading="Interview Proxy Support Across Six Priority Countries"
        lead="Choose your country for a dedicated Interview Proxy and Proxy Interview landing page with local time-zone coverage, in-demand technologies, and a direct WhatsApp enquiry for interviews you already have scheduled."
        entries={PROXY_HUB_ENTRIES}
      />
    );
  }
  return null;
}

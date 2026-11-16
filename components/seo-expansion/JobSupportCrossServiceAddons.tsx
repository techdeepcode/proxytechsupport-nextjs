/**
 * Additive compact cross-service section for the six country Job Support pages
 * (Part 7). Adds only an "Explore Our Other IT Career Services" block that links
 * to the country's Interview Proxy, Get Interview Scheduled, and the parent
 * Interview Proxy hub. The existing Job Support content and CTAs are untouched.
 * Returns null for any non-target slug.
 */
import { SxStyles } from './ui';

interface JobSupportCountry {
  name: string;
  proxyUrl: string;
  scheduledUrl: string;
  /** Differentiated intro so the six pages are not verbatim copies. */
  intro: string;
}

const COUNTRIES: Record<string, JobSupportCountry> = {
  'job-support-usa': {
    name: 'USA',
    proxyUrl: '/proxy-interview-usa/',
    scheduledUrl: '/get-interview-scheduled-usa/',
    intro: 'Job Support keeps you delivering on the job. If your next move is a US interview loop or you are still chasing shortlists, these services pick up from here.',
  },
  'job-support-canada': {
    name: 'Canada',
    proxyUrl: '/proxy-interview-canada/',
    scheduledUrl: '/get-interview-scheduled-canada/',
    intro: 'Beyond day-to-day Canadian job support, we also help when you have a technical interview booked or when your profile is not generating recruiter calls.',
  },
  'job-support-uk': {
    name: 'UK',
    proxyUrl: '/proxy-interview-uk/',
    scheduledUrl: '/get-interview-scheduled-uk/',
    intro: 'Need more than ongoing UK job support? Whether you are heading into an assessment round or want more interview invitations, explore the related services below.',
  },
  'job-support-germany': {
    name: 'Germany',
    proxyUrl: '/proxy-interview-germany/',
    scheduledUrl: '/get-interview-scheduled-germany/',
    intro: 'Our German-market job support pairs naturally with Interview Proxy for upcoming technical rounds and Profile Engineering for candidates not yet getting shortlisted.',
  },
  'job-support-ireland': {
    name: 'Ireland',
    proxyUrl: '/interview-proxy-support-ireland/',
    scheduledUrl: '/get-interview-scheduled-ireland/',
    intro: 'If you are interviewing with a multinational employer in Ireland, or applications are not converting to calls, these companion services are built for exactly that.',
  },
  'job-support-spain': {
    name: 'Spain',
    proxyUrl: '/proxy-interview-spain/',
    scheduledUrl: '/get-interview-scheduled-spain/',
    intro: 'Alongside Spain job support, we offer Interview Proxy support for scheduled technical interviews and Get Interview Scheduled for stronger recruiter visibility.',
  },
};

export default function JobSupportCrossServiceAddons({ slug }: { slug: string }) {
  const c = COUNTRIES[slug];
  if (!c) return null;

  return (
    <>
      <SxStyles />
      <section className="sx-section sx-section--alt sx-section--line" aria-labelledby={`sx-js-${slug}`}>
        <div className="sx-inner">
          <p className="sx-eyebrow">More IT Career Services</p>
          <h2 className="sx-h2" id={`sx-js-${slug}`}>Explore Our Other IT Career Services in {c.name}</h2>
          <p className="sx-lead">{c.intro}</p>
          <div className="sx-countries" style={{ gridTemplateColumns: '1fr' }}>
            <div className="sx-country-card">
              <div className="sx-country-links" style={{ gap: '.7rem' }}>
                <a className="sx-country-link" href={c.proxyUrl}>
                  Interview Proxy Services — {c.name}: Live Interview Proxy and Technical Interview Proxy support for scheduled technical rounds.
                </a>
                <a className="sx-country-link" href="/proxy-interview-support/">
                  Proxy Interview Services (Hub): compare every Proxy Interview option across technologies and countries.
                </a>
                <a className="sx-country-link" href={c.scheduledUrl}>
                  Get Interview Scheduled — {c.name}: Profile Engineering to turn applications into interview invitations.
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

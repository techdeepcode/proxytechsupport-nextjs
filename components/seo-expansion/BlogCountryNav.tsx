/**
 * Additive contextual country navigation for the two November 2026 blog
 * articles (Part 9). Rendered after the existing article body — the article
 * HTML, title, slug, and metadata are never touched.
 *
 *   variant="interview-proxy"  → Article 1 (candidates with an interview
 *                                scheduled). Prioritises USA, Canada, UK with
 *                                a secondary international row.
 *   variant="get-scheduled"    → Article 2 (candidates not getting interviews).
 */
import { SxStyles } from './ui';

const PROXY_PRIMARY = [
  { label: 'Interview Proxy — USA', href: '/proxy-interview-usa/' },
  { label: 'Interview Proxy — Canada', href: '/proxy-interview-canada/' },
  { label: 'Interview Proxy — UK', href: '/proxy-interview-uk/' },
];
const PROXY_INTERNATIONAL = [
  { label: 'Interview Proxy — Germany', href: '/proxy-interview-germany/' },
  { label: 'Interview Proxy Support — Ireland', href: '/interview-proxy-support-ireland/' },
  { label: 'Interview Proxy — Spain', href: '/proxy-interview-spain/' },
];
const SCHEDULED = [
  { label: 'Get Interview Scheduled — USA', href: '/get-interview-scheduled-usa/' },
  { label: 'Get Interview Scheduled — Canada', href: '/get-interview-scheduled-canada/' },
  { label: 'Get Interview Scheduled — UK', href: '/get-interview-scheduled-uk/' },
  { label: 'Get Interview Scheduled — Germany', href: '/get-interview-scheduled-germany/' },
  { label: 'Get Interview Scheduled — Ireland', href: '/get-interview-scheduled-ireland/' },
  { label: 'Get Interview Scheduled — Spain', href: '/get-interview-scheduled-spain/' },
];

export default function BlogCountryNav({ variant }: { variant: 'interview-proxy' | 'get-scheduled' }) {
  return (
    <>
      <SxStyles />
      <section className="sx-section sx-section--alt sx-section--line" aria-labelledby="sx-blog-nav" style={{ marginTop: '2rem', borderRadius: 'var(--pts-card-radius)' }}>
        <div className="sx-inner">
          {variant === 'interview-proxy' ? (
            <>
              <p className="sx-eyebrow">Interview Already Scheduled?</p>
              <h2 className="sx-h2" id="sx-blog-nav">Get Live Interview Proxy Support by Country</h2>
              <p className="sx-lead">
                If your technical interview is already booked, go straight to the Interview Proxy landing page for your country.
              </p>
              <div className="sx-linkgroup" style={{ marginBottom: '1.1rem' }}>
                <p className="sx-linkgroup-title">Primary markets — USA, Canada, UK</p>
                <div className="sx-links">
                  {PROXY_PRIMARY.map((l) => (<a key={l.href} className="sx-link" href={l.href}>{l.label}</a>))}
                </div>
              </div>
              <div className="sx-linkgroup">
                <p className="sx-linkgroup-title">Also available internationally</p>
                <div className="sx-links">
                  {PROXY_INTERNATIONAL.map((l) => (<a key={l.href} className="sx-link" href={l.href}>{l.label}</a>))}
                </div>
              </div>
            </>
          ) : (
            <>
              <p className="sx-eyebrow">Not Getting Interviews?</p>
              <h2 className="sx-h2" id="sx-blog-nav">Get Interview Scheduled — Choose Your Country</h2>
              <p className="sx-lead">
                If applications are not converting into interview calls, start with Profile Engineering for your target country.
              </p>
              <div className="sx-links">
                {SCHEDULED.map((l) => (<a key={l.href} className="sx-link" href={l.href}>{l.label}</a>))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}

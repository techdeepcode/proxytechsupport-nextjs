/**
 * Reusable additive six-country navigation grid (Parts 8 & 10). Used by the
 * Interview Proxy hub, the Get Interview Scheduled hub, and the Locations hub.
 * Renders a NEW section only — never alters existing hub content.
 */
import { SxStyles } from './ui';

export interface CountryNavEntry {
  name: string;
  links: { label: string; href: string }[];
}

export default function SixCountryNav({
  id,
  eyebrow,
  heading,
  lead,
  entries,
  tone = 'alt',
}: {
  id: string;
  eyebrow: string;
  heading: string;
  lead: string;
  entries: CountryNavEntry[];
  tone?: 'alt' | 'white';
}) {
  return (
    <>
      <SxStyles />
      <section className={`sx-section sx-section--${tone} sx-section--line`} aria-labelledby={id}>
        <div className="sx-inner">
          <p className="sx-eyebrow">{eyebrow}</p>
          <h2 className="sx-h2" id={id}>{heading}</h2>
          <p className="sx-lead">{lead}</p>
          <div className="sx-countries">
            {entries.map((e) => (
              <div key={e.name} className="sx-country-card">
                <p className="sx-country-name">{e.name}</p>
                <div className="sx-country-links">
                  {e.links.map((l) => (
                    <a key={l.href + l.label} className="sx-country-link" href={l.href}>
                      <span aria-hidden>→</span> {l.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

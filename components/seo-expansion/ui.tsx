/**
 * Shared, scoped UI primitives + styles for the additive six-country SEO
 * expansion. Every class is prefixed `sx-` and every colour reuses the
 * existing site design tokens (CSS custom properties). Exactly one top-level
 * expansion component renders per page, so the single <SxStyles /> block is
 * injected once with no duplication.
 *
 * This module adds NEW presentation only. It imports and reuses the existing
 * canonical WhatsApp contact (lib/enquiry-whatsapp.ts → 919660614469).
 */
import {
  interviewProxyEnquiryLink,
  getScheduledEnquiryLink,
} from '@/lib/enquiry-whatsapp';

export interface SxLink {
  label: string;
  href: string;
}

export interface SxLinkGroup {
  title: string;
  links: SxLink[];
}

export function WAIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function CheckIcon({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function ArrowIcon({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden style={{ flexShrink: 0, marginTop: 2 }}>
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

/** Directory of grouped internal links (technology / career-path navigation). */
export function SxLinkDirectory({ groups }: { groups: SxLinkGroup[] }) {
  return (
    <div className="sx-linkdir">
      {groups.map((g) => (
        <div key={g.title} className="sx-linkgroup">
          <p className="sx-linkgroup-title">{g.title}</p>
          <div className="sx-links">
            {g.links.map((l) => (
              <a key={l.href + l.label} href={l.href} className="sx-link">{l.label}</a>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** A compact, responsive WhatsApp enquiry card with a structured prefilled message. */
export function EnquiryCTA({
  variant,
  country,
  sourcePage,
  heading,
  intro,
  fields,
}: {
  variant: 'interview-proxy' | 'get-scheduled';
  country: string;
  sourcePage: string;
  heading: string;
  intro: string;
  fields: string[];
}) {
  const href =
    variant === 'interview-proxy'
      ? interviewProxyEnquiryLink(country, sourcePage)
      : getScheduledEnquiryLink(country, sourcePage);
  const btnLabel =
    variant === 'interview-proxy'
      ? 'Start Interview Proxy Enquiry on WhatsApp'
      : 'Start Get Interview Scheduled Enquiry on WhatsApp';
  return (
    <div className="sx-enquiry">
      <h3 className="sx-enquiry-h3">{heading}</h3>
      <p className="sx-enquiry-intro">{intro}</p>
      <ul className="sx-enquiry-fields">
        {fields.map((f) => (
          <li key={f} className="sx-field"><span className="sx-field-dot" aria-hidden /> {f}</li>
        ))}
      </ul>
      <a href={href} target="_blank" rel="noopener noreferrer" className="sx-wa-btn">
        <WAIcon /> {btnLabel}
      </a>
    </div>
  );
}

export function SxStyles() {
  return (
    <style>{`
      .sx-section { position:relative; z-index:0; padding:clamp(2.75rem,5.5vw,4.5rem) 1rem; }
      .sx-section--alt   { background:var(--pts-section-alt); }
      .sx-section--white { background:var(--pts-bg); }
      .sx-section--line  { border-top:1px solid var(--pts-border); }
      .sx-inner { width:100%; max-width:var(--pts-content-max); margin:0 auto; }
      .sx-eyebrow { font-size:.72rem; font-weight:700; letter-spacing:.18em; text-transform:uppercase; color:var(--pts-accent); margin-bottom:.55rem; }
      .sx-h2 { font-family:Georgia,'Times New Roman',serif; font-size:clamp(1.4rem,2.6vw,2rem); font-weight:700; color:var(--pts-text); line-height:1.25; margin-bottom:.6rem; }
      .sx-lead { font-size:.97rem; color:var(--pts-text-muted); line-height:1.75; margin-bottom:1.9rem; max-width:720px; }

      .sx-grid-2 { display:grid; gap:1.1rem; grid-template-columns:1fr; }
      @media(min-width:768px){ .sx-grid-2{ grid-template-columns:1fr 1fr; } }
      .sx-grid-3 { display:grid; gap:1.1rem; grid-template-columns:1fr; }
      @media(min-width:640px){  .sx-grid-3{ grid-template-columns:repeat(2,1fr); } }
      @media(min-width:1024px){ .sx-grid-3{ grid-template-columns:repeat(3,1fr); } }
      .sx-card { background:var(--pts-card-bg); border:1px solid var(--pts-border); border-radius:var(--pts-card-radius); padding:1.35rem 1.45rem; box-shadow:var(--pts-shadow-lp); }
      .sx-card-title { font-size:.98rem; font-weight:700; color:var(--pts-text); line-height:1.35; margin-bottom:.45rem; }
      .sx-card-desc { font-size:.9rem; color:var(--pts-text-muted); line-height:1.7; }

      .sx-checklist { display:flex; flex-direction:column; gap:.6rem; max-width:760px; }
      .sx-check-item { display:flex; gap:.55rem; align-items:flex-start; font-size:.92rem; color:var(--pts-text-muted); line-height:1.6; }
      .sx-check-icon { width:20px; height:20px; border-radius:50%; flex-shrink:0; background:rgba(0,223,130,.14); color:var(--pts-forest); display:flex; align-items:center; justify-content:center; margin-top:1px; }

      .sx-linkdir { display:flex; flex-direction:column; gap:1.35rem; }
      .sx-linkgroup { }
      .sx-linkgroup-title { font-size:.76rem; font-weight:800; letter-spacing:.1em; text-transform:uppercase; color:var(--pts-text-subtle); margin-bottom:.6rem; }
      .sx-links { display:flex; flex-wrap:wrap; gap:.5rem; }
      .sx-link { font-size:.82rem; color:var(--pts-forest); text-decoration:none; font-weight:600; border:1px solid var(--pts-border); border-radius:6px; padding:.34rem .7rem; background:var(--pts-card-bg); transition:border-color .15s,color .15s; }
      .sx-link:hover { border-color:var(--pts-accent); color:var(--pts-forest-hover); }

      .sx-enquiry { background:var(--pts-card-bg); border:1px solid var(--pts-border); border-left:4px solid var(--pts-accent); border-radius:var(--pts-card-radius); padding:1.5rem 1.65rem; box-shadow:var(--pts-shadow-lp); max-width:720px; }
      .sx-enquiry-h3 { font-size:1.05rem; font-weight:700; color:var(--pts-text); margin-bottom:.5rem; line-height:1.35; }
      .sx-enquiry-intro { font-size:.92rem; color:var(--pts-text-muted); line-height:1.7; margin-bottom:1.1rem; }
      .sx-enquiry-fields { list-style:none; margin:0 0 1.35rem; padding:0; display:grid; gap:.4rem .9rem; grid-template-columns:1fr; }
      @media(min-width:640px){ .sx-enquiry-fields{ grid-template-columns:1fr 1fr; } }
      .sx-field { display:flex; align-items:center; gap:.5rem; font-size:.86rem; color:var(--pts-text-muted); }
      .sx-field-dot { width:6px; height:6px; border-radius:50%; background:var(--pts-forest); flex-shrink:0; }
      .sx-wa-btn { display:inline-flex; align-items:center; gap:.5rem; background:#25D366; color:#fff; font-weight:700; font-size:.92rem; padding:.8rem 1.5rem; border-radius:50px; text-decoration:none; transition:filter .2s,transform .2s; }
      .sx-wa-btn:hover { filter:brightness(1.08); transform:translateY(-1px); }

      .sx-flow { display:flex; flex-wrap:wrap; gap:.55rem; align-items:center; margin-top:1.4rem; padding:1.15rem 1.4rem; background:var(--pts-card-bg); border:1px solid var(--pts-border); border-radius:var(--pts-card-radius); box-shadow:var(--pts-shadow-lp); }
      .sx-flow-step { font-size:.86rem; font-weight:700; color:var(--pts-forest); background:rgba(0,223,130,.1); border:1px solid rgba(0,223,130,.22); border-radius:6px; padding:.3rem .72rem; }
      .sx-flow-arrow { color:var(--pts-text-subtle); font-size:1rem; font-weight:700; }

      .sx-countries { display:grid; gap:1.1rem; grid-template-columns:1fr; }
      @media(min-width:640px){  .sx-countries{ grid-template-columns:repeat(2,1fr); } }
      @media(min-width:1024px){ .sx-countries{ grid-template-columns:repeat(3,1fr); } }
      .sx-country-card { background:var(--pts-card-bg); border:1px solid var(--pts-border); border-radius:var(--pts-card-radius); padding:1.3rem 1.4rem; box-shadow:var(--pts-shadow-lp); }
      .sx-country-name { font-size:1rem; font-weight:800; color:var(--pts-text); margin-bottom:.75rem; display:flex; align-items:center; gap:.5rem; }
      .sx-country-links { display:flex; flex-direction:column; gap:.4rem; }
      .sx-country-link { font-size:.88rem; color:var(--pts-forest); text-decoration:none; font-weight:600; display:inline-flex; align-items:center; gap:.4rem; }
      .sx-country-link:hover { color:var(--pts-forest-hover); text-decoration:underline; }

      @media(max-width:768px){
        .sx-section { padding:2.25rem 1rem; }
        .sx-wa-btn { width:100%; justify-content:center; min-height:50px; font-size:1rem; border-radius:12px; }
      }
    `}</style>
  );
}

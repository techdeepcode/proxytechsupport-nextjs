/**
 * Additive sections appended to each of the six country Interview Proxy pages
 * (Part 5). Rendered below the existing template content, above the footer.
 * Pure addition — no existing content is touched. Returns null for any slug
 * that is not one of the six target Interview Proxy pages.
 */
import {
  SxStyles,
  SxLinkDirectory,
  EnquiryCTA,
  CheckIcon,
} from './ui';
import {
  INTERVIEW_PROXY_COUNTRIES,
  INTERVIEW_PROXY_SLUG_TO_KEY,
  INTERVIEW_ROUND_TYPES,
  PROXY_ENQUIRY_FIELDS,
  ROUND_EXAMPLES,
  techDirectory,
} from './interview-proxy-data';

export default function InterviewProxyCountryAddons({ slug }: { slug: string }) {
  const key = INTERVIEW_PROXY_SLUG_TO_KEY[slug];
  const c = key ? INTERVIEW_PROXY_COUNTRIES[key] : undefined;
  if (!c) return null;

  const rounds = c.roundOrder.map((k) => ROUND_EXAMPLES[k]).filter(Boolean);

  return (
    <>
      <SxStyles />

      {/* ── 5.1 Already have a technical interview scheduled? ───────────── */}
      <section className="sx-section sx-section--white sx-section--line" aria-labelledby={`sx-sched-${c.key}`}>
        <div className="sx-inner">
          <p className="sx-eyebrow">Interview Already Booked</p>
          <h2 className="sx-h2" id={`sx-sched-${c.key}`}>Already Have a Technical Interview Scheduled in {c.name}?</h2>
          <p className="sx-lead">
            If you have already received an interview invitation from a {c.name} employer or client, our Live Interview Proxy and
            Technical Interview Proxy experts can support you in real time. We cover every technical format — so whichever round is
            next, you are not walking in alone.
          </p>
          <div className="sx-grid-3" style={{ marginBottom: '1.9rem' }}>
            {INTERVIEW_ROUND_TYPES.map((r) => (
              <div key={r} className="sx-check-item">
                <span className="sx-check-icon"><CheckIcon /></span>
                <span>{r}</span>
              </div>
            ))}
          </div>
          <EnquiryCTA
            variant="interview-proxy"
            country={c.name}
            sourcePage={c.proxyUrl}
            heading={`Contact Proxy Tech Support about your ${c.name} interview`}
            intro="To help us match you with the right expert quickly, share the following when you message us on WhatsApp. We only need what you are comfortable sharing — no documents required to start."
            fields={PROXY_ENQUIRY_FIELDS}
          />
        </div>
      </section>

      {/* ── 5.2 Technology Interview Proxy directory ────────────────────── */}
      <section className="sx-section sx-section--alt" aria-labelledby={`sx-tech-${c.key}`}>
        <div className="sx-inner">
          <p className="sx-eyebrow">Technology Directory</p>
          <h2 className="sx-h2" id={`sx-tech-${c.key}`}>Interview Proxy by Technology for {c.name} Candidates</h2>
          <p className="sx-lead">
            Jump straight to the specialist Interview Proxy and Proxy Interview resource that matches your stack. Each link opens an
            existing page with deeper, role-specific guidance.
          </p>
          <SxLinkDirectory groups={techDirectory(c.aimlLink)} />
        </div>
      </section>

      {/* ── 5.3 Round-specific technical examples ───────────────────────── */}
      <section className="sx-section sx-section--white" aria-labelledby={`sx-rounds-${c.key}`}>
        <div className="sx-inner">
          <p className="sx-eyebrow">What the Rounds Look Like</p>
          <h2 className="sx-h2" id={`sx-rounds-${c.key}`}>Real Technical Depth Behind {c.name} Interview Rounds</h2>
          <p className="sx-lead">
            These are the kinds of problems {c.name} hiring teams explore in live technical rounds. Our Interview Proxy experts work
            through them with you in real time — reasoning aloud, not reciting memorised answers.
          </p>
          <div className="sx-grid-2">
            {rounds.map((r) => (
              <div key={r.label} className="sx-card">
                <h3 className="sx-card-title">{r.label}</h3>
                <p className="sx-card-desc">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5.4 Country-specific interview coverage ─────────────────────── */}
      <section className="sx-section sx-section--alt sx-section--line" aria-labelledby={`sx-geo-${c.key}`}>
        <div className="sx-inner">
          <p className="sx-eyebrow">Localised for {c.name}</p>
          <h2 className="sx-h2" id={`sx-geo-${c.key}`}>Interview Proxy Coverage Across {c.name}</h2>
          <p className="sx-lead">
            We support candidates interviewing with employers and clients across {c.name} — aligning to local working hours and the
            technology areas hiring most actively in this market.
          </p>
          <div className="sx-grid-3">
            <div className="sx-card">
              <h3 className="sx-card-title">Regions we support</h3>
              <p className="sx-card-desc">{c.cities.join(' · ')}</p>
            </div>
            <div className="sx-card">
              <h3 className="sx-card-title">Interview time zones</h3>
              <p className="sx-card-desc">{c.timezones}. We schedule support around your exact interview slot.</p>
            </div>
            <div className="sx-card">
              <h3 className="sx-card-title">In-demand technology areas</h3>
              <p className="sx-card-desc">{c.industries.join(' · ')}.</p>
            </div>
          </div>
          <nav className="sx-links" aria-label={`Other ${c.name} services`} style={{ marginTop: '1.6rem' }}>
            <a className="sx-link" href={c.scheduledUrl}>Get Interview Scheduled — {c.name}</a>
            <a className="sx-link" href={c.jobSupportUrl}>Job Support — {c.name}</a>
            <a className="sx-link" href="/proxy-interview-support/">Interview Proxy Support (Hub)</a>
          </nav>
        </div>
      </section>
    </>
  );
}

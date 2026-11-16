/**
 * Additive sections for the six country Get Interview Scheduled pages (Part 6),
 * rendered below the existing geo template content, above the footer.
 *
 * Deliberately complements the existing template (which already covers the
 * Profile Engineering philosophy and a 6-step process) by adding what it does
 * NOT already have: the "applied to hundreds" framing, a clear Profile
 * Engineering vs Profile Marketing distinction, an explicit service path with
 * the country Interview Proxy cross-link, a static job-search diagnostic, a
 * technology career-path directory, and a structured WhatsApp enquiry.
 *
 * Returns null for any non-target slug.
 */
import { SxStyles, SxLinkDirectory, EnquiryCTA, CheckIcon } from './ui';
import {
  GET_SCHEDULED_COUNTRIES,
  APPLIED_AUDIENCE,
  APPLIED_FACTORS,
  DIAGNOSTIC_QUESTIONS,
  PROFILE_MARKETING_POINTS,
  SCHEDULED_ENQUIRY_FIELDS,
} from './get-scheduled-data';

export default function GetInterviewScheduledSeoAddons({ slug }: { slug: string }) {
  const c = GET_SCHEDULED_COUNTRIES[slug];
  if (!c) return null;

  return (
    <>
      <SxStyles />

      {/* ── 6.1 Applied to hundreds of jobs but no interviews? ──────────── */}
      <section className="sx-section sx-section--white sx-section--line" aria-labelledby={`sx-applied-${c.key}`}>
        <div className="sx-inner">
          <p className="sx-eyebrow">The Real Problem</p>
          <h2 className="sx-h2" id={`sx-applied-${c.key}`}>Applied to Hundreds of IT Jobs but Not Getting Interviews in {c.name}?</h2>
          <p className="sx-lead">
            Application count alone does not tell you what is wrong. If you have sent out dozens or hundreds of applications and the
            replies are not coming, the issue is almost always positioning and relevance — not effort. Here is what we look at first.
          </p>
          <div className="sx-grid-3" style={{ marginBottom: '1.9rem' }}>
            {APPLIED_AUDIENCE.map((a) => (
              <div key={a} className="sx-check-item">
                <span className="sx-check-icon"><CheckIcon /></span>
                <span>{a}</span>
              </div>
            ))}
          </div>
          <h3 className="sx-card-title" style={{ fontSize: '1rem', marginBottom: '.9rem' }}>What actually decides whether you get shortlisted</h3>
          <div className="sx-checklist">
            {APPLIED_FACTORS.map((f) => (
              <div key={f} className="sx-check-item">
                <span className="sx-check-icon"><CheckIcon /></span>
                <span>{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6.2 + 6.3 Profile Engineering vs Profile Marketing ──────────── */}
      <section className="sx-section sx-section--alt" aria-labelledby={`sx-services-${c.key}`}>
        <div className="sx-inner">
          <p className="sx-eyebrow">Two Distinct Services</p>
          <h2 className="sx-h2" id={`sx-services-${c.key}`}>Profile Engineering &amp; Profile Marketing — and How They Differ</h2>
          <p className="sx-lead">
            These are two separate services that work together. Profile Engineering fixes how your profile communicates; Profile
            Marketing puts that engineered profile in front of the right people.
          </p>
          <div className="sx-grid-2">
            <div className="sx-card">
              <h3 className="sx-card-title">Profile Engineering</h3>
              <p className="sx-card-desc">
                Technical resume positioning, ATS-friendly formatting, role-specific keyword alignment, LinkedIn profile optimization,
                recruiter-facing positioning, project experience presentation, technical achievements, seniority alignment, and
                resume-to-job-description relevance. The detailed Profile Engineering process for {c.proper} is covered in the sections
                above on this page.
              </p>
            </div>
            <div className="sx-card">
              <h3 className="sx-card-title">Profile Marketing</h3>
              <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>
                {PROFILE_MARKETING_POINTS.map((p) => (
                  <li key={p} style={{ fontSize: '.9rem', color: 'var(--pts-text-muted)', lineHeight: 1.7, marginBottom: '.25rem' }}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6.4 Get Interview Scheduled service path + proxy cross-link ──── */}
      <section className="sx-section sx-section--white" aria-labelledby={`sx-path-${c.key}`}>
        <div className="sx-inner">
          <p className="sx-eyebrow">The Service Path</p>
          <h2 className="sx-h2" id={`sx-path-${c.key}`}>How Get Interview Scheduled Works in {c.name}</h2>
          <p className="sx-lead">
            A clear, honest path — no guaranteed outcomes, just the sequence that improves your odds of relevant interview
            opportunities in {c.proper}.
          </p>
          <div className="sx-flow" aria-label="Service path">
            <span className="sx-flow-step">Profile Engineering</span>
            <span className="sx-flow-arrow" aria-hidden>›</span>
            <span className="sx-flow-step">Profile Marketing</span>
            <span className="sx-flow-arrow" aria-hidden>›</span>
            <span className="sx-flow-step">Recruiter Engagement</span>
            <span className="sx-flow-arrow" aria-hidden>›</span>
            <span className="sx-flow-step">Interview Opportunities</span>
            <span className="sx-flow-arrow" aria-hidden>›</span>
            <span className="sx-flow-step">Technical Interview Stage</span>
          </div>
          <p className="sx-lead" style={{ marginTop: '1.6rem', marginBottom: '1rem' }}>
            Already reached the technical interview stage? Once you have an interview booked, our Interview Proxy experts can support
            you live.
          </p>
          <a className="sx-link" href={c.proxyUrl} style={{ fontSize: '.9rem' }}>
            Interview Proxy — {c.name} →
          </a>
        </div>
      </section>

      {/* ── 6.5 Job search diagnostic ───────────────────────────────────── */}
      <section className="sx-section sx-section--alt sx-section--line" aria-labelledby={`sx-diag-${c.key}`}>
        <div className="sx-inner">
          <p className="sx-eyebrow">Quick Self-Check</p>
          <h2 className="sx-h2" id={`sx-diag-${c.key}`}>Job Search Diagnostic</h2>
          <p className="sx-lead">
            Run through these questions before your next batch of applications. The answers usually reveal exactly where the pipeline
            is breaking.
          </p>
          <div className="sx-checklist">
            {DIAGNOSTIC_QUESTIONS.map((q) => (
              <div key={q} className="sx-check-item">
                <span className="sx-check-icon"><CheckIcon /></span>
                <span>{q}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '2rem' }}>
            <EnquiryCTA
              variant="get-scheduled"
              country={c.name}
              sourcePage={`/${slug}/`}
              heading={`Tell us where you are stuck in ${c.proper}`}
              intro="Share a quick snapshot on WhatsApp and we will tell you honestly what to fix first. No sensitive documents required to start the conversation."
              fields={SCHEDULED_ENQUIRY_FIELDS}
            />
          </div>
        </div>
      </section>

      {/* ── 6.6 Technology-specific career paths ────────────────────────── */}
      <section className="sx-section sx-section--white" aria-labelledby={`sx-career-${c.key}`}>
        <div className="sx-inner">
          <p className="sx-eyebrow">Career Paths</p>
          <h2 className="sx-h2" id={`sx-career-${c.key}`}>Technology-Specific Profile &amp; Marketing Resources</h2>
          <p className="sx-lead">
            Explore existing Profile Engineering and candidate marketing resources aligned to your technology track.
          </p>
          <SxLinkDirectory groups={[{ title: `Profile & marketing resources for ${c.name} candidates`, links: c.careerLinks }]} />
        </div>
      </section>
    </>
  );
}

/**
 * Additive helper — builds prefilled WhatsApp enquiry deep links for the
 * six-country SEO expansion CTAs. Reuses the SAME canonical business number
 * as lib/whatsapp.ts (919660614469). Does NOT replace WHATSAPP_ME_URL.
 *
 * No personal data is ever collected here — these links only pre-fill a
 * message template the visitor edits and sends themselves from WhatsApp.
 */

const WA_NUMBER = '919660614469';

/** URL-encode a multi-line prefilled message into a wa.me deep link. */
export function buildEnquiryLink(lines: string[]): string {
  const message = lines.filter(Boolean).join('\n');
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Interview Proxy enquiry — for candidates who already have an interview.
 * Produces a structured, editable WhatsApp template.
 */
export function interviewProxyEnquiryLink(country: string, sourcePage: string): string {
  return buildEnquiryLink([
    'Hi Proxy Tech Support, I need Interview Proxy support.',
    '',
    'Service: Interview Proxy',
    `Country: ${country}`,
    'Technology: ',
    'Role: ',
    'Interview Round: ',
    'Interview Date: ',
    'Interview Time: ',
    'Time Zone: ',
    `Source Page: ${sourcePage}`,
  ]);
}

/**
 * Get Interview Scheduled enquiry — for candidates not getting interview calls.
 */
export function getScheduledEnquiryLink(country: string, sourcePage: string): string {
  return buildEnquiryLink([
    'Hi Proxy Tech Support, I want to Get Interview Scheduled.',
    '',
    'Service: Get Interview Scheduled',
    `Country: ${country}`,
    'Target Role: ',
    'Technology: ',
    'Years of Experience: ',
    'Applications Submitted: ',
    'Recruiter Responses: ',
    `Source Page: ${sourcePage}`,
  ]);
}

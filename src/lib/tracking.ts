import { track } from "@vercel/analytics";
import { SITE } from "@/lib/site";

/**
 * Enquiry measurement. Events carry ONLY the page path and the button's
 * position — never names, phone numbers, emails or message text.
 *
 * Note: Vercel Web Analytics records custom events on Pro/Enterprise plans.
 * On other plans `track()` is a harmless no-op, and the source tag added to
 * WhatsApp messages below still tells the owner where each enquiry came from.
 */
export type EnquiryEvent =
  | "WhatsApp Click"
  | "Waiting List Submit"
  | "Contact Form Submit"
  | "Newsletter Submit";

export function trackEnquiry(
  event: EnquiryEvent,
  props: Record<string, string> = {},
): void {
  try {
    track(event, { path: window.location.pathname, ...props });
  } catch {
    // Analytics must never block an enquiry.
  }
}

const TAG_PATTERN = /\n\n\(Sent from [^)]*\)$/;

/**
 * Append the page the visitor is on to a pre-filled WhatsApp message, so every
 * enquiry arrives with its source page. Visible to (and editable by) the
 * visitor; replaces any earlier tag, since links persist across client-side
 * navigation.
 */
export function withSourceTag(waUrl: string): string {
  try {
    const url = new URL(waUrl);
    if (!url.hostname.endsWith("wa.me")) return waUrl;
    const host = new URL(SITE.url).hostname;
    const path = window.location.pathname;
    const tag = `(Sent from ${host}${path === "/" ? "" : path})`;
    const text = (url.searchParams.get("text") ?? "").replace(TAG_PATTERN, "").trimEnd();
    const next = text ? `${text}\n\n${tag}` : tag;
    return `${url.origin}${url.pathname}?text=${encodeURIComponent(next)}`;
  } catch {
    return waUrl;
  }
}

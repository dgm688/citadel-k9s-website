"use client";

import { useEffect } from "react";
import { trackEnquiry, withSourceTag } from "@/lib/tracking";

/**
 * One delegated listener for every WhatsApp link on the site (13+ entry
 * points), so new buttons are measured without extra wiring. Runs in the
 * capture phase, before the browser follows the link, to add the source tag.
 * Mark a button's position with `data-cta="…"` on it or an ancestor.
 */
export function EnquiryTracking() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const link = target?.closest?.<HTMLAnchorElement>('a[href*="wa.me/"]');
      if (!link) return;

      link.href = withSourceTag(link.href);

      const placement =
        link.closest<HTMLElement>("[data-cta]")?.dataset.cta ??
        (link.closest("header") ? "header" : link.closest("footer") ? "footer" : "inline");
      trackEnquiry("WhatsApp Click", { placement });
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}

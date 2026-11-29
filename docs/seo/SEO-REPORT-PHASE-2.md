# SEO Phase 2 report — price policy, controlled growth, measurement

Built 29 Nov 2026 on top of the 29 Nov implementation (commit `adaecd9`).
**Not deployed** — awaiting owner approval. Change log: `docs/seo/CHANGELOG.md`.
Baseline: 231 clicks · 13,249 impressions · 1.74% CTR · position 7.89
(27 Aug – 26 Nov 2026).

## 1. Pricing compliance

**Removed** — every public puppy price:

| Where | Before | After |
|---|---|---|
| Price article title | "…(2026): KSh 40K–150K" | "German Shepherd Puppy Price in Kenya (2026 Guide)" (the pre-29 Nov control title) |
| Price article description, lead, table, 4 Q&As | KSh 2,500 → 150,000 ranges; "from around KSh 80,000" | Relative tiers (Lowest → Highest); explanations of what drives value kept |
| Cheap-puppies post | KSh 2,500–15,000; 40,000–150,000; "KSh 3,000 bargain" | "rock-bottom prices"; "costs considerably more" |
| Alsatian post | KSh 40,000–150,000 | Contact-for-pricing sentence |
| Solid-black post | promised "what it should cost" / "full breakdown" | "what drives its price" |
| /faq (About the Breed) | KSh 40,000–150,000 / below 15,000 | Value drivers + contact line |
| Kenya hub FAQ | KSh 40,000–150,000 / below 15,000 | Value drivers + contact line |
| Nairobi description + 2 FAQs | "Pups from KSh 80,000"; "from around KSh 80,000"; 40,000–150,000 | "Waiting list open — enquire on WhatsApp"; contact line |
| AvailabilityPanel (hub + Nairobi) | "Puppies start from around KSh 80,000" | Contact line + what's included |
| Puppy detail template | Displayed `puppy.price`; Product/Offer JSON-LD with numeric KES price | Always "On enquiry"; no Product/Offer schema |

"Contact Citadel K9s for individual puppy pricing and availability." now
appears on the price article (×3), Nairobi page, Kenya hub and /faq.

**Kept deliberately:** two vet-treatment costs in the price article (parvo
treatment KSh 15,000–40,000; a vaccination/deworming course KSh 8,000–15,000).
They are third-party care costs, not puppy prices, and they carry the article's
"cheap puppies cost more" argument. Remove them if the policy should cover all
figures. `priceRange: "$$"` in the LocalBusiness schema is not a number and is
unchanged.

**Verified:** a sweep of all 56 built HTML pages finds no puppy price in
visible text, metadata or JSON-LD, and no `price`/`priceCurrency` anywhere.

**Price article URL** is unchanged, not redirected, still in the sitemap.

## 2. Search intent addressed

| Query group (GSC) | Finding | Action |
|---|---|---|
| Colours — 524 impr, pos 12.3, 0.19% CTR | Generic "german shepherd colors / colours name / rare colours" intent; existing pillar already links sable, white, black. Page 2 = ranking problem | Content only: a 9-row colour-names table (look, rarity, show-ring status per the FCI standard). No new page |
| Sable — 429 impr, pos 7.3, 0.7% CTR | Page-1 position, almost no clicks; "in Kenya" title on a generic query | Title-only test |
| Boerboel — 374 impr, pos 6.6, 0 clicks | "boerboel vs german shepherd" is the more common order. "Who would win" is fight intent — not served | Title-only test |
| Ears — 286 impr, pos 10.8, 0 clicks | Already answer-first ("4–6 months"); page 2 | No change now |
| Hip dysplasia — 223 impr, pos 33–42 | Global medical intent dominated by vets/kennel clubs | No change; low odds |

No cannibalisation found between these posts; no new pages justified.

**Landing pages.** The Kenya hub and Nairobi page both carried "what's
included" and "how to reserve" sections. The Nairobi page keeps them (its focus:
location, appointments, documentation, process, availability; its content is
also inside a test). The Kenya hub now covers national intent: five checks for
choosing any breeder in Kenya, family companion vs show-line enthusiast, and
buying from outside Nairobi — linking to the Nairobi page for process and
documents.

**Premium positioning.** "Family companion or show-line enthusiast?" on the
hub: families → temperament, socialisation, matching; enthusiasts →
registration papers, hip scores, lines discussed openly, "never claim titles or
results we cannot evidence". No bloodline, title or result claims added.

**Our Dogs.** A "More profiles in preparation" panel now shows the four
publishing standards next to Queen's profile, and dogs gain an optional `line`
field (Show line / Working line / Mixed lines) that renders only when set from
documented pedigree. No profiles added.

## 3. Conversion tracking

- **There is no Supabase lead capture.** It was removed on 30 Aug 2026 after
  the Supabase project was paused; all forms open WhatsApp. Nothing there to
  break.
- **Source tag:** every WhatsApp message started on the site ends with
  "(Sent from citadelk9s.com/<page>)" — visible and editable by the visitor,
  works on any hosting plan, and gives the source page in the chat. Updates
  correctly after in-site navigation; never duplicates.
- **Events** via the existing `@vercel/analytics`: `WhatsApp Click` (path +
  placement: header, footer, floating-button, availability-panel,
  cta-section, inline), `Waiting List Submit`, `Contact Form Submit`,
  `Newsletter Submit`. No names, phones, emails or message text are sent.
  Custom events are recorded on Vercel Pro and above; the plan could not be
  confirmed from here — check **Vercel → Analytics → Events** after deploy.
- **Qualified enquiries** can't be measured automatically:
  `docs/seo/enquiry-log-template.csv` (no personal data) records source page,
  enquiry type, buyer type, county and whether it was qualified.

## 4. Technical

- **Schema fix (pre-existing):** /faq marked up 20 questions, but its accordion
  unmounted closed answers, so 15 answers were not in the HTML. Answers now stay
  in the DOM, collapsed and `inert`; every FAQPage answer site-wide is now in the
  rendered HTML (checked on all built pages).
- Preserved: URLs, canonicals, robots, sitemap (55 URLs), schema architecture,
  Vercel config, availability-aware CTAs, AvailabilityPanel, buyer guides,
  curated related posts, dateModified/lastmod.
- `tsc --noEmit` clean; `next build` 61 pages, no errors (isolated copy — another
  session's dev server runs in the project folder).
- Browser checks on the production build: WhatsApp tagging + events on four
  button types and after client-side navigation; waiting-list submit (one
  WhatsApp open, event with path only); FAQ open/close; Kenya hub and Our Dogs
  at 375px with no horizontal overflow and one H1.

## 5. Files modified

New: `src/lib/tracking.ts`, `src/components/analytics/EnquiryTracking.tsx`,
`docs/seo/OFF-PAGE-STRATEGY.md`, `docs/seo/enquiry-log-template.csv`, this report.

Changed: `src/lib/data/blog.ts`, `src/lib/data/faq.ts`, `src/lib/data/puppies.ts`,
`src/lib/types.ts`, `src/lib/seo.ts`, `src/app/layout.tsx`,
`src/app/german-shepherd-puppies-kenya/page.tsx`,
`src/app/german-shepherd-puppies-nairobi/page.tsx`,
`src/app/available-puppies/[slug]/page.tsx`, `src/app/our-dogs/page.tsx`,
`src/app/our-dogs/[slug]/page.tsx`, `src/components/cards/DogCard.tsx`,
`src/components/faq/Accordion.tsx`, `src/components/forms/ContactForm.tsx`,
`src/components/forms/WaitingListForm.tsx`, `src/components/ui/Newsletter.tsx`,
`src/components/layout/WhatsAppFab.tsx`,
`src/components/sections/AvailabilityPanel.tsx`,
`src/components/sections/CTASection.tsx`, `docs/seo/CHANGELOG.md`.

Not touched: homepage and breeder-page titles/descriptions (29 Nov tests run on
to 27 Dec).

## 6. Risks

1. **The price article is likely to lose some traffic.** It drives ~41% of site
   clicks, mostly from "how much is a German Shepherd puppy in Kenya"-type
   queries whose answer is a number. Without figures, Google's AI Overviews and
   featured snippets may cite competitors that publish ranges. The article keeps
   its structure, URL and value explanations to limit the loss, and the policy
   is the owner's call. Watch it first at D + 28. A middle path, if the drop is
   large: describe classifieds market prices (not ours) — that is a decision for
   the owner, not something to do quietly.
2. The Nairobi title test's window restarts at deploy because its description
   had to change.
3. Pre-existing claim to review (unchanged): the solid-black post says
   Citadel K9s is "one of the few breeders in Kenya producing solid black German
   Shepherds" — a comparative claim we can't evidence. Suggest softening.
4. The Our Dogs metadata mentions "sires" and "black and red lines" while one
   black-and-tan dam is published — worth aligning when more profiles go live.

## 7. Next steps

1. Owner approves → merge and deploy; fill in "D" in `CHANGELOG.md`; request
   indexing for the price article, Nairobi page, Kenya hub, colours, sable and
   Boerboel posts.
2. 27 Dec: read the homepage and breeder title tests. D + 28: read everything
   else in the Phase 2 table.
3. Ears post next (page 2, answer-first already) — consider a title test once
   the current windows close.
4. Off-page: `docs/seo/OFF-PAGE-STRATEGY.md` — reviews first.

# SEO change log — Citadel K9s

One row per change that could move a search metric, so its impact can be read
in Search Console (Performance → filter by **Page**, compare the 28 days before
vs the 28 days after the deploy date). Don't change the same page's title or
description again until its window has closed (~4 weeks), or the two effects
can't be separated.

## Baseline — 27 Aug – 26 Nov 2026 (92 days, GSC web search)

| Metric | Value |
|---|---|
| Clicks | 231 |
| Impressions | 13,249 |
| CTR | 1.74% |
| Avg position | 7.89 |
| Kenya share of clicks | 88.3% |
| Mobile share of clicks | 75.8% |

| Page | Clicks | Impr | CTR | Pos |
|---|---|---|---|---|
| /blog/german-shepherd-price-kenya | 95 | 6,207 | 1.53% | 5.38 |
| / | 37 | 1,107 | 3.34% | 5.22 |
| /german-shepherd-puppies-nairobi | 23 | 1,087 | 2.12% | 9.06 |
| /german-shepherd-puppies-kenya | 3 | 488 | 0.61% | 10.88 |
| /german-shepherd-breeder-kenya | 8 | 270 | 2.96% | 10.89 |

Source export: `https___citadelk9s.com_-Performance-on-Search-2026-11-29.xlsx`.

## Standing owner decisions (29 Nov 2026)

1. **No public puppy prices anywhere** — copy, metadata, FAQs or structured
   data. Use: "Contact Citadel K9s for individual puppy pricing and
   availability." Explaining what determines a puppy's value is fine.
2. No new breeding-dog profiles until real photographs and documentation exist.
3. Position for both premium show-line enthusiasts and family-companion buyers.
   Brand: Structure · Health · Temperament.

## Changes

| Date | Page | Change | Metric to watch | Review after |
|---|---|---|---|---|
| 2026-10-22 | /blog/german-shepherd-price-kenya | Title → "German Shepherd Puppy Price in Kenya (2026 Guide)" | CTR | (superseded) |
| 2026-11-29 | /blog/german-shepherd-price-kenya | **Title test:** "German Shepherd Puppy Price in Kenya (2026): KSh 40K–150K" · description cut to 159 chars, leads with the range · `dateModified` 2026-11-29 · contradictory "KSh 15,000–150,000" answer made consistent · new Q&A "What's included when you buy a Citadel K9s puppy?" · links to Nairobi + breeder pages · curated related posts | CTR (base 1.53%), clicks, pos | 2026-12-27 |
| 2026-11-29 | /german-shepherd-puppies-nairobi | **Title test:** "German Shepherd Puppies for Sale in Nairobi" (+ H1) · description with KSh 80,000 start price + waiting list · availability panel · "What comes home with your puppy" · "From enquiry to collection" · 2 new FAQs | Pos (base 9.06), CTR (base 2.12%) | 2026-12-27 |
| 2026-11-29 | /german-shepherd-breeder-kenya | **Title test:** "German Shepherd Breeder & Kennel in Kenya" · description · "Our breeding dogs" section (Queen, from dogs.ts) · links to Nairobi page + price guide | Pos (base 10.89), "kennel" queries | 2026-12-27 |
| 2026-11-29 | /german-shepherd-puppies-kenya | Availability panel; waiting-list CTAs; link to Nairobi page. **Title unchanged.** | Pos (base 10.88) | 2026-12-27 |
| 2026-11-29 | / (homepage) | Hero CTA "View Available Puppy" → "Join the Waiting List" while no puppies are listed; pillar tile likewise; new "Guides for buyers" link section. **Title unchanged.** | WhatsApp/waiting-list enquiries | 2026-12-27 |
| 2026-11-29 | All blog posts | End CTA is availability-aware; "Continue reading" uses curated → same-category → newest | Pages per session (Vercel Analytics) | — |

### Phase 2 — deployed 2026-11-29 (owner approved)

Deployed 2026-11-29; every review below is on or after **2026-12-27**.

| Date | Page | Change | Metric to watch | Review after |
|---|---|---|---|---|
| 2026-11-29 | /blog/german-shepherd-price-kenya | **Forced by price policy — supersedes the 29 Nov title test.** Title back to the control "German Shepherd Puppy Price in Kenya (2026 Guide)" · description no longer states a range · H1 "…What You're Really Paying For" · price table → relative tiers (Lowest → Highest) · every puppy figure removed · "Kenyan shillings" answer → "Why doesn't Citadel K9s publish puppy prices?" · vet-treatment costs kept (not puppy prices) | Clicks, impressions and position for "price" / "how much" queries (base 95 / 6,207 / 5.38). **Expect a drop risk:** the page no longer gives the number those queries ask for | 2026-12-27 |
| 2026-11-29 | /german-shepherd-puppies-nairobi | Description: "Pups from KSh 80,000; waiting list open." → "Waiting list open — enquire on WhatsApp." · 2 FAQ answers without prices. **Title unchanged** — but the description changed mid-test, so the 29 Nov title-test window restarts at D | CTR (base 2.12%), pos (base 9.06) | 2026-12-27 (window restarted at deploy) |
| 2026-11-29 | /german-shepherd-puppies-kenya | Content restructure for national intent: replaced "What you take home" + "How to reserve" (duplicated on the Nairobi page) with "Five checks for any breeder", "Family companion or show-line enthusiast?", "Buying from outside Nairobi" · FAQ price answer without figures. **Title + description unchanged** | Pos (base 10.88), impressions | 2026-12-27 |
| 2026-11-29 | /blog/german-shepherd-colours-kenya | **Content only:** "German Shepherd colour names at a glance" table (9 colours, show-ring status) · `updated` 2026-11-29. Title unchanged | Pos (base 12.26), "colours name" / "rare colours" queries | 2026-12-27 |
| 2026-11-29 | /blog/sable-german-shepherd-kenya | **Title only:** "Sable German Shepherd in Kenya (Colour Guide)" → "Sable German Shepherd: Colour, Genetics & Types" | CTR (base 0.70%; "sable german shepherd" 1 click / 128 impr at pos 5.2) | 2026-12-27 |
| 2026-11-29 | /blog/german-shepherd-vs-boerboel-kenya | **Title only:** "German Shepherd vs Boerboel (Kenya Guide)" → "Boerboel vs German Shepherd: Which Is Right for You?" | CTR (base 0 clicks / 374 impr, pos 6.6) | 2026-12-27 |
| 2026-11-29 | /faq | Accordion keeps collapsed answers in the DOM — 15 of 20 FAQPage answers were previously absent from the HTML (schema-compliance fix). No copy change | FAQ page impressions | 2026-12-27 |
| 2026-11-29 | Cheap-puppies, Alsatian, solid-black posts; /faq; AvailabilityPanel; puppy detail template | Puppy price figures and promises of a "price breakdown" removed; puppy detail pages never show a price or emit Product/Offer schema | — (policy compliance) | — |
| 2026-11-29 | /our-dogs | "More profiles in preparation" panel + documented-only `line` field (Show line / Working line). No new profiles | — | — |
| 2026-11-29 | Solid-black, feeding-guide, dog-breeders posts; /our-dogs description | Unevidenced claims removed: "one of the few breeders in Kenya producing solid black" → "breeds solid black…"; "see who is currently available" (×3) → "check current availability and the waiting list"; Our Dogs description no longer mentions sires or "black and red lines" | — (accuracy) | — |
| 2026-11-29 | Site-wide | Enquiry tracking: `WhatsApp Click`, `Waiting List Submit`, `Contact Form Submit`, `Newsletter Submit` events (path + placement only) · WhatsApp messages end with "(Sent from citadelk9s.com/<page>)" | Enquiries by source page | Monthly |

### Blog content pack — deployed 2026-11-30 (owner approved)

Branch `blog-children-article`. Full audit: `docs/seo/BLOG-CONTENT-PLAN-2026-11-30.md`
(7 of 8 proposed articles already exist and were not duplicated).

| Date | Page | Change | Metric to watch | Review after |
|---|---|---|---|---|
| 2026-11-30 | /blog/german-shepherds-with-children-kenya | **New article** (pack Article 5). FAQPage from visible Q&As | Impressions/queries for "german shepherd with children / good with kids / family dog" | 2026-12-28 |
| 2026-11-30 | /blog/are-german-shepherds-aggressive-kenya, /blog/german-shepherd-temperament-kenya | Children answer links to the new post; "among the most trustworthy family companions there are" and "naturally watchful over them" removed, "is" → "can be" an excellent family dog. Titles unchanged | — (accuracy, internal links) | — |

### Long-coat post expansion — built 2026-11-30, NOT deployed (awaiting approval)

| Date | Page | Change | Metric to watch | Review after |
|---|---|---|---|---|
| D | /blog/long-coat-vs-stock-coat-german-shepherds | **Content only** (pack week 2): 256 → ~1,000 words. Stock-coat / long-coat definitions (FCI varieties since 2010), "bush coat" / "long stock coat" explained, recessive inheritance, comparison table, Kenya care, purebred + temperament answers, links to coat-care, temperament, EAKC, sable, white, Our Dogs and waiting list · removed "slightly easier in heat" (coat length doesn't decide heat tolerance) · `updated` 2026-11-30 · 8 FAQ pairs. **Title and description unchanged** | Pos (base 7.86), CTR (base 0.40%, 1 / 249), "stock coat" / "bush coat" / "long coat" queries | D + 28 |

## Enquiry tracking

From Phase 2, every WhatsApp enquiry from the site ends with
"(Sent from citadelk9s.com/<page>)", so the source page is in the chat itself.
Record each enquiry in `docs/seo/enquiry-log-template.csv` (no names or phone
numbers). Vercel Analytics → Events shows click/submit counts **if** the plan
includes custom events (Pro or above); on Hobby the tag + log is the record.

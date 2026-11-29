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

## Enquiry tracking

Enquiries go to WhatsApp, which Search Console can't see. Until event tracking
exists, log each new WhatsApp enquiry with the page it came from (the pre-filled
message tells you: Nairobi page messages say "I'm in Nairobi").

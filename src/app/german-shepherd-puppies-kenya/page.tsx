import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Check, ArrowRight } from "@/components/ui/Icons";
import { AvailabilityPanel } from "@/components/sections/AvailabilityPanel";
import { HAS_AVAILABLE_PUPPIES } from "@/lib/data/puppies";

export const metadata: Metadata = pageMeta({
  title: "German Shepherd Puppies in Kenya",
  description:
    "German Shepherd puppies in Kenya from Citadel K9s — an EAKC-registered breeder near Nairobi. Health-tested parents, in-home raised pups, full records. Enquire or join the waiting list.",
  path: "/german-shepherd-puppies-kenya",
});

/** Checks any buyer can verify with any breeder — each answered with what we do. */
const breederChecks = [
  {
    check: "Can you meet the mother?",
    answer: "Visit by appointment in Ruaka, or see the dogs on a live video call before any payment.",
  },
  {
    check: "Are the dogs registered?",
    answer: "Our dogs are EAKC registered — we breed as EAKC Associate Member #2217 — and every puppy leaves with its registration paperwork.",
  },
  {
    check: "Are the parents health-tested?",
    answer: "Our breeding dogs are hip scored under the EAKC / KESCAVA scheme and microchipped.",
  },
  {
    check: "Will you get written records?",
    answer: "A vet health check, dated vaccination and deworming records and microchip details, handed over at collection.",
  },
  {
    check: "Will the breeder still answer in month six?",
    answer: "A direct WhatsApp line to the breeder for advice on feeding, training and health for the life of the dog.",
  },
];

/** Two kinds of buyer, one breeding standard — what each should ask for. */
const buyerTypes = [
  {
    eyebrow: "For families",
    title: "A steady companion and guardian",
    body: "You want a confident, affectionate dog that is safe with children and settles into your routine. Ask us about temperament, early socialisation and how each puppy has been raised in our household — that is where we focus the match for a family home.",
    links: [
      { label: "Choosing the right puppy", href: "/blog/choosing-a-german-shepherd-puppy-in-kenya" },
      { label: "Male or female?", href: "/blog/male-or-female-german-shepherd-kenya" },
    ],
  },
  {
    eyebrow: "For show-line enthusiasts",
    title: "Structure, pedigree and the breed standard",
    body: "You care about conformation, lineage and the breed standard. Ask to see the registration papers and hip scores behind a litter and talk through the lines openly — we show you what is documented and never claim titles or results we cannot evidence.",
    links: [
      { label: "Working line vs show line", href: "/blog/working-line-vs-show-line-german-shepherds" },
      { label: "EAKC registration explained", href: "/blog/eakc-registration-german-shepherd-kenya" },
    ],
  },
];

const faqs = [
  {
    question: "How much is a German Shepherd puppy in Kenya?",
    answer:
      "It depends on what has gone into the puppy — pedigree and EAKC registration, health-tested parents, vaccinations, deworming, a vet check and how the litter was raised. Unpapered classifieds puppies are cheaper because that work usually hasn't been done. Contact Citadel K9s for individual puppy pricing and availability.",
  },
  {
    question: "Do you have German Shepherd puppies available now?",
    answer:
      "We breed a small number of carefully planned litters, so availability changes through the year. When we have no puppies ready, we keep a short waiting list — message us and we'll tell you honestly what's available and when the next litter is expected.",
  },
  {
    question: "Are your German Shepherds registered and health-tested?",
    answer:
      "Yes. We breed as an East African Kennel Club (EAKC) Associate Member (#2217); our dogs are EAKC registered, hip scored under the EAKC / KESCAVA scheme, and microchipped. Every puppy leaves with its registration and health records.",
  },
  {
    question: "Can I visit before I buy?",
    answer:
      "Absolutely — serious buyers are welcome by appointment to meet the puppies and their mother in Ruaka, Kiambu, near Nairobi. We also offer live video calls before any payment. Seeing the dogs in person is the surest way to know a breeder is genuine.",
  },
  {
    question: "Do you deliver puppies across Kenya?",
    answer:
      "We can arrange safe ground transport within Kenya, planned around the puppy's wellbeing, with the full document pack travelling with the puppy. Talk to us about your location and we'll give you honest options and costs.",
  },
];

export default function GermanShepherdPuppiesKenyaPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            {
              name: "German Shepherd Puppies in Kenya",
              path: "/german-shepherd-puppies-kenya",
            },
          ]),
          faqJsonLd(faqs),
        ]}
      />

      <PageHero
        eyebrow="German Shepherd Puppies · Kenya"
        title="German Shepherd Puppies in Kenya"
        description="Citadel K9s breeds premium German Shepherds near Nairobi — health-tested parents, EAKC registration, and puppies raised in-home for sound structure, health and temperament. Here's everything you need to buy well."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "German Shepherd Puppies in Kenya" },
        ]}
      />

      <AvailabilityPanel whatsappMessage="Hello Citadel K9s, I'd like to ask about your German Shepherd puppies and the next litter." />

      {/* Intro */}
      <section className="container-site max-w-3xl py-20 lg:py-28">
        <div className="space-y-5 text-base leading-relaxed text-bone-muted">
          <p>
            Buying a German Shepherd puppy in Kenya should be one of the happiest
            decisions you make — and it is, when you buy from the right place.
            The gap between a well-bred, health-tested puppy and an anonymous
            classifieds advert is enormous, and it shows up years later in a
            dog&apos;s hips, its nerves and its temperament. Citadel K9s exists to
            close that gap: a small, serious kennel breeding German Shepherds to a
            standard we&apos;re happy to be judged on in person.
          </p>
          <p>
            We&apos;re based in Ruaka, Kiambu County, on the edge of Nairobi, and
            families come to us from across Kenya. Whether you want a devoted
            family companion or a capable{" "}
            <Link
              href="/blog/security-dogs-for-sale-kenya"
              className="text-gold underline decoration-gold/30 underline-offset-2 hover:decoration-gold"
            >
              guard dog
            </Link>
            , everything starts with the same foundation — sound parents and a
            properly raised puppy.
          </p>
        </div>
      </section>

      {/* Choosing a breeder — national buying intent */}
      <section className="border-y border-white/5 bg-ink-800/30 py-20 lg:py-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="Before you choose"
            title="Five checks for any German Shepherd breeder in Kenya."
            description="Ask every breeder these questions — including us. Here is how we answer them."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {breederChecks.map((item, i) => (
              <Reveal
                key={item.check}
                delay={i * 0.05}
                className="flex items-start gap-3 rounded-2xl border border-white/5 bg-ink-900 p-5"
              >
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold/30 text-gold">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="flex flex-col gap-1">
                  <span className="text-bone">{item.check}</span>
                  <span className="text-sm leading-relaxed text-bone-muted">{item.answer}</span>
                </span>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-base leading-relaxed text-bone-muted">
            For the full picture, read our guides to{" "}
            <Link
              href="/blog/how-to-choose-an-ethical-german-shepherd-breeder-kenya"
              className="text-gold underline decoration-gold/30 underline-offset-2 hover:decoration-gold"
            >
              choosing an ethical breeder in Kenya
            </Link>{" "}
            and{" "}
            <Link
              href="/blog/avoid-puppy-scams-kenya"
              className="text-gold underline decoration-gold/30 underline-offset-2 hover:decoration-gold"
            >
              avoiding puppy scams
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Puppy selection — family companions and show-line enthusiasts */}
      <section className="container-site py-20 lg:py-28">
        <SectionHeading
          eyebrow="Choosing your puppy"
          title="Family companion or show-line enthusiast?"
          description="We breed to one standard — Structure · Health · Temperament — and match each puppy to the home it is going to."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {buyerTypes.map((t, i) => (
            <Reveal
              key={t.eyebrow}
              delay={i * 0.08}
              className="flex flex-col gap-4 rounded-2xl border border-white/5 bg-ink-900 p-8"
            >
              <span className="eyebrow">{t.eyebrow}</span>
              <h3 className="text-2xl font-light">{t.title}</h3>
              <p className="text-sm leading-relaxed text-bone-muted">{t.body}</p>
              <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-2">
                {t.links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="inline-flex items-center gap-2 text-sm text-gold hover:text-bone"
                  >
                    {l.label}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Nationwide */}
      <section className="border-y border-white/5 bg-ink-800/30 py-20 lg:py-28">
        <div className="container-site max-w-3xl">
          <SectionHeading
            eyebrow="Anywhere in Kenya"
            title="Buying from outside Nairobi"
          />
          <div className="mt-8 space-y-4 text-base leading-relaxed text-bone-muted">
            <p>
              Families come to us from across Kenya. You can see the puppies
              and their mother on a live video call before any payment, and
              visit our kennel in Ruaka by appointment when you&apos;re ready.
              For a reserved puppy that is old enough to travel, we can arrange
              safe ground transport within Kenya, with the full document pack
              travelling with the puppy.
            </p>
            <p>
              Visiting in person? Our page on{" "}
              <Link
                href="/german-shepherd-puppies-nairobi"
                className="text-gold underline decoration-gold/30 underline-offset-2 hover:decoration-gold"
              >
                German Shepherd puppies near Nairobi
              </Link>{" "}
              covers appointments, the enquiry process and the documents that
              come home with every puppy. Buying from Tanzania or elsewhere in
              the region? See{" "}
              <Link
                href="/blog/german-shepherd-puppies-east-africa"
                className="text-gold underline decoration-gold/30 underline-offset-2 hover:decoration-gold"
              >
                buying from East Africa
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Explore / internal links */}
      <section className="border-y border-white/5 bg-ink-800/30 py-20 lg:py-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="Buy with confidence"
            title="Read before you buy"
            description="Everything a first-time Kenyan buyer should know."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              HAS_AVAILABLE_PUPPIES
                ? { label: "See available puppies", href: "/available-puppies" }
                : { label: "Join the puppy waiting list", href: "/available-puppies#waiting-list" },
              { label: "Meet our dogs", href: "/our-dogs" },
              {
                label: "German Shepherd price guide for Kenya",
                href: "/blog/german-shepherd-price-kenya",
              },
              {
                label: "How to choose a healthy puppy",
                href: "/blog/choosing-a-german-shepherd-puppy-in-kenya",
              },
              {
                label: "How to avoid puppy scams",
                href: "/blog/avoid-puppy-scams-kenya",
              },
              {
                label: "About Citadel K9s, the breeder",
                href: "/german-shepherd-breeder-kenya",
              },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-ink-900 p-5 text-bone transition-colors hover:border-gold/40"
              >
                <span className="text-sm">{l.label}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-gold transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-site max-w-3xl py-20 lg:py-28">
        <SectionHeading
          eyebrow="Questions"
          title="German Shepherd puppies in Kenya — FAQs"
        />
        <dl className="mt-12 divide-y divide-white/5">
          {faqs.map((f) => (
            <div key={f.question} className="py-6">
              <dt className="text-lg font-light text-bone">{f.question}</dt>
              <dd className="mt-3 text-sm leading-relaxed text-bone-muted">
                {f.answer}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-10">
          <ButtonLink
            href={HAS_AVAILABLE_PUPPIES ? "/available-puppies" : "/available-puppies#waiting-list"}
            variant="primary"
          >
            {HAS_AVAILABLE_PUPPIES ? "View available puppies" : "Join the waiting list"}
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </section>

      <CTASection title="Ready to find your German Shepherd?" />
    </>
  );
}

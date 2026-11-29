import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight, MapPin } from "@/components/ui/Icons";
import { AvailabilityPanel } from "@/components/sections/AvailabilityPanel";
import { CONTACT } from "@/lib/site";
import { HAS_AVAILABLE_PUPPIES } from "@/lib/data/puppies";

export const metadata: Metadata = pageMeta({
  title: "German Shepherd Puppies for Sale in Nairobi",
  description: HAS_AVAILABLE_PUPPIES
    ? "German Shepherd puppies for sale near Nairobi from an EAKC-registered breeder in Ruaka. Meet the parents first. Puppies available now — enquire on WhatsApp."
    : "German Shepherd puppies for sale near Nairobi from an EAKC-registered breeder in Ruaka. Meet the parents first. Waiting list open — enquire on WhatsApp.",
  path: "/german-shepherd-puppies-nairobi",
});

const faqs = [
  {
    question: "Do you have German Shepherd puppies for sale in Nairobi right now?",
    answer: HAS_AVAILABLE_PUPPIES
      ? "Yes — our currently available puppies are listed on the available puppies page with their details. Message us on WhatsApp to arrange a video call or a visit by appointment in Ruaka."
      : "Not at this moment. Our litters are small, planned and reserved quickly, so puppies go to families on our waiting list first. Join the waiting list or message us on WhatsApp and we'll contact you personally about the next litter.",
  },
  {
    question: "How much is a German Shepherd puppy from Citadel K9s?",
    answer:
      "Contact Citadel K9s for individual puppy pricing and availability. Every puppy's price includes a licensed vet's health check, vaccination and deworming records, microchip details and EAKC registration paperwork, plus breeder support for the life of the dog — with no add-ons at collection.",
  },
  {
    question: "Where is Citadel K9s located?",
    answer:
      "We're in Ruaka, Kiambu County, just off the northern edge of Nairobi — close to the city yet out where the dogs have room. Serious buyers are welcome to visit by appointment.",
  },
  {
    question: "Can I visit to see the puppies near Nairobi?",
    answer:
      "Yes. Visits are by appointment so we can protect young litters from infection and stress. You'll meet the puppies and their mother and can take your time. We also offer a live video call before any payment.",
  },
  {
    question: "Do you deliver German Shepherd puppies in Nairobi?",
    answer:
      "For a reserved puppy that's old enough to travel, we can arrange safe ground transport within Kenya, planned around the puppy's wellbeing, with the full document pack travelling with the puppy. Talk to us about your location for honest options and costs.",
  },
  {
    question: "How much do German Shepherd puppies cost in Nairobi?",
    answer:
      "Price depends on pedigree, health testing, coat and how the puppy was raised — documented puppies from health-tested parents cost more than unpapered classifieds puppies because that work has already been done. Our German Shepherd price guide for Kenya explains what drives the price. Contact Citadel K9s for individual puppy pricing and availability.",
  },
];

export default function GermanShepherdPuppiesNairobiPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            {
              name: "German Shepherd Puppies in Nairobi",
              path: "/german-shepherd-puppies-nairobi",
            },
          ]),
          faqJsonLd(faqs),
        ]}
      />

      <PageHero
        eyebrow="German Shepherd Puppies · Nairobi"
        title="German Shepherd Puppies for Sale in Nairobi"
        description="Citadel K9s is based in Ruaka, Kiambu — on the northern edge of Nairobi. Buying near the city means you can meet the parents, skip risky long-distance transport, and know your breeder is real."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "German Shepherd Puppies in Nairobi" },
        ]}
      />

      <AvailabilityPanel whatsappMessage="Hello Citadel K9s, I'm in Nairobi and I'd like to ask about your German Shepherd puppies and the next litter." />

      {/* Intro */}
      <section className="container-site max-w-3xl py-20 lg:py-28">
        <div className="space-y-5 text-base leading-relaxed text-bone-muted">
          <p>
            If you&apos;re searching for a German Shepherd puppy in Nairobi,
            buying from a breeder near the city is one of the smartest decisions
            you can make. You can visit in person, meet your puppy&apos;s parents,
            see the environment it was raised in, and avoid the stress and risk of
            transporting a young pup long distances. It&apos;s also your best
            protection against scams — which almost always fall apart the moment
            you ask to visit.
          </p>
          <p>
            Citadel K9s is in Ruaka, Kiambu County, right on Nairobi&apos;s
            northern edge. We&apos;re a registered, health-testing kennel, and
            families come to us from across Kenya — and buyers travel from as far
            as Tanzania — to collect a properly bred German Shepherd.
          </p>
        </div>
      </section>

      {/* Location */}
      <section className="border-y border-white/5 bg-ink-800/30 py-20 lg:py-28">
        <div className="container-site max-w-3xl">
          <SectionHeading
            eyebrow="Where we are"
            title="Ruaka — on Nairobi's doorstep"
          />
          <div className="mt-8 space-y-4 text-base leading-relaxed text-bone-muted">
            <p>
              Ruaka sits just off the northern edge of Nairobi, within easy reach
              of the city&apos;s northern and north-western areas and the Kiambu
              Road and Thika Road corridors. It&apos;s close enough for a
              straightforward visit, yet gives our dogs the space they need to be
              raised well.
            </p>
            <p>
              We welcome serious buyers by appointment — an appointment simply
              lets us protect young litters from infection and stress, and gives
              you our full attention when you come.
            </p>
          </div>
          <a
            href={CONTACT.maps}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 rounded-full border border-gold/30 px-5 py-3 text-sm text-bone transition-colors hover:border-gold hover:text-gold"
          >
            <MapPin className="h-4 w-4 text-gold" />
            View our location on the map
          </a>
        </div>
      </section>

      {/* Why local */}
      <section className="container-site py-20 lg:py-28">
        <SectionHeading
          eyebrow="Why buy near Nairobi"
          title="Three reasons local matters"
        />
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {[
            {
              title: "Meet the parents",
              body: "Judge the temperament and health your puppy will inherit with your own eyes — something no photo or advert can replace.",
            },
            {
              title: "No risky transport",
              body: "A short local collection is far kinder to a young puppy than a stressful long-distance journey.",
            },
            {
              title: "Real, ongoing support",
              body: "A breeder you can actually reach, who knows your dog — before, during and long after the sale.",
            },
          ].map((c, i) => (
            <Reveal
              key={c.title}
              delay={i * 0.08}
              className="flex flex-col gap-3 rounded-2xl border border-white/5 bg-ink-900 p-8"
            >
              <h3 className="text-xl font-light">{c.title}</h3>
              <p className="text-sm leading-relaxed text-bone-muted">{c.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* What's included + how it works */}
      <section className="border-t border-white/5 py-20 lg:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Every puppy"
              title="What comes home with your puppy"
            />
            <ul className="mt-8 space-y-4 text-base leading-relaxed text-bone-muted">
              {[
                "A licensed vet's health check before collection",
                "Dated vaccination and deworming records",
                "Microchip details",
                "EAKC registration paperwork — we breed as EAKC Associate Member #2217",
                "A direct WhatsApp line to the breeder for the life of your dog",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="How it works" title="From enquiry to collection" />
            <ol className="mt-8 space-y-6">
              {[
                {
                  title: "Enquire",
                  body: "Message us on WhatsApp or join the waiting list. Tell us about your home and what you're looking for.",
                },
                {
                  title: "Talk it through",
                  body: "A relaxed conversation — or a live video call — to match temperament, sex and timing to your family.",
                },
                {
                  title: "Visit and reserve",
                  body: "Meet the puppies and their mother in Ruaka by appointment. A deposit secures your puppy.",
                },
                {
                  title: "Collect",
                  body: "Take your documented puppy home, with our support long after the sale.",
                },
              ].map((step, i) => (
                <li key={step.title} className="flex gap-5">
                  <span className="w-9 shrink-0 font-display text-2xl font-light text-gold">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-light text-bone">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-bone-muted">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Links */}
      <section className="border-y border-white/5 bg-ink-800/30 py-20 lg:py-28">
        <div className="container-site">
          <SectionHeading eyebrow="Next steps" title="Keep exploring" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              HAS_AVAILABLE_PUPPIES
                ? { label: "See available puppies", href: "/available-puppies" }
                : { label: "Join the puppy waiting list", href: "/available-puppies#waiting-list" },
              { label: "Meet our dogs", href: "/our-dogs" },
              {
                label: "About us as a German Shepherd breeder",
                href: "/german-shepherd-breeder-kenya",
              },
              {
                label: "German Shepherd puppies in Kenya",
                href: "/german-shepherd-puppies-kenya",
              },
              {
                label: "Buying from outside Kenya (East Africa)",
                href: "/blog/german-shepherd-puppies-east-africa",
              },
              {
                label: "What a German Shepherd puppy costs in Kenya",
                href: "/blog/german-shepherd-price-kenya",
              },
              { label: "Contact Citadel K9s", href: "/contact" },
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
          title="German Shepherd puppies in Nairobi — FAQs"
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
      </section>

      <CTASection title="Come and meet our dogs in Ruaka." />
    </>
  );
}

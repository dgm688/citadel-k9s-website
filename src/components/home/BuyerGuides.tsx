import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight } from "@/components/ui/Icons";

/**
 * Crawlable pathways from the homepage (the site's strongest page) to the
 * commercial pages and the most-searched guides. Anchors are descriptive and
 * deliberately avoid repeating the homepage's own target phrase.
 */
const guides = [
  {
    label: "How to buy a puppy from us",
    note: "How we breed, what's included and how the waiting list works",
    href: "/german-shepherd-puppies-kenya",
  },
  {
    label: "Meet the breeder",
    note: "Our EAKC-registered kennel, breeding dogs and health testing",
    href: "/german-shepherd-breeder-kenya",
  },
  {
    label: "Visiting us near Nairobi",
    note: "Where we are in Ruaka and how visits by appointment work",
    href: "/german-shepherd-puppies-nairobi",
  },
  {
    label: "What a German Shepherd costs in Kenya",
    note: "An honest 2026 price guide, from classifieds to pedigree",
    href: "/blog/german-shepherd-price-kenya",
  },
  {
    label: "Choosing the right puppy",
    note: "Temperament, sex and lines — matching a puppy to your home",
    href: "/blog/choosing-a-german-shepherd-puppy-in-kenya",
  },
  {
    label: "Vaccination & deworming schedule",
    note: "Week-by-week care for a new puppy in Kenya",
    href: "/blog/german-shepherd-puppy-vaccination-deworming-schedule-kenya",
  },
];

export function BuyerGuides() {
  return (
    <section className="container-site py-24 lg:py-32">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Guides for buyers"
          title="Buy with your eyes open."
          description="Straight answers to the questions families ask us most."
        />
        <Link
          href="/blog"
          className="inline-flex shrink-0 items-center gap-2 text-sm text-gold hover:text-bone"
        >
          All guides
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {guides.map((g, i) => (
          <Reveal key={g.href} delay={i * 0.05}>
            <Link
              href={g.href}
              className="group flex h-full items-start justify-between gap-4 rounded-2xl border border-white/10 bg-ink-900 p-6 transition-colors hover:border-gold/40"
            >
              <span className="flex flex-col gap-1.5">
                <span className="text-base text-bone group-hover:text-gold">{g.label}</span>
                <span className="text-sm leading-relaxed text-bone-faint">{g.note}</span>
              </span>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-gold transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

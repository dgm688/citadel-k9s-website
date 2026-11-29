import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight, WhatsApp } from "@/components/ui/Icons";
import { whatsappLink } from "@/lib/site";
import { AVAILABLE_PUPPIES, HAS_AVAILABLE_PUPPIES } from "@/lib/data/puppies";

interface AvailabilityPanelProps {
  /** Pre-filled WhatsApp message, so enquiries arrive with their context. */
  whatsappMessage: string;
}

/**
 * Honest, data-driven availability status for commercial landing pages.
 * Reads the puppy data directly, so it flips between "available now" and
 * "waiting list" by itself — it can never advertise a puppy that isn't listed.
 */
export function AvailabilityPanel({ whatsappMessage }: AvailabilityPanelProps) {
  const count = AVAILABLE_PUPPIES.length;

  return (
    <section className="container-site pt-16 lg:pt-20">
      <Reveal className="flex flex-col gap-6 rounded-3xl border border-gold/20 bg-ink-800/60 p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex max-w-2xl flex-col gap-3">
          <span className="eyebrow">Current availability</span>
          <h2 className="text-balance text-2xl font-light sm:text-3xl">
            {HAS_AVAILABLE_PUPPIES
              ? `${count} ${count === 1 ? "puppy" : "puppies"} available now`
              : "No puppies available right now — join the waiting list"}
          </h2>
          <p className="text-sm leading-relaxed text-bone-muted sm:text-base">
            {HAS_AVAILABLE_PUPPIES
              ? "Every listed puppy is vet-checked, vaccinated on schedule and documented. Ask us anything before you commit."
              : "Our litters are small, planned and reserved quickly, so puppies go to families on our waiting list first. Tell us what you're looking for and we'll be in touch personally about the next litter."}{" "}
            {/* No public prices (owner policy) — pricing is quoted per puppy. */}
            Contact Citadel K9s for individual puppy pricing and availability.
            Every puppy goes home with a vet check, vaccination and deworming
            records, microchip details and EAKC paperwork.
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
          <a
            href={whatsappLink(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary justify-center"
            data-cta="availability-panel"
          >
            <WhatsApp className="h-4 w-4" />
            Chat on WhatsApp
          </a>
          <ButtonLink
            href={HAS_AVAILABLE_PUPPIES ? "/available-puppies" : "/available-puppies#waiting-list"}
            variant="outline"
            className="justify-center"
          >
            {HAS_AVAILABLE_PUPPIES ? "See available puppies" : "Join the waiting list"}
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}

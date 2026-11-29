import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { GuaranteeStrip } from "@/components/home/GuaranteeStrip";
import { BrandPillars } from "@/components/home/BrandPillars";
import { FeaturedPuppy } from "@/components/home/FeaturedPuppy";
import { KennelShowcase } from "@/components/home/KennelShowcase";
import { AVAILABLE_PUPPIES } from "@/lib/data/puppies";
import { WhyChoose } from "@/components/home/WhyChoose";
import { TransparencyLedger } from "@/components/home/TransparencyLedger";
import { CitadelDifference } from "@/components/home/CitadelDifference";
import { Journey } from "@/components/home/Journey";
import { BuyerGuides } from "@/components/home/BuyerGuides";
import { TestimonialsPreview } from "@/components/home/TestimonialsPreview";
import { InstagramPreview } from "@/components/home/InstagramPreview";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  ...pageMeta({
    title: "German Shepherd Puppies for Sale in Kenya",
    description:
      "Health-tested German Shepherd puppies in Kenya from Citadel K9s — EAKC-registered, hip-scored parents, raised in-home near Nairobi. Visit and meet the parents, or join the waiting list on WhatsApp.",
    path: "/",
  }),
  // The root page shares the layout's segment, so the "%s · Citadel K9s" title
  // template doesn't apply here — set the branded title explicitly.
  title: { absolute: "German Shepherd Puppies for Sale in Kenya · Citadel K9s" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <GuaranteeStrip />
      <BrandPillars />
      {/* Featured puppy when one is available, otherwise a real-photo showcase */}
      {AVAILABLE_PUPPIES.length > 0 ? <FeaturedPuppy /> : <KennelShowcase />}
      <WhyChoose />
      <TransparencyLedger />
      <CitadelDifference />
      <Journey />
      <BuyerGuides />
      {/* Renders only when genuine testimonials exist */}
      <TestimonialsPreview />
      <InstagramPreview />
      <CTASection />
    </>
  );
}

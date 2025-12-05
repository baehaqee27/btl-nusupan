import { HeroSection } from "@/components/sections/hero";
import { ServicesSection } from "@/components/sections/services";
import { FeaturesSection } from "@/components/sections/features";
import { CtaSection } from "@/components/sections/cta";
import { PricingSection } from "@/components/sections/pricing";
import { FaqSection } from "@/components/sections/faq";
import TestimonialsSection from "@/components/sections/testimonials";
import { Metadata } from "next";

export const metadata: Metadata = {
  description:
    "Melayani jasa instalasi listrik, pasang baru PLN, dan panel surya dengan harga transparan dan bergaransi.",
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <PricingSection />
      <FeaturesSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}

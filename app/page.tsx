import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HeroSection } from "@/features/landing/components/HeroSection";
import { LogosSection } from "@/features/landing/components/LogosSection";
import { FeaturesSection } from "@/features/landing/components/FeaturesSection";
import { HowItWorksSection } from "@/features/landing/components/HowItWorksSection";
import { TestimonialsSection } from "@/features/landing/components/TestimonialsSection";
import { PricingSection } from "@/features/landing/components/PricingSection";
import { CtaSection } from "@/features/landing/components/CtaSection";

const page = () => {
  return (
    <main className="flex flex-col min-h-screen bg-background text-foreground overflow-x-hidden">
      <HeroSection />
      <LogosSection />
      <FeaturesSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <PricingSection />
      <CtaSection />
    </main>
  );
};
export default page;

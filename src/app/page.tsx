import { HeroSection } from "@/components/sections/HeroSection";
import { TrustMetrics } from "@/components/sections/TrustMetrics";
import { ProblemsSolutions } from "@/components/sections/ProblemsSolutions";
import { InteractiveMap } from "@/components/sections/InteractiveMap";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { FounderAuthority } from "@/components/sections/FounderAuthority";
import { FooterCTA } from "@/components/sections/FooterCTA";

export default function Home() {
  return (
    <main className="flex-1 w-full bg-brand-dark">
      <HeroSection />
      <TrustMetrics />
      <ProblemsSolutions />
      <InteractiveMap />
      <CaseStudies />
      <FounderAuthority />
      <FooterCTA />
    </main>
  );
}

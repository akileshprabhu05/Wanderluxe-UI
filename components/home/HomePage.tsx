"use client";

import SiteShell from "@/components/layout/SiteShell";
import HeroSection from "@/components/sections/HeroSection";
import DestinationsSection from "@/components/sections/DestinationsSection";
import ExperiencesSection from "@/components/sections/ExperiencesSection";
import LuxuryResorts from "@/components/sections/LuxuryResorts";
import CultureSection from "@/components/sections/CultureSection";
import CommunitySection from "@/components/sections/CommunitySection";

export default function HomePage() {
  return (
    <SiteShell>
      <HeroSection />
      <DestinationsSection />
      <ExperiencesSection />
      <LuxuryResorts />
      <CultureSection />
      <CommunitySection />
    </SiteShell>
  );
}

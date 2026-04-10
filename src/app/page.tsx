import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { PainPoints } from "@/components/pain-points";
import { WhatIs } from "@/components/what-is";
import { Programs } from "@/components/programs";
import { CrystalJourney } from "@/components/crystal-journey";
import { BrandStory } from "@/components/brand-story";
import { ClosingCta } from "@/components/closing-cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <PainPoints />
        <WhatIs />
        <Programs />
        <CrystalJourney />
        <BrandStory />
        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}

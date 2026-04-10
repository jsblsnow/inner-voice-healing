import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { PainPoints } from "@/components/pain-points";
import { WhatIs } from "@/components/what-is";
import { Programs } from "@/components/programs";
import { CrystalJourney } from "@/components/crystal-journey";
import { BrandStory } from "@/components/brand-story";
import { ClosingCta } from "@/components/closing-cta";
import { Footer } from "@/components/footer";
import { ImageBreak } from "@/components/image-break";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <PainPoints />
        <ImageBreak label="療癒空間 / 自然環境圖片" />
        <WhatIs />
        <Programs />
        <CrystalJourney />
        <ImageBreak label="安靜的空間 / 氛圍圖片" />
        <BrandStory />
        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}

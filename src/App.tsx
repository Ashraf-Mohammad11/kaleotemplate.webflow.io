import { Navbar } from "@/sections/Navbar";
import { HeroSection } from "@/sections/HeroSection";
import { WhatLivesHereSection } from "@/sections/WhatLivesHereSection";
import { VideoSection } from "@/sections/VideoSection";
import { LandSpiritSection } from "@/sections/LandSpiritSection";
import { ThingsThatMatterSection } from "@/sections/ThingsThatMatterSection";
import { SheepVideoSection } from "@/sections/SheepVideoSection";
import { MomentsSection } from "@/sections/MomentsSection";
import { Footer } from "@/sections/Footer";

export const App = () => {
  return (
    <body className="text-neutral-900 text-base not-italic normal-nums font-normal accent-auto bg-stone-200 box-border caret-transparent block tracking-[normal] leading-6 list-outside list-disc min-h-full pointer-events-auto text-start indent-[0px] normal-case visible border-separate font-cabinetgrotesk_variable">
      <div className="box-border caret-transparent">
        <main className="box-border caret-transparent">
          <Navbar />
          <HeroSection />
          <WhatLivesHereSection />
          <VideoSection />
          <LandSpiritSection />
          <ThingsThatMatterSection />
          <SheepVideoSection />
          <MomentsSection />
          <Footer />
        </main>
      </div>
    </body>
  );
};

import { StickyContent } from "@/sections/WhatLivesHereSection/components/StickyContent";

export const WhatLivesHereSection = () => {
  return (
    <section id="what-lives-here-section" className="box-border caret-transparent -mt-12 sm:-mt-16 md:-mt-20">
      <div className="box-border caret-transparent px-4 md:px-10">
        <div className="box-border caret-transparent max-w-[337.5px] w-full mx-auto md:max-w-6xl">
          <div className="relative box-border caret-transparent h-[3000px] sm:h-[3400px] md:h-[3800px] lg:h-[4200px]">
            <div className="sticky box-border caret-transparent top-0">
              <div className="box-border caret-transparent">
                <StickyContent />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

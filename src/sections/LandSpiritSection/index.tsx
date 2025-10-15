import { SectionIntro } from "@/components/SectionIntro";
import { FeatureCards } from "@/sections/LandSpiritSection/components/FeatureCards";

export const LandSpiritSection = () => {
  return (
    <section className="box-border caret-transparent">
      <div className="box-border caret-transparent px-4 md:px-10">
        <div className="box-border caret-transparent max-w-[1440px] w-full mx-auto">
          <div className="items-center box-border caret-transparent gap-x-16 flex flex-col justify-center gap-y-16 w-full mb-0 py-24 md:mb-20 md:pt-48">
            <SectionIntro
              titleWords={["The", "Land,", "The", "Spirit,", "The", "Name"]}
              titleAriaLabel="The Land, The Spirit, The Name"
              descriptionWords={[
                "Kaleo",
                "was",
                "born",
                "from",
                "the",
                "desire",
                "to",
                "return",
                "—",
                "to",
                "the",
                "land,",
                "to",
                "meaning,",
                "to",
                "something",
                "deeper",
                "than",
                "speed",
                "and",
                "noise.",
              ]}
              descriptionAriaLabel="Kaleo was born from the desire to return — to the land, to meaning, to something deeper than speed and noise."
            />
            <FeatureCards />
          </div>
        </div>
      </div>
    </section>
  );
};

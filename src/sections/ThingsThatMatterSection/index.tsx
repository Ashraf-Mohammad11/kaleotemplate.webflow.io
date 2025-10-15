import { SectionIntro } from "@/components/SectionIntro";
import { FeatureRow } from "@/sections/ThingsThatMatterSection/components/FeatureRow";
import { BookButton } from "@/components/BookButton";

export const ThingsThatMatterSection = () => {
  return (
    <section className="box-border caret-transparent">
      <div className="box-border caret-transparent px-4 md:px-10">
        <div className="box-border caret-transparent max-w-[337.5px] w-full mx-auto md:max-w-6xl">
          <div className="items-center box-border caret-transparent gap-x-16 flex flex-col justify-start gap-y-16 mb-24 md:gap-x-32 md:gap-y-32 md:mb-48">
            <SectionIntro
              titleWords={["The", "Things", "That", "Still", "Matter"]}
              titleAriaLabel="The Things That Still Matter"
              descriptionWords={[
                "Kaleo",
                "invites",
                "you",
                "to",
                "slow",
                "down",
                "—",
                "to",
                "move",
                "with",
                "purpose,",
                "to",
                "remember",
                "what",
                "life",
                "feels",
                "like",
                "when",
                "it",
                "breathes",
                "with",
                "meaning.",
              ]}
              descriptionAriaLabel="Kaleo invites you to slow down — to move with purpose, to remember what life feels like when it breathes with meaning."
            />
            <FeatureRow
              variant="image-top"
              imageUrl="https://c.animaapp.com/mgpe0w2rjvpxQP/assets/686ca549933e0d2aa986e7f1_feature1.jpg"
              imageAlt="Kaleo Image"
              imageClassName="box-border caret-transparent inline-block h-[300px] max-w-none w-full overflow-hidden ml-auto rounded-2xl md:h-[592px] md:max-w-[656px] md:w-[512px]"
              title="The land"
              description="Kaleo begins with the land — the rolling fields, still mornings, and the quiet rhythms of nature. This is a place where sheep graze under golden light, where time slows, and the earth reminds us what it means to be rooted."
              dividerUrl="https://c.animaapp.com/mgpe0w2rjvpxQP/assets/6854494c95fab58d560ef202_divider.svg"
            />
            <FeatureRow
              variant="text-content"
              title="The Spirit"
              description="There’s a spirit here that lives in the details — the warmth of shared meals, the honesty of hard work, the echo of footsteps on wooden floors. It’s in the stories passed down, in the breath between tasks, in the care behind every simple act."
              imageUrl="https://c.animaapp.com/mgpe0w2rjvpxQP/assets/686ca55800c2f9ade75405e2_feature2.jpg"
              imageAlt="Kaleo Image"
            />
            <FeatureRow
              variant="image-bottom"
              imageUrl="https://c.animaapp.com/mgpe0w2rjvpxQP/assets/686ca572a5f44d7d38b96ac9_feature3.jpg"
              imageAlt="Kaleo Image"
              title="The Vision"
              description="Our vision is to protect what matters — space, silence, beauty, and belonging. Kaleo is not just a place to visit, but a way of being. We invite those who seek intention, wonder, and a deeper kind of wealth to return to what truly nourishes."
              dividerUrl="https://c.animaapp.com/mgpe0w2rjvpxQP/assets/6854494c95fab58d560ef202_divider.svg"
            />
            <div className="w-full flex justify-center md:justify-start">
              <BookButton
                href="/contact"
                ariaLabel="Book a Visit"
                text1="Book"
                text2="a"
                text3="Visit"
                iconSrc="https://c.animaapp.com/mgpe0w2rjvpxQP/assets/6853ff8bb7215267b2f31695_Kaleo_Icon.svg"
                iconAlt="Kaleo Icon"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

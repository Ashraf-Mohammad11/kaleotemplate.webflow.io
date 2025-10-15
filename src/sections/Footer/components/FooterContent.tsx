import { FooterCTA } from "@/sections/Footer/components/FooterCTA";
import { FooterInfo } from "@/sections/Footer/components/FooterInfo";

export const FooterContent = () => {
  return (
    <div className="box-border caret-transparent max-w-[337.5px] w-full mx-auto md:max-w-6xl">
      <div className="box-border caret-transparent gap-x-8 flex flex-wrap-reverse justify-between gap-y-8 md:gap-x-16 md:flex-nowrap md:gap-y-16">
        <FooterCTA />
        <FooterInfo />
      </div>
    </div>
  );
};

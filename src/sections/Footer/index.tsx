import { FooterContent } from "@/sections/Footer/components/FooterContent";
import { FooterBranding } from "@/sections/Footer/components/FooterBranding";

export const Footer = () => {
  return (
    <footer className="box-border caret-transparent overflow-hidden">
      <div className="box-border caret-transparent px-4 md:px-10">
        <div className="items-start box-border caret-transparent gap-x-8 flex flex-col justify-end min-h-0 gap-y-8 pt-16 sm:gap-y-12 lg:gap-x-[270px] lg:min-h-[1000px] lg:gap-y-[270px]">
          <FooterContent />
          <FooterBranding />
        </div>
      </div>
    </footer>
  );
};

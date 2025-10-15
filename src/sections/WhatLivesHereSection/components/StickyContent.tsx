import { SectionHeading } from "@/components/SectionHeading";
import { ImageGallery } from "@/components/ImageGallery";

export const StickyContent = () => {
  return (
    <div className="sticky items-center box-border caret-transparent gap-x-20 flex flex-col h-[500px] sm:h-[650px] md:h-[800px] lg:h-[1000px] justify-center gap-y-12 sm:gap-y-16 lg:gap-y-20 top-0 overflow-hidden">
      <div className="w-full flex flex-col items-center gap-y-8 sm:gap-y-12 lg:gap-y-16">
        <SectionHeading />
        <ImageGallery />
      </div>
    </div>
  );
};

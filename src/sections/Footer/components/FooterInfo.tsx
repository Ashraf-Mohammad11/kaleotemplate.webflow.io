export const FooterInfo = () => {
  return (
    <div className="items-start box-border caret-transparent gap-x-10 flex flex-col justify-between gap-y-10 px-4 md:px-0">
      <div className="box-border caret-transparent gap-x-4 flex flex-col gap-y-4">
        <div className="text-xs sm:text-sm box-border caret-transparent leading-[18px] sm:leading-[21px] uppercase">
          ADDRESS
        </div>
        <div className="text-base sm:text-xl box-border caret-transparent leading-[24px] sm:leading-[30px] lg:text-2xl lg:leading-9">
          Ranch — 1847 Dusty Creek Road
          <br className="text-xl box-border caret-transparent leading-[30px] md:text-2xl md:leading-9" />
          Fredericksburg, TX 78624
          <br className="text-xl box-border caret-transparent leading-[30px] md:text-2xl md:leading-9" />
          United States
        </div>
      </div>
      <div className="box-border caret-transparent gap-x-4 flex flex-col gap-y-4">
        <div className="text-xs sm:text-sm box-border caret-transparent leading-[18px] sm:leading-[21px] uppercase">
          PHONE
        </div>
        <a
          href="tel://+1(512)555-0198"
          className="box-border caret-transparent block max-w-full"
        >
          <div className="text-base sm:text-xl box-border caret-transparent leading-[24px] sm:leading-[30px] lg:text-2xl lg:leading-9">
            +1 (512) 555-0198
          </div>
        </a>
      </div>
    </div>
  );
};

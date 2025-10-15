export const FooterCTA = () => {
  return (
    <div className="items-start box-border caret-transparent gap-x-8 flex flex-col justify-between max-w-[753.026px] gap-y-8 px-4 md:px-0">
      <h3 className="text-xl sm:text-[25.6px] box-border caret-transparent leading-[30px] sm:leading-[38.4px] font-zodiak_variable lg:text-[32px] lg:leading-[48px]">
        We welcome kindred spirits. Whether you&#39;re looking for silence,
        space, or simply a change in pace — Kaleo is open.
      </h3>
      <a
        href="/contact"
        className="text-stone-200 items-center bg-neutral-900 box-border caret-transparent gap-x-[11.2px] flex justify-start max-w-full gap-y-[11.2px] px-6 py-3 rounded-[6.4px]"
      >
        <div className="relative box-border caret-transparent overflow-hidden">
          <div
            aria-label="Book a Visit"
            className="font-medium box-border caret-transparent"
          >
            <div className="relative box-border caret-transparent inline-block">
              Book
            </div>
            <div className="relative box-border caret-transparent inline-block">
              a
            </div>
            <div className="relative box-border caret-transparent inline-block">
              Visit
            </div>
          </div>
          <div className="absolute box-border caret-transparent mt-2">
            <div
              aria-label="Book a Visit"
              className="font-medium box-border caret-transparent"
            >
              <div className="relative box-border caret-transparent inline-block">
                Book
              </div>
              <div className="relative box-border caret-transparent inline-block">
                a
              </div>
              <div className="relative box-border caret-transparent inline-block">
                Visit
              </div>
            </div>
          </div>
        </div>
        <img
          src="https://c.animaapp.com/mgpe0w2rjvpxQP/assets/6853ff8bb7215267b2f31695_Kaleo_Icon.svg"
          alt="Kaleo Icon"
          className="box-border caret-transparent h-[12.8px] max-w-full w-[12.8px]"
        />
      </a>
      <div className="items-center box-border caret-transparent gap-x-4 flex flex-wrap justify-start gap-y-4 mt-8 md:flex-nowrap md:mt-0">
        <div className="items-center box-border caret-transparent gap-x-[4.8px] flex justify-start gap-y-[4.8px]">
          <div className="box-border caret-transparent">Copyright</div>
          <div className="box-border caret-transparent">©</div>
        </div>
        <div className="items-center box-border caret-transparent gap-x-2 flex justify-start gap-y-2">
          <div className="box-border caret-transparent">Developed by</div>
          <a
            href="https://webflow.com/templates/designers/lucas-gusso"
            className="box-border caret-transparent block max-w-full opacity-60"
          >
            <div className="box-border caret-transparent">Lucas Gusso</div>
          </a>
        </div>
        <div className="items-center box-border caret-transparent gap-x-2 flex justify-start gap-y-2">
          <div className="box-border caret-transparent">Powered by</div>
          <a
            href="https://webflow.com/"
            className="box-border caret-transparent block max-w-full opacity-60"
          >
            <div className="box-border caret-transparent">Webflow</div>
          </a>
        </div>
      </div>
    </div>
  );
};

export type BookButtonProps = {
  href: string;
  ariaLabel: string;
  text1: string;
  text2: string;
  text3: string;
  iconSrc: string;
  iconAlt: string;
};

export const BookButton = (props: BookButtonProps) => {
  return (
    <a
      href={props.href}
      className="text-stone-200 items-center bg-neutral-900 box-border caret-transparent gap-x-[11.2px] flex justify-start max-w-full gap-y-[11.2px] px-6 py-3 rounded-[6.4px] cursor-pointer group transition-transform duration-300 ease-out hover:scale-[1.02]"
    >
      <div className="relative box-border caret-transparent overflow-hidden h-[20.8px]">
        <div
          aria-label={props.ariaLabel}
          className="font-medium box-border caret-transparent transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-full"
        >
          {props.text1} {props.text2} {props.text3}
        </div>
        <div
          className="absolute top-0 box-border caret-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]"
        >
          <div
            aria-label={props.ariaLabel}
            className="font-medium box-border caret-transparent"
          >
            {props.text1} {props.text2} {props.text3}
          </div>
        </div>
      </div>
      <img
        src={props.iconSrc}
        alt={props.iconAlt}
        className="box-border caret-transparent h-[12.8px] max-w-full w-[12.8px] transition-transform duration-700 ease-linear group-hover:rotate-[360deg]"
      />
    </a>
  );
};

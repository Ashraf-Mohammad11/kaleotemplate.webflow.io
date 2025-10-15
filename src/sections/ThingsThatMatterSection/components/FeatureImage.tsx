export type FeatureImageProps = {
  variant: "image-top" | "text-content" | "image-bottom";
  imageUrl?: string;
  imageAlt?: string;
  imageClassName?: string;
  title?: string;
  description?: string;
};

export const FeatureImage = (props: FeatureImageProps) => {
  if (props.variant === "text-content") {
    return (
      <div className="box-border caret-transparent items-start gap-x-[20.8px] flex flex-col justify-center gap-y-[20.8px] px-4 md:px-0">
        <h2 className="text-2xl box-border caret-transparent leading-[32px] uppercase font-zodiak_variable sm:text-3xl sm:leading-[40px] lg:text-4xl lg:leading-[56px] xl:text-5xl xl:leading-[67.2px]">
          {props.title}
        </h2>
        <img
          src="https://c.animaapp.com/mgpe0w2rjvpxQP/assets/6854494c95fab58d560ef202_divider.svg"
          alt=""
          className="box-border caret-transparent max-w-full"
        />
        <div className="box-border caret-transparent max-w-none w-full md:max-w-[488.449px]">
          <p className="text-lg box-border caret-transparent leading-[27px]">
            {props.description}
          </p>
        </div>
      </div>
    );
  }

  const containerClassName =
    props.variant === "image-top"
      ? "box-border caret-transparent h-[300px] max-w-none w-full overflow-hidden ml-auto rounded-2xl md:h-[592px] md:max-w-[656px] md:w-[512px]"
      : "box-border caret-transparent h-[300px] max-w-none w-full overflow-hidden ml-auto rounded-2xl md:h-[592px] md:max-w-[656px] md:w-[512px]";
  const imageClassName =
    props.variant === "image-top"
      ? "box-border caret-transparent inline-block h-[300px] max-w-none w-full overflow-hidden ml-auto rounded-2xl md:h-[592px] md:max-w-[656px] md:w-[512px]"
      : "box-border caret-transparent inline-block h-full max-w-full object-cover w-full";

  return (
    <div className={containerClassName}>
      <img
        src={props.imageUrl}
        sizes="(max-width: 1078px) 100vw, 1078px"
        alt={props.imageAlt}
        className={props.imageClassName || imageClassName}
      />
    </div>
  );
};

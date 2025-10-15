export type FeatureContentProps = {
  variant: string;
  title?: string;
  description?: string;
  iconUrl?: string;
  iconAlt?: string;
  dividerUrl?: string;
  videoMp4Url?: string;
  videoWebmUrl?: string;
  videoPosterUrl?: string;
};

export const FeatureContent = (props: FeatureContentProps) => {
  if (props.variant === "video") {
    return (
      <section className="text-stone-200 box-border caret-transparent">
        <div className="relative items-center bg-neutral-900 box-border caret-transparent flex justify-center min-h-[1000px] px-4 md:px-0">
          <div className="relative items-center box-border caret-transparent gap-x-4 flex flex-col justify-center gap-y-4 text-center z-[4]">
            <img
              src={props.iconUrl}
              alt={props.iconAlt}
              className="box-border caret-transparent max-w-full"
            />
            <h3
              aria-label="western beauty"
              className="text-5xl box-border caret-transparent leading-[57.6px] uppercase font-zodiak_variable"
            >
              <div className="relative box-border caret-transparent inline-block"></div>
              <div className="relative box-border caret-transparent inline-block"></div>
            </h3>
            <div className="box-border caret-transparent max-w-[427.393px]">
              <p className="box-border caret-transparent">
                {props.description}
              </p>
            </div>
          </div>
          <div className="absolute bg-[radial-gradient(circle,rgba(23,20,17,0)_20%,rgba(0,0,0,0.73))] box-border caret-transparent h-full w-full z-[2] inset-[0%]"></div>
          <div className="absolute text-white box-border caret-transparent h-full w-full z-[1] overflow-hidden rounded-lg inset-[0%]">
            <video
              autoPlay
              loop
              muted
              playsInline
              className={`absolute bg-[url('${props.videoPosterUrl}')] bg-cover box-border caret-transparent h-full object-cover w-full z-[-100] bg-center m-auto -inset-full`}
            >
              <source
                src={props.videoMp4Url}
                className="text-black box-border caret-transparent leading-[normal] font-times_new_roman"
              />
              <source
                src={props.videoWebmUrl}
                className="text-black box-border caret-transparent leading-[normal] font-times_new_roman"
              />
            </video>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="items-start box-border caret-transparent gap-x-[20.8px] flex flex-col justify-center gap-y-[20.8px] px-4 md:px-0">
      <h2 className="text-2xl box-border caret-transparent leading-[32px] uppercase font-zodiak_variable sm:text-3xl sm:leading-[40px] lg:text-4xl lg:leading-[56px] xl:text-5xl xl:leading-[67.2px]">
        {props.title}
      </h2>
      <img
        src={props.dividerUrl}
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
};

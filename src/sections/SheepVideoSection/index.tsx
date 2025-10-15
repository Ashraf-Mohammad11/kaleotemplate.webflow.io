import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export const SheepVideoSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  const contentVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: [0.19, 1, 0.22, 1]
      }
    }
  };

  return (
    <section className="text-stone-200 box-border caret-transparent">
      <motion.div
        ref={ref}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        variants={contentVariants}
        className="relative items-center bg-neutral-900 box-border caret-transparent flex justify-center w-full h-screen"
      >
        <div className="relative items-center box-border caret-transparent gap-x-4 flex flex-col justify-center gap-y-4 text-center z-[4] px-4">
          <img
            src="https://c.animaapp.com/mgpe0w2rjvpxQP/assets/6853ff8bb7215267b2f31695_Kaleo_Icon.svg"
            alt="Kaleo Icon"
            className="box-border caret-transparent max-w-full h-8 w-8 sm:h-10 sm:w-10 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] hover:rotate-180"
          />
          <h3 className="text-3xl sm:text-4xl box-border caret-transparent leading-[40px] sm:leading-[48px] uppercase font-zodiak_variable lg:text-5xl lg:leading-[57.6px]">
            Western Beauty
          </h3>
          <div className="box-border caret-transparent max-w-[427.393px]">
            <p className="box-border caret-transparent">
              Where the land speaks in whispers and the rhythm of life slows to match the heartbeat of nature. Here, sheep graze under endless skies, and every moment is a return to what truly matters.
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
            loading="lazy"
            preload="none"
            className="absolute bg-[url('https://cdn.prod.website-files.com/685077c466f113761c6d796b%2F685410e61040f47ffbd10bf8_footer-banner_compressed-poster-00001.jpg')] bg-cover box-border caret-transparent h-full object-cover w-full z-[-100] bg-center m-auto -inset-full"
          >
            <source
              src="https://cdn.prod.website-files.com/685077c466f113761c6d796b/685410e61040f47ffbd10bf8_footer-banner_compressed-transcode.mp4"
              className="text-black box-border caret-transparent leading-[normal] font-times_new_roman"
            />
            <source
              src="https://cdn.prod.website-files.com/685077c466f113761c6d796b/685410e61040f47ffbd10bf8_footer-banner_compressed-transcode.webm"
              className="text-black box-border caret-transparent leading-[normal] font-times_new_roman"
            />
          </video>
        </div>
      </motion.div>
    </section>
  );
};

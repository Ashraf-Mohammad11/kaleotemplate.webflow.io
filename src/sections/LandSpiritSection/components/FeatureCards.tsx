import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export const FeatureCards = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  const cardVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.15,
        duration: 1,
        ease: [0.19, 1, 0.22, 1]
      }
    })
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
      className="box-border caret-transparent gap-x-4 grid auto-cols-[1fr] grid-cols-[1fr] grid-rows-[auto] gap-y-4 w-full md:grid-cols-[1fr_1fr]"
    >
      <motion.div
        custom={0}
        variants={cardVariants}
        className="text-stone-200 items-start bg-[url('https://cdn.prod.website-files.com/685077c466f113761c6d796b/686c9aed00c2f9ade74fbdea_location-card-left.jpg')] bg-cover box-border caret-transparent gap-x-2 flex flex-col col-end-[span_1] col-start-[span_1] row-end-[span_1] row-start-[span_1] justify-end min-h-[400px] sm:min-h-[500px] lg:min-h-[700px] gap-y-2 overflow-hidden bg-center px-4 py-6 sm:px-6 sm:py-8 rounded-lg lg:pl-8 lg:pr-32 cursor-pointer group transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] hover:scale-[1.01]"
      >
        <img
          src="https://c.animaapp.com/mgpe0w2rjvpxQP/assets/68540427bc46875dd34cd085_Kaleo_Icon-dark.svg"
          alt="Kaleo Icon"
          className="box-border caret-transparent h-6 max-w-full w-6 sm:h-8 sm:w-8 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:rotate-180"
        />
        <div className="text-lg sm:text-[22.4px] box-border caret-transparent leading-[24px] sm:leading-[29.12px] uppercase font-zodiak_variable lg:text-[32px] lg:leading-[42px] xl:text-[40px] xl:leading-[52px]">
          A return to slow mornings &amp; open skies —
        </div>
        <div className="box-border caret-transparent">
          Kaleo is a retreat built for those who long for peace, space, and simplicity. Set among quiet hills and endless skies, it invites you to slow down, breathe deeply, and rediscover a sense of presence.
        </div>
      </motion.div>
      <motion.div
        custom={1}
        variants={cardVariants}
        className="text-stone-200 items-start bg-[url('https://cdn.prod.website-files.com/685077c466f113761c6d796b/686c9b001b135be5b5fafa24_location-card-right.jpg')] bg-no-repeat bg-cover box-border caret-transparent gap-x-2 flex flex-col justify-end min-h-[400px] sm:min-h-[500px] lg:min-h-[700px] gap-y-2 overflow-hidden bg-center px-4 py-6 sm:px-6 sm:py-8 rounded-lg lg:pl-8 lg:pr-32 cursor-pointer group transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] hover:scale-[1.01]"
      >
        <img
          src="https://c.animaapp.com/mgpe0w2rjvpxQP/assets/68540427bc46875dd34cd085_Kaleo_Icon-dark.svg"
          alt="Kaleo Icon"
          className="box-border caret-transparent h-6 max-w-full w-6 sm:h-8 sm:w-8 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:rotate-180"
        />
        <div className="text-lg sm:text-[22.4px] box-border caret-transparent leading-[24px] sm:leading-[29.12px] uppercase font-zodiak_variable lg:text-[32px] lg:leading-[42px] xl:text-[40px] xl:leading-[52px]">
          A return to rhythm, movement, and earth —
        </div>
        <div className="box-border caret-transparent">
          At Kaleo, life follows the land. Horses run free, silence speaks, and the wild reminds us who we are. This is where motion meets meaning, and presence becomes a way of life.
        </div>
      </motion.div>
    </motion.div>
  );
};

import { motion } from "framer-motion";
import { HeroTitle } from "@/sections/HeroSection/components/HeroTitle";

export const HeroContent = () => {
  const descriptionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.9,
        duration: 0.8,
        ease: [0.19, 1, 0.22, 1]
      }
    }
  };

  const discoverVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 1.2,
        duration: 0.8,
        ease: [0.19, 1, 0.22, 1]
      }
    }
  };

  return (
    <div className="relative items-center box-border caret-transparent flex justify-center min-h-[100svh] text-center z-[3] px-4">
      <div className="items-center box-border caret-transparent flex flex-col justify-center gap-y-4 sm:gap-y-6">
        <HeroTitle />
        <motion.div
          variants={descriptionVariants}
          initial="hidden"
          animate="visible"
          className="box-border caret-transparent max-w-[90%] sm:max-w-[520px] md:max-w-[600px] lg:max-w-[651.266px]"
        >
          <p className="box-border caret-transparent text-[13px] leading-[19.5px] sm:text-[14px] sm:leading-[21px] md:text-[15px] md:leading-[22.5px] lg:text-base lg:leading-6" style={{ fontFamily: "'Cabinetgrotesk Variable', 'Inter', sans-serif", fontWeight: 400 }}>
            Kaleo is a modern ranch retreat designed for quiet escapes, outdoor living, and meaningful gatherings. From scenic views to curated experiences, Kaleo offers a place to slow down, reconnect, and enjoy nature with intention.
          </p>
        </motion.div>
      </div>
      <motion.a
        variants={discoverVariants}
        initial="hidden"
        animate="visible"
        href="#ranch"
        aria-label="Discover"
        className="absolute items-center box-border caret-transparent flex justify-center max-w-full w-full bottom-8 sm:bottom-12 inset-x-[0%] group cursor-pointer text-sm sm:text-base"
      >
        <div className="box-border caret-transparent transition-all duration-400 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-y-1 group-hover:opacity-60">
          Discover
        </div>
      </motion.a>
    </div>
  );
};

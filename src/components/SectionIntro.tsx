import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export type SectionIntroProps = {
  titleWords: string[];
  titleAriaLabel: string;
  descriptionWords: string[];
  descriptionAriaLabel: string;
};

export const SectionIntro = (props: SectionIntroProps) => {
  const { ref, isVisible } = useScrollAnimation(0.15);

  const titleVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: [0.19, 1, 0.22, 1]
      }
    }
  };

  const descriptionVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.15,
        duration: 1,
        ease: [0.19, 1, 0.22, 1]
      }
    }
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
      className="items-center box-border caret-transparent gap-x-4 flex flex-col justify-center max-w-[610.562px] gap-y-4 text-center mx-4 md:max-w-[1017.6px] md:mx-0"
    >
      <motion.div
        variants={titleVariants}
        aria-label={props.titleAriaLabel}
        className="box-border caret-transparent uppercase"
      >
        {props.titleWords.join(" ")}
      </motion.div>
      <motion.div
        variants={descriptionVariants}
        aria-label={props.descriptionAriaLabel}
        className="box-border caret-transparent max-w-[732.674px] w-full px-4"
      >
        <h2 className="text-lg sm:text-[22.4px] box-border caret-transparent leading-[27px] sm:leading-[33.6px] lg:text-[32px] lg:leading-[48px] xl:text-[40px] xl:leading-[60px]">
          {props.descriptionWords.join(" ")}
        </h2>
      </motion.div>
    </motion.div>
  );
};

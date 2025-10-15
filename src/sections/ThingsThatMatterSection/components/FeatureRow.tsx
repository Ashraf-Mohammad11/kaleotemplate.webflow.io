import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { FeatureImage } from "@/sections/ThingsThatMatterSection/components/FeatureImage";
import { FeatureContent } from "@/sections/ThingsThatMatterSection/components/FeatureContent";

export type FeatureRowProps = {
  variant: string;
  imageUrl?: string;
  imageAlt?: string;
  imageClassName?: string;
  title: string;
  description: string;
  dividerUrl?: string;
};

export const FeatureRow = (props: FeatureRowProps) => {
  const { ref, isVisible } = useScrollAnimation(0.15);

  const containerClassName =
    props.variant === "text-content"
      ? "items-start box-border caret-transparent gap-x-6 flex auto-cols-[1fr] grid-cols-[1fr_1fr] grid-rows-[auto] justify-start gap-y-6 w-full md:items-center md:gap-x-20 md:grid md:flex-row md:justify-normal md:gap-y-20 md:w-auto flex-col-reverse flex-wrap md:flex-nowrap"
      : "items-start box-border caret-transparent gap-x-6 flex auto-cols-[1fr] grid-cols-[1fr_1fr] grid-rows-[auto] justify-start gap-y-6 w-full md:items-center md:gap-x-20 md:grid md:flex-row md:justify-normal md:gap-y-20 md:w-auto flex-col";

  const imageVariants = {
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

  const contentVariants = {
    hidden: { opacity: 0, y: 60 },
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

  if (props.variant === "text-content") {
    return (
      <motion.div
        ref={ref}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        className={containerClassName}
      >
        <motion.div variants={contentVariants}>
          <FeatureImage
            variant="text-content"
            title={props.title}
            description={props.description}
          />
        </motion.div>
        <motion.div
          variants={imageVariants}
          className="box-border caret-transparent h-[250px] sm:h-[300px] max-w-none w-full overflow-hidden ml-auto rounded-2xl lg:h-[450px] xl:h-[592px] md:max-w-[656px] md:w-[512px] transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] hover:scale-[1.01]"
        >
          <img
            src={props.imageUrl}
            sizes="(max-width: 1078px) 100vw, 1078px"
            alt={props.imageAlt}
            className="box-border caret-transparent inline-block h-full max-w-full object-cover w-full"
          />
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
      className={containerClassName}
    >
      <motion.div
        variants={imageVariants}
        className="transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] hover:scale-[1.01]"
      >
        <FeatureImage
          variant={props.variant}
          imageUrl={props.imageUrl}
          imageAlt={props.imageAlt}
          imageClassName={props.imageClassName}
        />
      </motion.div>
      <motion.div variants={contentVariants}>
        <FeatureContent
          variant=""
          title={props.title}
          description={props.description}
          dividerUrl={props.dividerUrl}
        />
      </motion.div>
    </motion.div>
  );
};

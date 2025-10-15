import { motion } from "framer-motion";

export const HeroTitle = () => {
  const letterVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.05 + 0.2,
        duration: 0.6,
        ease: [0.19, 1, 0.22, 1]
      }
    })
  };

  const iconVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        delay: 0.1,
        duration: 0.6,
        ease: [0.19, 1, 0.22, 1]
      }
    }
  };

  const letters = ["K", "a", "l", "e", "o"];

  return (
    <div className="items-center box-border caret-transparent flex flex-col justify-start">
      <motion.img
        variants={iconVariants}
        initial="hidden"
        animate="visible"
        src="https://c.animaapp.com/mgpe0w2rjvpxQP/assets/6853ff8bb7215267b2f31695_Kaleo_Icon.svg"
        alt="Kaleo Icon"
        className="box-border caret-transparent h-5 max-w-full w-5 mb-1 sm:h-7 sm:w-7 sm:mb-0 md:-mb-3"
      />
      <h1
        aria-label="Kaleo"
        className="text-[70px] box-border caret-transparent leading-[80px] uppercase sm:text-[100px] sm:leading-[115px] md:text-[140px] md:leading-[161px] lg:text-[180px] lg:leading-[207px] xl:text-[217.6px] xl:leading-[250.24px] tracking-tight"
        style={{ fontFamily: "'Zodiak Variable', 'Georgia', serif", fontWeight: 400 }}
      >
        {letters.map((letter, index) => (
          <motion.span
            key={index}
            custom={index}
            variants={letterVariants}
            initial="hidden"
            animate="visible"
            className="inline-block"
          >
            {letter}
          </motion.span>
        ))}
      </h1>
    </div>
  );
};

import { motion } from "framer-motion";

export const DesktopMenu = () => {
  const menuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.3,
        duration: 0.6,
        ease: [0.6, 0.01, 0.05, 0.95]
      }
    }
  };

  const menuItems = ["Ranch life", "About us", "Events", "Directions", "Houses"];

  return (
    <motion.nav
      variants={menuVariants}
      initial="hidden"
      animate="visible"
      role="navigation"
      className="relative items-center box-border caret-transparent gap-x-4 hidden float-right justify-between min-h-0 min-w-0 gap-y-4 w-full overflow-hidden px-8 rounded-2xl md:flex md:min-h-[auto] md:min-w-[auto] md:overflow-visible md:px-0 md:rounded-none"
    >
      <div className="items-center bg-neutral-900 box-border caret-transparent flex flex-col justify-between min-h-0 min-w-0 w-full overflow-hidden pb-4 rounded-2xl md:bg-transparent md:flex-row md:min-h-[auto] md:min-w-[auto] md:overflow-visible md:pb-0 md:rounded-none">
        <div className="items-center box-border caret-transparent gap-x-8 flex flex-col justify-start min-h-0 min-w-0 gap-y-8 pt-8 pb-6 md:gap-x-4 md:flex-row md:min-h-[auto] md:min-w-[auto] md:gap-y-4 md:py-0">
          <div className="bg-stone-200 box-border caret-transparent hidden h-4 min-h-0 min-w-0 opacity-20 w-px md:block md:min-h-[auto] md:min-w-[auto]"></div>
          {menuItems.map((item, index) => {
            const href = index === 0 ? "#ranch" : index === 1 ? "#about" : index === 2 ? "#events" : index === 3 ? "#features" : "#house";
            const letters = item.split('');
            
            return (
              <a
                key={item}
                href={href}
                className="relative text-stone-200 items-center box-border caret-transparent flex justify-start max-w-full min-h-0 min-w-0 text-nowrap py-2 md:min-h-[auto] md:min-w-[auto] md:text-wrap group cursor-pointer overflow-hidden h-[26px] text-[14px]"
              >
                <span className="relative box-border caret-transparent leading-[20.8px] min-h-0 min-w-0 text-nowrap px-2 md:min-h-[auto] md:min-w-[auto] md:text-wrap font-medium flex">
                  {letters.map((letter, letterIndex) => (
                    <span
                      key={letterIndex}
                      className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-[28px]"
                      style={{
                        transitionDelay: `${letterIndex * 30}ms`
                      }}
                    >
                      {letter === ' ' ? '\u00A0' : letter}
                    </span>
                  ))}
                </span>
                <span className="absolute top-[8px] left-0 box-border caret-transparent leading-[20.8px] text-nowrap px-2 md:text-wrap font-medium flex">
                  {letters.map((letter, letterIndex) => (
                    <span
                      key={letterIndex}
                      className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] translate-y-[20px] group-hover:translate-y-0"
                      style={{
                        transitionDelay: `${letterIndex * 30}ms`
                      }}
                    >
                      {letter === ' ' ? '\u00A0' : letter}
                    </span>
                  ))}
                </span>
              </a>
            );
          })}
        </div>
        <a
          href="/contact"
          className="text-stone-200 items-center bg-neutral-900 box-border caret-transparent gap-x-[11.2px] flex justify-center max-w-full min-h-0 min-w-0 gap-y-[11.2px] px-6 py-3 rounded-[6.4px] md:justify-start md:min-h-[auto] md:min-w-[auto] cursor-pointer group relative transition-transform duration-300 ease-out hover:scale-[1.02]"
        >
          <div className="relative box-border caret-transparent min-h-0 min-w-0 overflow-hidden h-[20.8px] md:min-h-[auto] md:min-w-[auto]">
            <div
              aria-label="Book a Visit"
              className="font-medium box-border caret-transparent transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-full"
            >
              Book a Visit
            </div>
            <div className="absolute top-0 box-border caret-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]">
              <div
                aria-label="Book a Visit"
                className="font-medium box-border caret-transparent"
              >
                Book a Visit
              </div>
            </div>
          </div>
          <img
            src="https://c.animaapp.com/mgpe0w2rjvpxQP/assets/6853ff8bb7215267b2f31695_Kaleo_Icon.svg"
            alt="Kaleo Icon"
            className="box-border caret-transparent hidden h-[12.8px] max-w-full min-h-0 min-w-0 w-[12.8px] md:block md:min-h-[auto] md:min-w-[auto] transition-transform duration-700 ease-linear group-hover:rotate-[360deg]"
          />
        </a>
      </div>
    </motion.nav>
  );
};

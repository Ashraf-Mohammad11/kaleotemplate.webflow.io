import { useEffect, useState } from "react";

export const VideoSection = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('video-section');
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const sectionHeight = section.offsetHeight;
      const windowHeight = window.innerHeight;
      
      // Calculate scroll progress (0 to 1)
      const scrollStart = Math.max(0, -rect.top);
      const scrollRange = sectionHeight - windowHeight;
      const progress = Math.max(0, Math.min(1, scrollStart / scrollRange));
      
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate scale: starts at 0.5, grows to 1
  const scale = 0.5 + (scrollProgress * 0.5);
  
  // Calculate letter animation - each letter FADES IN sequentially (no slide)
  const getLetterOpacity = (index: number, totalLetters: number) => {
    const startProgress = 0.3; // Start showing letters after 30% scroll
    const letterDuration = 0.25 / totalLetters; // Spread across 25% of scroll
    const letterStart = startProgress + (index * letterDuration);
    const letterEnd = letterStart + letterDuration;
    
    if (scrollProgress < letterStart) return 0;
    if (scrollProgress > letterEnd) return 1;
    
    // Smooth fade-in
    const progress = (scrollProgress - letterStart) / letterDuration;
    return progress;
  };
  
  // Calculate button fade-in and slide up - starts at same time as last letter (60% scroll)
  const buttonOpacity = scrollProgress < 0.6 ? 0 : Math.min(1, (scrollProgress - 0.6) * 2.5);
  const buttonTranslateY = scrollProgress < 0.6 ? 40 : 40 - (Math.min(1, (scrollProgress - 0.6) * 2.5) * 40);

  const letters = ['B', 'R', 'E', 'A', 'T', 'H'];

  return (
    <section id="video-section" className="text-stone-200 box-border caret-transparent px-2 sm:px-4">
      <div className="relative box-border caret-transparent h-[2500px] sm:h-[3000px] lg:h-[3500px] w-full">
        <div className="sticky box-border caret-transparent flex h-screen top-0 items-center justify-center p-4">
          <div
            className="relative items-center bg-neutral-900 box-border caret-transparent flex justify-center w-full h-full overflow-hidden rounded-3xl"
            style={{
              transform: `scale(${scale})`,
              willChange: 'transform',
              transition: 'none'
            }}
          >
            <div className="absolute inset-0 flex items-center justify-center z-[4] px-4">
              <div className="flex flex-col items-center justify-center gap-y-6 text-center">
                <h3 className="text-[40px] box-border caret-transparent leading-[48px] uppercase font-zodiak_variable sm:text-[52.5px] sm:leading-[63px] lg:text-[80px] lg:leading-[96px] xl:text-[115.2px] xl:leading-[138.24px]">
                  {letters.map((letter, index) => (
                    <span
                      key={index}
                      className="inline-block"
                      style={{
                        opacity: getLetterOpacity(index, letters.length),
                        willChange: 'opacity',
                        transition: 'none'
                      }}
                    >
                      {letter}
                    </span>
                  ))}
                </h3>
                <a
                  href="/contact"
                  className="text-stone-200 items-center bg-neutral-900 box-border caret-transparent gap-x-[11.2px] flex justify-start max-w-full gap-y-[11.2px] px-6 py-3 rounded-[6.4px] cursor-pointer group transition-transform duration-300 ease-out hover:scale-[1.02]"
                  style={{
                    opacity: buttonOpacity,
                    transform: `translateY(${buttonTranslateY}px)`,
                    willChange: 'opacity, transform',
                    transition: 'none',
                    pointerEvents: buttonOpacity === 0 ? 'none' : 'auto'
                  }}
                >
                  <div className="relative box-border caret-transparent overflow-hidden h-[20.8px]">
                    <div
                      aria-label="Book a Visit"
                      className="font-medium box-border caret-transparent transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-full"
                    >
                      Book a Visit
                    </div>
                    <div
                      className="absolute top-0 box-border caret-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]"
                    >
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
                    className="box-border caret-transparent h-[12.8px] max-w-full w-[12.8px] transition-transform duration-700 ease-linear group-hover:rotate-[360deg]"
                  />
                </a>
              </div>
            </div>
            <div className="absolute text-white box-border caret-transparent h-full w-full z-[1] overflow-hidden rounded-3xl inset-[0%]">
              <video
                autoPlay
                loop
                muted
                playsInline
                loading="lazy"
                preload="metadata"
                className="absolute bg-[url('https://cdn.prod.website-files.com/685077c466f113761c6d796b%2F68563cdf2463f3f3ee621fdf_breath-banner-compress-poster-00001.jpg')] bg-cover box-border caret-transparent h-full object-cover w-full z-[-100] bg-center m-auto -inset-full"
              >
                <source
                  src="https://cdn.prod.website-files.com/685077c466f113761c6d796b/68563cdf2463f3f3ee621fdf_breath-banner-compress-transcode.mp4"
                  className="text-black box-border caret-transparent leading-[normal] font-times_new_roman"
                />
                <source
                  src="https://cdn.prod.website-files.com/685077c466f113761c6d796b/68563cdf2463f3f3ee621fdf_breath-banner-compress-transcode.webm"
                  className="text-black box-border caret-transparent leading-[normal] font-times_new_roman"
                />
              </video>
              <div className="absolute bg-[radial-gradient(circle,rgba(23,20,17,0)_20%,rgba(0,0,0,0.73))] box-border caret-transparent h-full w-full z-[2] inset-[0%]"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

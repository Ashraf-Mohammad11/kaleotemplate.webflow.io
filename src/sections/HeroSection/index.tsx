import { HeroContent } from "@/sections/HeroSection/components/HeroContent";
import { useEffect, useState } from "react";

export const HeroSection = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.getElementById('hero-section');
      if (!heroSection) return;

      const rect = heroSection.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate scroll progress when scrolling past hero
      if (rect.top < 0) {
        const progress = Math.max(0, Math.min(1, Math.abs(rect.top) / (windowHeight * 0.5)));
        setScrollProgress(progress);
      } else {
        setScrollProgress(0);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scale: 1 to 0.94
  const scale = 1 - (scrollProgress * 0.06);
  
  // Border radius: 0 to 32px
  const borderRadius = scrollProgress * 32;

  return (
    <div id="hero-section" className="relative text-stone-200 box-border caret-transparent min-h-[100svh]">
      <div className="box-border caret-transparent px-4 md:px-10">
        <div className="box-border caret-transparent max-w-[337.5px] w-full mx-auto md:max-w-6xl">
          <HeroContent />
        </div>
      </div>
      <div 
        className="absolute box-border caret-transparent h-full w-full z-[1] overflow-hidden p-2 sm:p-4 inset-[0%]"
        style={{
          transform: `scale(${scale})`,
          borderRadius: `${borderRadius}px`,
          willChange: 'transform',
          transition: 'none'
        }}
      >
        <div className="relative text-white box-border caret-transparent h-full w-full z-[2] overflow-hidden rounded-xl sm:rounded-2xl">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="absolute bg-[url('https://cdn.prod.website-files.com/685077c466f113761c6d796b%2F6853faef5001118df686eef0_Hero%20video_Compressed-poster-00001.jpg')] bg-cover box-border caret-transparent h-full object-cover w-full z-[-100] bg-center m-auto -inset-full"
          >
            <source
              src="https://cdn.prod.website-files.com/685077c466f113761c6d796b/6853faef5001118df686eef0_Hero video_Compressed-transcode.mp4"
              type="video/mp4"
              className="text-black box-border caret-transparent leading-[normal] font-times_new_roman"
            />
            <source
              src="https://cdn.prod.website-files.com/685077c466f113761c6d796b/6853faef5001118df686eef0_Hero video_Compressed-transcode.webm"
              type="video/webm"
              className="text-black box-border caret-transparent leading-[normal] font-times_new_roman"
            />
          </video>
          <div className="absolute bg-[radial-gradient(circle,rgba(23,20,17,0)_73%,rgba(0,0,0,0.73))] box-border caret-transparent h-full opacity-[0.46] w-full z-[2] inset-[0%]"></div>
        </div>
      </div>
    </div>
  );
};

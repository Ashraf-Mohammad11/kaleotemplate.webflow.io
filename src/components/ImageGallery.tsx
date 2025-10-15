import { useEffect, useState } from "react";

export const ImageGallery = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('what-lives-here-section');
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const sectionHeight = section.offsetHeight;
      const windowHeight = window.innerHeight;
      
      const scrollStart = Math.max(0, -rect.top);
      const scrollRange = sectionHeight - windowHeight;
      const progress = Math.max(0, Math.min(1, scrollStart / scrollRange));
      
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getImageTransform = (index: number) => {
    // Each image animates sequentially - no overlap
    const segmentSize = 1 / 3; // Each takes exactly 33.33% of scroll
    const segmentStart = index * segmentSize;
    const segmentEnd = segmentStart + segmentSize;
    
    let progress = 0;
    if (scrollProgress >= segmentStart && scrollProgress < segmentEnd) {
      progress = (scrollProgress - segmentStart) / segmentSize;
    } else if (scrollProgress >= segmentEnd) {
      progress = 1;
    }
    
    // Smooth easing
    const eased = progress < 0.5 
      ? 2 * progress * progress 
      : 1 - Math.pow(-2 * progress + 2, 2) / 2;
    
    // Move from 400px below to 0
    const translateY = 400 * (1 - eased);
    
    return { translateY };
  };

  const images = [
    {
      src: "https://c.animaapp.com/mgpe0w2rjvpxQP/assets/685451385988633b2abbdd85_photo1.jpg",
      rotation: 5,
    },
    {
      src: "https://c.animaapp.com/mgpe0w2rjvpxQP/assets/68545138286f04f1973ee597_photo2.jpg",
      rotation: -5,
    },
    {
      src: "https://c.animaapp.com/mgpe0w2rjvpxQP/assets/68545138cbdd621a144328f0_photo3.jpg",
      rotation: 5,
    }
  ];

  return (
    <div className="relative box-border caret-transparent h-[140px] w-[240px] sm:h-[180px] sm:w-[320px] md:h-[240px] md:w-[420px] lg:h-[300px] lg:w-[520px] xl:h-[350px] xl:w-[600px]">
      {images.map((image, index) => {
        const { translateY } = getImageTransform(index);
        
        return (
          <div
            key={index}
            className="absolute box-border caret-transparent h-full w-full overflow-hidden rounded-xl sm:rounded-2xl inset-[0%]"
            style={{
              transform: `rotate(${image.rotation}deg) translateY(${translateY}px)`,
              willChange: 'transform',
              transformOrigin: 'center center'
            }}
          >
            <img
              src={image.src}
              sizes="100vw"
              alt="Ranch Photo"
              className="box-border caret-transparent inline-block h-full max-w-full object-cover w-full"
            />
          </div>
        );
      })}
    </div>
  );
};

import { useState } from "react";
import { Menu, X } from "lucide-react";

export const MobileMenuButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        aria-label="menu"
        onClick={() => setIsOpen(!isOpen)}
        className="relative text-stone-200 box-border caret-transparent flex items-center justify-center p-2 md:hidden z-[10000]"
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed top-0 left-0 w-full h-screen bg-neutral-900 z-[9998] transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <nav className="flex flex-col items-center justify-center h-full gap-8 px-8">
          {["Ranch life", "About us", "Events", "Directions", "Houses"].map((item, index) => {
            const href = index === 0 ? "#ranch" : index === 1 ? "#about" : index === 2 ? "#events" : index === 3 ? "#features" : "#house";
            return (
              <a
                key={item}
                href={href}
                onClick={() => setIsOpen(false)}
                className="text-stone-200 text-2xl font-medium transition-opacity duration-300 hover:opacity-70"
              >
                {item}
              </a>
            );
          })}
          <a
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="text-stone-200 items-center bg-neutral-800 box-border caret-transparent gap-x-3 flex justify-center px-8 py-4 rounded-lg mt-8 transition-transform duration-300 hover:scale-105"
          >
            <span className="font-medium">Book a Visit</span>
            <img
              src="https://c.animaapp.com/mgpe0w2rjvpxQP/assets/6853ff8bb7215267b2f31695_Kaleo_Icon.svg"
              alt="Kaleo Icon"
              className="h-4 w-4"
            />
          </a>
        </nav>
      </div>
    </>
  );
};

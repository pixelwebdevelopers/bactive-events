"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface HeroSlide {
  id: string;
  desktopSrc: string;
  mobileSrc: string;
  alt: string;
  headline: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "crowd",
    desktopSrc: "/images/events/IMG_2778.JPG.webp",
    mobileSrc: "/images/events/IMG_3219.JPG.webp",
    alt: "B Active Event Management marshals and field crew on site in Abu Dhabi",
    headline: "Precision In Every Movement",
  },
  {
    id: "exhibition",
    desktopSrc: "/images/events/IMG_7192.JPG.webp",
    mobileSrc: "/images/events/IMG_7441.JPG.webp",
    alt: "B Active crew managing exhibition and traffic operations in Abu Dhabi",
    headline: "Zero Friction From Gate To Curb",
  },
  {
    id: "operations",
    desktopSrc: "/images/events/IMG_6243.JPG.webp",
    mobileSrc: "/images/events/IMG_6581.JPG.webp",
    alt: "B Active event staffing and guest hospitality unit in action",
    headline: "Commanding Every Crowd Artery",
  },
  {
    id: "route",
    desktopSrc: "/images/events/IMG_7998.JPG.webp",
    mobileSrc: "/images/events/IMG_8345.JPG.webp",
    alt: "B Active route controllers and VIP arrival specialists",
    headline: "White-Glove Arrival Hospitality",
  },
];

const SLIDE_DURATION_MS = 5000;

export function HeroSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      className="relative h-screen min-h-[640px] flex items-end pb-14 sm:pb-20 overflow-hidden bg-[#09090B]"
      aria-label="B Active Event Management Showcase"
    >
      {/* Full-Color Responsive Slideshow Stage (Landscape on Desktop, Portrait on Mobile) */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={currentSlide.id}
            initial={{
              clipPath: "inset(0 0 0 100%)",
              scale: 1.06,
            }}
            animate={{
              clipPath: "inset(0 0 0 0%)",
              scale: 1.0,
            }}
            exit={{
              clipPath: "inset(0 100% 0 0)",
            }}
            transition={{
              clipPath: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
              scale: { duration: 5.5, ease: "easeOut" },
            }}
            className="absolute inset-0"
          >
            <picture className="block w-full h-full">
              <source media="(max-width: 767px)" srcSet={currentSlide.mobileSrc} />
              <img
                src={currentSlide.desktopSrc}
                alt={currentSlide.alt}
                className="w-full h-full object-cover object-center"
              />
            </picture>
          </motion.div>
        </AnimatePresence>

        {/* Subtle bottom scrim solely for white heading legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/25 pointer-events-none" />
      </div>

      {/* Heading Only */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12">
        <AnimatePresence mode="wait">
          <motion.h1
            key={currentSlide.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-6xl sm:text-8xl lg:text-[7.5rem] font-extrabold uppercase tracking-[-0.025em] leading-[0.88] text-white max-w-5xl"
          >
            {currentSlide.headline}
          </motion.h1>
        </AnimatePresence>
      </div>
    </section>
  );
}

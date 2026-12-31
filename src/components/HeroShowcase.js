"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const HERO_SLIDES = [
  {
    image: "/images/bridal-saree-pavilion.jpg",
    alt: "Indian bride in crimson and gold lehenga with bridesmaids celebrating together",
    credit: "Weddings & Cultural Celebrations · Chennai",
  },
  {
    image: "/images/live-band-entertainment.jpg",
    alt: "Live ceremonial brass band and percussionists performing at an opulent event",
    credit: "Live Bands, Music & Entertainment · Chennai",
  },
  {
    image: "/images/catering-buffet.jpg",
    alt: "Luxury curated catering buffet and live culinary hospitality display",
    credit: "Catering, Live Stations & Hospitality · Chennai",
  },
  {
    image: "/images/photobooth-keepsake-box.jpg",
    alt: "Curated photo-booth prints and heirloom event keepsake box",
    credit: "Photo-Booths, Games & Keepsakes · Chennai",
  },
];

export default function HeroShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);

  const current = HERO_SLIDES[activeIndex];

  return (
    <section
      className="relative min-h-[92vh] sm:min-h-screen flex items-end pb-12 sm:pb-20 pt-28 sm:pt-32 px-5 sm:px-10 lg:px-14 overflow-hidden bg-[#081C19]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Native HD Photography Stack */}
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={slide.image}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
              isActive ? "opacity-100 z-0" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={idx === 0}
              unoptimized
              sizes="100vw"
              className={`object-cover object-center transition-transform duration-[6000ms] ease-out ${
                isActive ? "scale-[1.03]" : "scale-100"
              }`}
            />
          </div>
        );
      })}

      {/* Dual Directional Scrim for Effortless Text Legibility + Clear Upper Photo */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(6, 22, 19, 0.92) 0%, rgba(6, 22, 19, 0.56) 36%, rgba(6, 22, 19, 0.14) 68%, rgba(6, 22, 19, 0.32) 100%)",
        }}
      />
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(6, 22, 19, 0.65) 0%, rgba(6, 22, 19, 0.25) 48%, transparent 80%)",
        }}
      />

      {/* Foreground Content: Vision Statement Left, Right-Hand High-Contrast Buttons Right */}
      <div className="relative z-20 max-w-[1360px] mx-auto w-full flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-12">
        <div className="max-w-2xl">
          <span className="eyebrow font-editorial text-[#E6C78B] block mb-4 text-shadow-hero">
            Our Vision Statement · Opulent Event Planners
          </span>

          <h1 className="font-hero text-4xl sm:text-5xl lg:text-[62px] text-[#F7F4ED] leading-[1.08] font-medium text-shadow-hero">
            To create no two events in the{" "}
            <span className="italic text-[#E6C78B]">same way.</span>
          </h1>

          <p className="font-hero italic mt-5 text-xl sm:text-2xl text-[#F7F4ED]/95 leading-relaxed max-w-xl font-normal text-shadow-hero">
            To curate each Event that shares its own story and meaning.
          </p>

          <div className="font-editorial mt-5 text-xs sm:text-sm uppercase tracking-[0.3em] text-[#E6C78B] text-shadow-hero">
            Create. Curate. Ornate.
          </div>
        </div>

        {/* Right-Aligned Editorial Portfolio Trigger (Borderless + Gold Arrow Medallion) */}
        <div className="flex flex-col items-end gap-5 shrink-0">
          <Link
            href="/portfolio"
            className="group inline-flex items-center gap-4 py-1 text-[#F7F4ED] hover:text-[#E6C78B] transition-colors"
          >
            <span className="relative text-sm sm:text-[15px] uppercase tracking-[0.22em] font-semibold text-shadow-hero">
              Browse Portfolio
              <span className="block h-[1px] bg-[#E6C78B] mt-1 origin-left scale-x-50 group-hover:scale-x-100 transition-transform duration-300" />
            </span>
            <span
              aria-hidden="true"
              className="w-12 h-12 rounded-full bg-gradient-to-br from-[#F5E1B3] via-[#E0BA6F] to-[#C99E4E] text-[#071A17] shadow-[0_8px_24px_rgba(5,18,16,0.45)] flex items-center justify-center text-lg font-bold transition-transform duration-300 group-hover:scale-105 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>

          {/* Credit & Hairline Slide Bars */}
          <div className="flex items-center justify-between sm:justify-end gap-4">
            <span className="text-xs text-[#F7F4ED]/85 text-shadow-card">
              {current.credit}
            </span>
            <div className="flex items-center gap-2 shrink-0">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.image}
                  type="button"
                  aria-label={`View slide ${idx + 1}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-[2.5px] transition-all cursor-pointer ${
                    idx === activeIndex
                      ? "w-9 bg-[#E6C78B]"
                      : "w-4 bg-[#F7F4ED]/45 hover:bg-[#E6C78B]/80"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/data/portfolioData";

const HERO_SLIDES = [
  {
    image: "/images/floral-stage-aisle.jpg",
    alt: "Opulent Event Planners architectural white floral wedding stage and illuminated aisle",
    eyebrow: "Opulent Event Planners · Chennai, India",
    headline: "We Plan,",
    highlight: "You Shine.",
    caption:
      "Weddings, Social Events, Corporate Events, PR Events & Workshops crafted with timeless beauty.",
    credit: "The Ivory Botanical Pavilion · Chennai",
  },
  {
    image: "/images/royal-evening-pavilion.jpg",
    alt: "Illuminated outdoor wedding pavilion with gold damask drapery and chandeliers",
    eyebrow: "End-to-End Onground Execution",
    headline: "Celebrations",
    highlight: "Under The Stars.",
    caption:
      "Venues, decorators, live bands, accommodations, and logistics — orchestrated by one dedicated team.",
    credit: "Gilded Damask Evening Pavilion · Chennai",
  },
  {
    image: "/images/bridal-saree-pavilion.jpg",
    alt: "Indian bride in crimson and gold lehenga with bridesmaids in rose silk sarees",
    eyebrow: "Weddings & Bridal Storytelling",
    headline: "Tradition Meets",
    highlight: "Timeless Grace.",
    caption:
      "From venue scouting, mood boards, and florists to photographers, make-up artists, and keepsakes.",
    credit: "Crimson & Rose Bridal Court · Chennai",
  },
  {
    image: "/images/chandelier-draping.jpg",
    alt: "Bespoke silk ceiling draping and tiered crystal chandeliers",
    eyebrow: "Architectural Decor & Lighting",
    headline: "Spaces Made",
    highlight: "Unforgettable.",
    caption:
      "Billowing ceiling drapery, crystal chandeliers, and curated dining experiences designed to awe.",
    credit: "Celestial Slate & Crystal Canopy · Chennai",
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
      className="relative min-h-screen flex items-end pb-14 sm:pb-20 pt-32 px-6 sm:px-10 lg:px-14 overflow-hidden bg-[#081C19]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Crystal-Clear Full-Bleed Photography Stack */}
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

      {/* Focused Bottom-Left Vignette ONLY — Keeps Upper & Right Photo Crystal Clear */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(8, 28, 25, 0.84) 0%, rgba(8, 28, 25, 0.36) 38%, rgba(8, 28, 25, 0.04) 72%, rgba(8, 28, 25, 0.12) 100%)",
        }}
      />
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(8, 28, 25, 0.72) 0%, rgba(8, 28, 25, 0.28) 42%, transparent 72%)",
        }}
      />

      {/* Editorial Foreground */}
      <div className="relative z-20 max-w-[1360px] mx-auto w-full flex flex-col lg:flex-row lg:items-end justify-between gap-10">
        <div className="max-w-2xl">
          <span className="eyebrow text-[#DFC18A] block mb-3 drop-shadow-sm">
            {current.eyebrow}
          </span>

          <h1 className="text-5xl sm:text-7xl lg:text-[84px] text-[#F7F4ED] leading-[1.02] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
            {current.headline}{" "}
            <span className="text-[#DFC18A]">{current.highlight}</span>
          </h1>

          <p className="mt-5 text-2xl sm:text-3xl text-[#F7F4ED]/95 leading-snug max-w-xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]">
            {current.caption}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-8">
            <Link
              href="/portfolio"
              className="group inline-flex items-stretch bg-[#0B211E]/75 backdrop-blur-md border-b-2 border-[#DFC18A] text-[#F7F4ED] hover:bg-[#102B27] transition-all duration-300"
            >
              <span className="px-7 py-3.5 text-lg tracking-[0.12em] uppercase font-medium group-hover:text-[#DFC18A] transition-colors">
                Explore The Gallery
              </span>
              <span
                aria-hidden="true"
                className="w-12 bg-[#DFC18A] text-[#102B27] flex items-center justify-center text-lg font-semibold transition-all duration-300 group-hover:w-14 group-hover:bg-[#F7F4ED]"
              >
                →
              </span>
            </Link>

            <Link
              href="#consultation"
              className="group inline-flex items-center gap-2.5 pb-1.5 border-b border-[#DFC18A]/60 hover:border-[#DFC18A] text-[#F7F4ED] hover:text-[#DFC18A] text-lg tracking-[0.12em] uppercase transition-colors"
            >
              <span>Enquire Now</span>
              <span
                aria-hidden="true"
                className="text-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </Link>
          </div>
        </div>

        {/* Right Minimal Featured Credit & Hairline Slide Bars */}
        <div className="flex flex-col items-start lg:items-end gap-3 shrink-0">
          <div className="text-right hidden sm:block">
            <span className="block text-sm uppercase tracking-[0.16em] text-[#DFC18A]">
              Featured Frame
            </span>
            <p className="text-xl text-[#F7F4ED]/90 mt-0.5">{current.credit}</p>
          </div>

          {/* Hairline Slide Bars */}
          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.image}
                type="button"
                aria-label={`View slide ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-[2px] transition-all cursor-pointer ${
                  idx === activeIndex
                    ? "w-10 bg-[#DFC18A]"
                    : "w-5 bg-[#F7F4ED]/40 hover:bg-[#DFC18A]/70"
                }`}
              />
            ))}
          </div>

          <div className="text-xs uppercase tracking-[0.18em] text-[#F7F4ED]/70 hidden lg:block">
            {BRAND.specialties.join(" · ")}
          </div>
        </div>
      </div>
    </section>
  );
}

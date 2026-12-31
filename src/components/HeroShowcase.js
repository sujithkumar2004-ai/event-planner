"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/data/portfolioData";

const HERO_SLIDES = [
  {
    image: "/images/corporate-pr-gala.jpg",
    alt: "DJ stage lighting, concert production, and PR gala by Opulent Event Planners",
    credit: "DJ Nights, Stage Lighting & PR Galas · Chennai",
  },
  {
    image: "/images/live-band-entertainment.jpg",
    alt: "Live band, music, and high-energy celebration entertainment",
    credit: "Live Bands, Music & Entertainment · Chennai",
  },
  {
    image: "/images/dj-02.jpg",
    alt: "Large-scale corporate trade expo and custom brand showcase",
    credit: "Corporate Trade Expos & Brand Launches · Chennai",
  },
  {
    image: "/images/dj-11.jpg",
    alt: "Grand chandelier executive conference and corporate workshop hall",
    credit: "Executive Conferences & Workshops · Chennai",
  },
  {
    image: "/images/dj-15.jpg",
    alt: "White-glove luxury catering and plated culinary hospitality",
    credit: "White-Glove Catering & Culinary Craft · Chennai",
  },
  {
    image: "/images/milestone-eighteen.jpg",
    alt: "Gilded marquee lounge for social events and milestone birthdays",
    credit: "Social Events, Birthdays & Milestones · Chennai",
  },
  {
    image: "/images/royal-evening-pavilion.jpg",
    alt: "Gilded evening wedding pavilion and floral ceremony architecture",
    credit: "Grand Weddings & Evening Pavilions · Chennai",
  },
  {
    image: "/images/dj-09.jpg",
    alt: "Grand ballroom banquet reception and luxury table styling",
    credit: "Grand Ballroom Banquets & Receptions · Chennai",
  },
];

export default function HeroShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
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
            Our Vision Statement
          </span>

          <h1 className="text-4xl sm:text-6xl lg:text-[66px] text-[#F7F4ED] leading-[1.08] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
            To create no two events in the{" "}
            <span className="text-[#DFC18A]">same way.</span>
          </h1>

          <p className="mt-5 text-xl sm:text-2xl text-[#F7F4ED]/95 leading-snug max-w-xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]">
            To curate each Event that shares its own story and meaning.
          </p>

          <div className="mt-4 text-sm sm:text-base uppercase tracking-[0.26em] text-[#DFC18A] drop-shadow-sm">
            Create. Curate. Ornate.
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-8">
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-2.5 pb-1.5 border-b border-[#DFC18A]/70 hover:border-[#DFC18A] text-[#F7F4ED] hover:text-[#DFC18A] text-lg tracking-[0.14em] uppercase transition-colors"
            >
              <span>Explore The Gallery</span>
              <span
                aria-hidden="true"
                className="text-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </Link>
          </div>
        </div>

        {/* Right Editorial Promise, Featured Credit & Hairline Slide Bars */}
        <div className="flex flex-col items-start lg:items-end gap-4 shrink-0 max-w-md lg:text-right">
          <div className="border-l-2 lg:border-l-0 lg:border-r-2 border-[#DFC18A]/80 pl-4 lg:pl-0 lg:pr-4">
            <p className="text-xl sm:text-2xl text-[#F7F4ED] leading-snug drop-shadow-[0_2px_14px_rgba(0,0,0,0.55)]">
              Chennai’s one stop shop for all your Event Needs!
            </p>
            <p className="text-base sm:text-lg text-[#DFC18A] mt-1 tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
              End to End Event Planning Solutions!
            </p>
          </div>

          <div className="hidden sm:block pt-1">
            <span className="block text-xs uppercase tracking-[0.18em] text-[#DFC18A]/90 drop-shadow-sm">
              Featured Frame
            </span>
            <p className="text-lg text-[#F7F4ED]/90 mt-0.5 drop-shadow-sm">
              {current.credit}
            </p>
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

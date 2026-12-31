"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import SplitReveal from "@/components/SplitReveal";
import { BRAND } from "@/data/portfolioData";

const HERO_SLIDES = [
  {
    image: "/images/floral-stage-aisle.jpg",
    alt: "Opulent Event Planners architectural white floral wedding stage and lush green aisle",
    credit: "The Ivory Botanical Pavilion · Chennai",
  },
  {
    image: "/images/corporate-pr-gala.jpg",
    alt: "DJ stage lighting, concert production, and PR gala by Opulent Event Planners",
    credit: "DJ Nights, Stage Lighting & PR Galas · Chennai",
  },
  {
    image: "/images/royal-evening-pavilion.jpg",
    alt: "Illuminated outdoor wedding pavilion with gold damask drapery and chandeliers",
    credit: "Gilded Damask Evening Pavilion · Chennai",
  },
  {
    image: "/images/live-band-entertainment.jpg",
    alt: "Live band, music, and high-energy celebration entertainment",
    credit: "Live Bands, Music & Entertainment · Chennai",
  },
  {
    image: "/images/bridal-saree-pavilion.jpg",
    alt: "Indian bride in crimson and gold lehenga with bridesmaids in rose silk sarees",
    credit: "Crimson & Rose Bridal Court · Chennai",
  },
  {
    image: "/images/dj-02.jpg",
    alt: "Large-scale corporate trade expo and custom brand showcase",
    credit: "Corporate Trade Expos & Brand Launches · Chennai",
  },
  {
    image: "/images/chandelier-draping.jpg",
    alt: "Bespoke silk ceiling draping and tiered crystal chandeliers",
    credit: "Celestial Slate & Crystal Canopy · Chennai",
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
    image: "/images/dj-09.jpg",
    alt: "Grand ballroom banquet reception and luxury table styling",
    credit: "Grand Ballroom Banquets & Receptions · Chennai",
  },
];

export default function HeroShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);

  const goPrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearTimeout(timer);
  }, [activeIndex]);

  const current = HERO_SLIDES[activeIndex];

  return (
    <section className="relative min-h-[500px] sm:min-h-[600px] lg:min-h-[100svh] flex items-end bg-[#081C19] overflow-hidden">
      {/* Full-Bleed Responsive Photography Stack on ALL Screen Sizes */}
      <div className="absolute inset-0 overflow-hidden bg-[#081C19]">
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
                className={`object-cover object-[center_65%] lg:object-center transition-transform duration-[6000ms] ease-out ${
                  isActive ? "scale-[1.03]" : "scale-100"
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* Responsive Editorial Vignette — Keeps Upper Photo Bright & Text Crisp on All Screens */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(8, 28, 25, 0.9) 0%, rgba(8, 28, 25, 0.56) 44%, rgba(8, 28, 25, 0.14) 76%, rgba(8, 28, 25, 0.28) 100%)",
        }}
      />
      <div
        className="hidden lg:block absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(8, 28, 25, 0.68) 0%, rgba(8, 28, 25, 0.24) 42%, transparent 72%)",
        }}
      />

      {/* Editorial Foreground — Overlaid on Top of Image on Mobile, Tablet & Desktop */}
      <div className="relative z-20 w-full px-5 sm:px-10 lg:px-14 pt-24 pb-7 sm:pt-32 sm:pb-14 lg:pb-20">
        <div className="max-w-[1360px] mx-auto w-full flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-7 lg:gap-10">
        <div className="max-w-2xl animate-hero-fade">
          <span className="eyebrow text-[#DFC18A] block mb-2 sm:mb-3 drop-shadow-sm">
            Our Vision Statement
          </span>

          <SplitReveal
            as="h1"
            immediate
            baseDelay={950}
            stagger={75}
            text="To create no two events in the"
            highlight="same way."
            className="text-[clamp(26px,7.2vw,72px)] text-[#F7F4ED] leading-[1.06] sm:leading-[1.04] tracking-[-0.02em] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]"
          />

          <p className="mt-3 sm:mt-5 text-[14px] sm:text-[16px] leading-[1.65] sm:leading-[1.8] text-[#F1EEE7] max-w-[560px] drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]">
            To curate each Event that shares its own story and meaning.
          </p>

          <div className="mt-2.5 sm:mt-4 text-[10px] sm:text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.26em] text-[#DFC18A] drop-shadow-sm">
            Create. Curate. Ornate.
          </div>

          <div className="mt-4 sm:mt-9 flex flex-wrap items-center gap-6 sm:gap-8">
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-2.5 pb-1.5 sm:pb-2 border-b border-[#DFC18A]/70 hover:border-[#DFC18A] text-[#F7F4ED] hover:text-[#DFC18A] text-[11px] tracking-[0.18em] uppercase transition-colors"
            >
              <span>Explore The Gallery</span>
              <span
                aria-hidden="true"
                className="text-xs transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </Link>
          </div>
        </div>

        {/* Right Editorial Promise, Featured Credit & Single Scroller */}
        <div className="flex flex-col items-start lg:items-end gap-2.5 sm:gap-4 shrink-0 w-full lg:w-auto max-w-md lg:text-right animate-hero-fade-delay">
          <div className="border-l-2 lg:border-l-0 lg:border-r-2 border-[#DFC18A]/80 pl-3 lg:pl-0 lg:pr-4">
            <p className="font-editorial text-[16px] sm:text-[22px] text-[#F7F4ED] leading-[1.3] drop-shadow-[0_2px_14px_rgba(0,0,0,0.55)]">
              Chennai’s one stop shop for all your Event Needs!
            </p>
            <p className="text-[11px] sm:text-[13px] text-[#DFC18A] mt-0.5 sm:mt-1 tracking-[0.06em] drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
              End to End Event Planning Solutions!
            </p>
          </div>

          <div className="flex items-center justify-between lg:flex-col lg:items-end gap-3 w-full lg:w-auto pt-0.5">
            <div className="overflow-hidden">
              <span className="block text-[9px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#DFC18A]/90 drop-shadow-sm">
                Featured Frame
              </span>
              <p
                key={current.image}
                className="animate-credit-reveal font-editorial text-[13px] sm:text-[16px] text-[#F7F4ED]/90 mt-0.5 drop-shadow-sm"
              >
                {current.credit}
              </p>
            </div>

            {/* Single Clean Prev / Next Scroller Control */}
            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="w-9 h-9 inline-flex items-center justify-center border border-[#DFC18A]/55 bg-[#081C19]/55 hover:bg-[#DFC18A] text-[#F7F4ED] hover:text-[#102B27] transition-colors cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            <span className="text-[11px] tracking-[0.2em] text-[#F7F4ED]/90 tabular-nums min-w-[56px] text-center">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(HERO_SLIDES.length).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="w-8 h-8 sm:w-9 sm:h-9 inline-flex items-center justify-center border border-[#DFC18A]/55 bg-[#081C19]/55 hover:bg-[#DFC18A] text-[#F7F4ED] hover:text-[#102B27] transition-colors cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
            </div>
          </div>

          <div className="text-xs uppercase tracking-[0.18em] text-[#F7F4ED]/70 hidden lg:block">
            {BRAND.specialties.join(" · ")}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SplitReveal from "@/components/SplitReveal";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
} from "@/data/portfolioData";

export default function PortfolioGallery({
  showControls = true,
  initialCategory = "All Celebrations",
  maxItems = null,
  heading = "Celebrations",
}) {
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [selectedIndex, setSelectedIndex] = useState(null);

  const filteredItems = useMemo(() => {
    let list = PORTFOLIO_ITEMS;
    if (activeCategory !== "All Celebrations") {
      list = list.filter((item) => item.category === activeCategory);
    }
    if (maxItems) {
      return list.slice(0, maxItems);
    }
    return list;
  }, [activeCategory, maxItems]);

  const activeItem =
    selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, filteredItems.length]);

  return (
    <div>
      {/* Editorial Header Row: Title Left + Album Count Right */}
      <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-white/10">
        <SplitReveal
          as="h2"
          text={heading}
          className="text-3xl sm:text-4xl text-[#F7F4ED]"
        />
        <span className="text-[11px] uppercase tracking-[0.2em] text-[#DFC18A]">
          {filteredItems.length}{" "}
          {filteredItems.length === 1 ? "Album" : "Albums"}
        </span>
      </div>

      {/* Text-Only Editorial Filter Tabs */}
      {showControls && (
        <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-2 py-4 sm:py-5">
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setSelectedIndex(null);
                }}
                className={`py-1.5 text-[11px] sm:text-[12px] uppercase tracking-[0.14em] transition-colors cursor-pointer bg-transparent border-0 ${
                  isActive
                    ? "text-[#DFC18A] font-semibold underline underline-offset-8 decoration-[#DFC18A]"
                    : "text-[#F7F4ED]/75 hover:text-[#DFC18A]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      {/* Seamless Edge-to-Edge Editorial Magazine Collage Grid (Zero Gap Between Photos) */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-0">
        {filteredItems.map((item, idx) => {
          const editorialAspects = [
            "aspect-[4/5]",
            "aspect-[4/3]",
            "aspect-[1/1]",
            "aspect-[16/10]",
            "aspect-[3/4]",
            "aspect-[3/2]",
            "aspect-[5/6]",
            "aspect-[4/3]",
          ];
          const aspectClass = editorialAspects[idx % editorialAspects.length];

          return (
            <Reveal
              key={item.id}
              variant="clip"
              delay={(idx % 3) * 90}
              className="m-0 break-inside-avoid"
            >
              <article
                onClick={() => setSelectedIndex(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedIndex(idx);
                  }
                }}
                className={`group relative ${aspectClass} overflow-hidden bg-[#183631] cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#DFC18A]`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />

                {/* Bottom-Up Deep Forest Scrim */}
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-500 group-hover:opacity-90"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(8, 28, 25, 0.92) 0%, rgba(8, 28, 25, 0.38) 38%, transparent 68%)",
                  }}
                />

                {/* Flush Bottom Caption: Gold Eyebrow + White Editorial Title */}
                <div className="absolute inset-x-0 bottom-0 px-4 sm:px-5 pb-4 sm:pb-5 pt-8 sm:pt-10 transition-transform duration-500 ease-out group-hover:-translate-y-1">
                  <span className="block text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#DFC18A] mb-1">
                    {item.category}
                  </span>
                  <h3 className="text-[20px] sm:text-[23px] leading-tight text-[#F7F4ED] group-hover:underline underline-offset-4 decoration-[#DFC18A]/80">
                    {item.title}
                  </h3>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      {/* Sharp Architectural Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-[100] bg-[#081C19]/92 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-8"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="animate-modal-in relative w-full max-w-5xl max-h-[94dvh] overflow-y-auto bg-[#F7F4ED] text-[#20332F] border border-[#DFC18A]/40 grid grid-cols-1 lg:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              aria-label="Close album preview"
              onClick={() => setSelectedIndex(null)}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 px-3 py-1.5 sm:px-3.5 sm:py-2 bg-[#102B27] text-[#DFC18A] border border-[#DFC18A]/40 hover:bg-[#DFC18A] hover:text-[#102B27] text-[11px] uppercase tracking-[0.18em] cursor-pointer transition-colors"
            >
              Close ×
            </button>

            {/* Left Full-Bleed Image */}
            <div className="lg:col-span-7 relative min-h-[240px] sm:min-h-[420px] lg:min-h-[560px] bg-[#102B27]">
              <Image
                src={activeItem.image}
                alt={activeItem.title}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
                priority
              />

              {filteredItems.length > 1 && (
                <div className="absolute bottom-0 inset-x-0 flex items-center justify-between bg-[#081C19]/80 px-4 py-3 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      )
                    }
                    className="text-[11px] uppercase tracking-[0.18em] text-[#F7F4ED] hover:text-[#DFC18A] cursor-pointer"
                  >
                    ← Previous
                  </button>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#DFC18A]">
                    {selectedIndex + 1} / {filteredItems.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % filteredItems.length)
                    }
                    className="text-[11px] uppercase tracking-[0.18em] text-[#F7F4ED] hover:text-[#DFC18A] cursor-pointer"
                  >
                    Next →
                  </button>
                </div>
              )}
            </div>

            {/* Right Editorial Details */}
            <div className="lg:col-span-5 p-5 sm:p-9 flex flex-col justify-between">
              <div>
                <span className="eyebrow text-[#8F6B29]">
                  {activeItem.category}
                </span>
                <h3 className="text-[28px] sm:text-[32px] text-[#102B27] mt-2 leading-[1.18]">
                  {activeItem.title}
                </h3>
                <div className="text-[11px] uppercase tracking-[0.16em] text-[#52635F] mt-2">
                  {activeItem.location} · {activeItem.guestCount}
                </div>

                <p className="text-[15px] text-[#20332F] leading-[1.85] mt-5">
                  {activeItem.description}
                </p>

                <div className="mt-6 pt-5 border-t border-[#20332F]/15">
                  <span className="eyebrow text-[#52635F] block mb-3">
                    Curated Highlights
                  </span>
                  <ul className="space-y-2">
                    {activeItem.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2.5 text-sm text-[#20332F]"
                      >
                        <span className="text-[#B69457] mt-0.5">—</span>
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-[#20332F]/15">
                <Link
                  href={`/contact?style=${encodeURIComponent(activeItem.title)}`}
                  onClick={() => setSelectedIndex(null)}
                  className="w-full inline-flex items-center justify-center px-6 py-4 bg-[#102B27] text-[#DFC18A] hover:bg-[#DFC18A] hover:text-[#102B27] text-[11px] uppercase tracking-[0.2em] font-medium transition-colors"
                >
                  Enquire About This Style
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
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
      {/* Editorial Header Row */}
      <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-white/10">
        <h2 className="text-3xl sm:text-4xl text-[#F7F4ED]">{heading}</h2>
        <span className="text-xs uppercase tracking-[0.2em] text-[#DFC18A]">
          {filteredItems.length}{" "}
          {filteredItems.length === 1 ? "Album" : "Albums"}
        </span>
      </div>

      {/* Text-Only Editorial Filter Tabs */}
      {showControls && (
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3 py-6">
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
                className={`py-1 font-editorial text-xs sm:text-[13px] uppercase tracking-[0.18em] transition-colors cursor-pointer bg-transparent border-0 ${
                  isActive
                    ? "text-[#E6C78B] underline underline-offset-8 decoration-[#E6C78B]"
                    : "text-[#F7F4ED]/75 hover:text-[#E6C78B]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      {/* 3-Column Lookbook Grid — Crisp, Legible Non-Elongated Titles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filteredItems.map((item, idx) => (
          <article
            key={item.id}
            onClick={() => setSelectedIndex(idx)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelectedIndex(idx);
              }
            }}
            className="group relative aspect-[1.38/1] overflow-hidden bg-[#183631] cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#DFC18A]"
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
            />

            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to top, rgba(6, 22, 19, 0.94) 0%, rgba(6, 22, 19, 0.56) 44%, transparent 74%)",
              }}
            />

            <div className="absolute inset-x-0 bottom-0 px-5 pb-5 pt-10">
              <span className="block text-[10px] uppercase tracking-[0.2em] text-[#E6C78B] mb-1 text-shadow-card">
                {item.category}
              </span>
              <h3 className="text-lg sm:text-xl leading-snug text-[#F7F4ED] font-medium text-shadow-card group-hover:underline underline-offset-4 decoration-[#E6C78B]/80">
                {item.title}
              </h3>
            </div>
          </article>
        ))}
      </div>

      {/* Editorial Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-[100] bg-[#081C19]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-[#F7F4ED] text-[#1C2D29] border border-[#DFC18A]/40 grid grid-cols-1 lg:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close album preview"
              onClick={() => setSelectedIndex(null)}
              className="absolute top-4 right-4 z-20 px-3.5 py-2 bg-[#102B27] text-[#DFC18A] hover:bg-[#DFC18A] hover:text-[#102B27] text-[11px] uppercase tracking-[0.18em] cursor-pointer transition-colors"
            >
              Close ×
            </button>

            <div className="lg:col-span-7 relative min-h-[320px] sm:min-h-[460px] lg:min-h-[560px] bg-[#102B27]">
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
                    className="text-xs uppercase tracking-[0.16em] text-[#F7F4ED] hover:text-[#DFC18A] cursor-pointer"
                  >
                    ← Previous
                  </button>
                  <span className="text-xs uppercase tracking-[0.18em] text-[#DFC18A]">
                    {selectedIndex + 1} / {filteredItems.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % filteredItems.length)
                    }
                    className="text-xs uppercase tracking-[0.16em] text-[#F7F4ED] hover:text-[#DFC18A] cursor-pointer"
                  >
                    Next →
                  </button>
                </div>
              )}
            </div>

            <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <span className="eyebrow text-[#9E7A3D]">
                  {activeItem.category}
                </span>
                <h3 className="text-2xl sm:text-3xl text-[#102B27] mt-2 leading-snug">
                  {activeItem.title}
                </h3>
                <div className="text-xs uppercase tracking-[0.14em] text-[#52635F] mt-2">
                  {activeItem.location} · {activeItem.guestCount}
                </div>

                <p className="text-sm text-[#1C2D29]/85 leading-relaxed mt-5">
                  {activeItem.description}
                </p>

                <div className="mt-6 pt-5 border-t border-[#1C2D29]/12">
                  <span className="eyebrow text-[#52635F] block mb-3">
                    Curated Highlights
                  </span>
                  <ul className="space-y-2">
                    {activeItem.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2.5 text-sm text-[#1C2D29]"
                      >
                        <span className="text-[#9E7A3D]">—</span>
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-[#1C2D29]/12">
                  <span className="eyebrow text-[#52635F] block mb-3">
                    Color Palette
                  </span>
                  <div className="flex items-center gap-2.5">
                    {activeItem.palette.map((hex) => (
                      <span
                        key={hex}
                        style={{ backgroundColor: hex }}
                        className="w-6 h-6 border border-[#1C2D29]/20"
                        title={hex}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Right-Aligned Editorial Action */}
              <div className="mt-8 pt-5 border-t border-[#1C2D29]/12 flex justify-end">
                <Link
                  href={`/contact?style=${encodeURIComponent(activeItem.title)}`}
                  onClick={() => setSelectedIndex(null)}
                  className="group inline-flex items-center gap-3.5 py-1 text-[#0F2C27] hover:text-[#8C692D] transition-colors"
                >
                  <span className="relative text-xs sm:text-sm uppercase tracking-[0.18em] font-semibold">
                    Enquire About This Style
                    <span className="block h-[1px] bg-[#8C692D] mt-1 origin-left scale-x-50 group-hover:scale-x-100 transition-transform duration-300" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="w-10 h-10 rounded-full bg-[#0F2C27] text-[#E6C78B] shadow-[0_6px_18px_rgba(15,44,39,0.22)] flex items-center justify-center text-base font-bold transition-transform duration-300 group-hover:scale-105 group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

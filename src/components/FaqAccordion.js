"use client";

import { useState, useMemo } from "react";
import { FAQ_CATEGORIES, FAQ_ITEMS } from "@/data/portfolioData";

export default function FaqAccordion({
  showFilters = true,
  maxItems = null,
}) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [openIndex, setOpenIndex] = useState(0);

  const items = useMemo(() => {
    const filtered =
      activeCategory === "All"
        ? FAQ_ITEMS
        : FAQ_ITEMS.filter((item) => item.category === activeCategory);
    return maxItems ? filtered.slice(0, maxItems) : filtered;
  }, [activeCategory, maxItems]);

  return (
    <div>
      {showFilters && (
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3 pb-7 border-b border-[#1C2D29]/12">
          {FAQ_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setActiveCategory(category);
                  setOpenIndex(0);
                }}
                className={`py-1 font-editorial text-xs sm:text-[13px] uppercase tracking-[0.18em] transition-colors cursor-pointer bg-transparent border-0 ${
                  active
                    ? "text-[#102B27] underline underline-offset-8 decoration-[#8C692D]"
                    : "text-[#52635F] hover:text-[#102B27]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      <div className="divide-y divide-[#1C2D29]/12">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.question} className="py-6">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full text-left flex items-start justify-between gap-6 cursor-pointer group"
              >
                <h3 className="text-lg sm:text-xl text-[#102B27] group-hover:text-[#9E7A3D] transition-colors leading-snug font-medium">
                  {item.question}
                </h3>
                <span
                  aria-hidden="true"
                  className="text-xl text-[#9E7A3D] shrink-0 leading-none pt-0.5"
                >
                  {isOpen ? "−" : "+"}
                </span>
              </button>

              {isOpen && (
                <div className="pr-4 pt-3.5">
                  <p className="text-sm sm:text-base text-[#52635F] leading-relaxed max-w-3xl">
                    {item.answer}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

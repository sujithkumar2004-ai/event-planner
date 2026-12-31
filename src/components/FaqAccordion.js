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
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pb-6 border-b border-[#20332F]/15">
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
                className={`py-1 text-xs sm:text-[13px] uppercase tracking-[0.14em] transition-colors cursor-pointer bg-transparent border-0 ${
                  active
                    ? "text-[#102B27] font-semibold underline underline-offset-8 decoration-[#8F6B29]"
                    : "text-[#52635F] hover:text-[#102B27]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      <div className="divide-y divide-[#20332F]/15">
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
                <div className="flex items-baseline gap-4 sm:gap-6">
                  <span className="text-base tracking-[0.16em] text-[#8F6B29] font-semibold shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-2xl sm:text-3xl text-[#102B27] group-hover:text-[#8F6B29] transition-colors leading-snug">
                    {item.question}
                  </h3>
                </div>
                <span
                  aria-hidden="true"
                  className="text-2xl text-[#8F6B29] shrink-0 leading-none pt-1"
                >
                  {isOpen ? "−" : "+"}
                </span>
              </button>

              {isOpen && (
                <div className="pl-10 sm:pl-12 pr-4 pt-4">
                  <p className="text-xl sm:text-2xl text-[#52635F] leading-relaxed max-w-3xl">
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

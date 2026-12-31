"use client";

import { useEffect, useRef, useState } from "react";

export default function SplitReveal({
  text,
  highlight = "",
  highlightClassName = "text-[#DFC18A]",
  className = "",
  as: Tag = "h2",
  immediate = false,
  baseDelay = 0,
  stagger = 75,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    if (immediate) {
      const startDelay = baseDelay || 900;
      const timer = setTimeout(() => setVisible(true), startDelay);
      return () => clearTimeout(timer);
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -60px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate, baseDelay]);

  const mainWords = text.trim().split(/\s+/);
  const highlightWords = highlight ? highlight.trim().split(/\s+/) : [];
  const wordDelayOffset = immediate ? 0 : baseDelay;

  return (
    <Tag ref={ref} className={className} style={{ perspective: "700px" }}>
      {mainWords.map((word, idx) => (
        <span
          key={`w-${idx}`}
          className="inline-block overflow-hidden align-bottom mr-[0.26em] pb-[0.08em]"
        >
          <span
            style={{
              transitionDelay: `${wordDelayOffset + idx * stagger}ms`,
            }}
            className={`inline-block transition-all duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-[120%] opacity-0"
            }`}
          >
            {word}
          </span>
        </span>
      ))}
      {highlightWords.map((word, idx) => (
        <span
          key={`h-${idx}`}
          className="inline-block overflow-hidden align-bottom mr-[0.26em] pb-[0.08em]"
        >
          <span
            style={{
              transitionDelay: `${
                wordDelayOffset + (mainWords.length + idx) * stagger
              }ms`,
            }}
            className={`inline-block transition-all duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${highlightClassName} ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-[120%] opacity-0"
            }`}
          >
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export default function ButterflyIntro() {
  const pathname = usePathname();
  const isFirstLoad = useRef(true);
  const [phase, setPhase] = useState("idle"); // idle | flying | parting | done

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setPhase("done");
      return;
    }

    const holdMs = isFirstLoad.current ? 850 : 420;
    const totalMs = holdMs + 950;
    isFirstLoad.current = false;

    setPhase("flying");

    const partTimer = setTimeout(() => {
      setPhase("parting");
    }, holdMs);

    const doneTimer = setTimeout(() => {
      setPhase("done");
    }, totalMs);

    return () => {
      clearTimeout(partTimer);
      clearTimeout(doneTimer);
    };
  }, [pathname]);

  if (phase === "done" || phase === "idle") return null;

  const isParting = phase === "parting";

  return (
    <div
      aria-hidden="true"
      onClick={() => setPhase("done")}
      className={`fixed inset-0 z-[200] overflow-hidden select-none ${
        isParting ? "pointer-events-none" : "cursor-pointer"
      }`}
    >
      {/* Left Deep Forest Curtain Wing */}
      <div
        className={`absolute inset-y-0 left-0 w-1/2 bg-[#0B211E] border-r border-[#DFC18A]/25 transition-transform duration-[1050ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isParting ? "-translate-x-full" : "translate-x-0"
        }`}
      />

      {/* Right Deep Forest Curtain Wing */}
      <div
        className={`absolute inset-y-0 right-0 w-1/2 bg-[#0B211E] border-l border-[#DFC18A]/25 transition-transform duration-[1050ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isParting ? "translate-x-full" : "translate-x-0"
        }`}
      />

      {/* Golden Butterfly & Brand Reveal Centerpiece */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isParting
            ? "opacity-0 -translate-y-24 scale-125"
            : "opacity-100 translate-y-0 scale-100"
        }`}
      >
        {/* Soft Champagne Radial Glow */}
        <div
          className="absolute w-72 h-72 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(223,193,138,0.22) 0%, rgba(223,193,138,0) 70%)",
          }}
        />

        {/* Animated Luxury Gold SVG Butterfly */}
        <div className="relative animate-butterfly-float">
          <svg
            viewBox="0 0 180 140"
            className="w-28 h-24 sm:w-36 sm:h-28 drop-shadow-[0_0_24px_rgba(223,193,138,0.45)]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Left Wings */}
            <g
              className="animate-wing-left"
              style={{ transformOrigin: "90px 72px" }}
            >
              <path
                d="M88 68C70 30 32 10 16 26C4 38 14 68 44 76C26 84 18 106 34 118C50 130 76 110 88 80Z"
                fill="url(#goldWingL)"
                fillOpacity="0.92"
                stroke="#F7F4ED"
                strokeWidth="1.2"
              />
              <path
                d="M78 66C64 42 40 28 28 38C22 44 28 62 48 68"
                stroke="#0B211E"
                strokeWidth="1.1"
                strokeOpacity="0.45"
              />
              <circle cx="42" cy="46" r="3" fill="#F7F4ED" fillOpacity="0.85" />
              <circle cx="48" cy="100" r="2.5" fill="#F7F4ED" fillOpacity="0.75" />
            </g>

            {/* Right Wings */}
            <g
              className="animate-wing-right"
              style={{ transformOrigin: "90px 72px" }}
            >
              <path
                d="M92 68C110 30 148 10 164 26C176 38 166 68 136 76C154 84 162 106 146 118C130 130 104 110 92 80Z"
                fill="url(#goldWingR)"
                fillOpacity="0.92"
                stroke="#F7F4ED"
                strokeWidth="1.2"
              />
              <path
                d="M102 66C116 42 140 28 152 38C158 44 152 62 132 68"
                stroke="#0B211E"
                strokeWidth="1.1"
                strokeOpacity="0.45"
              />
              <circle cx="138" cy="46" r="3" fill="#F7F4ED" fillOpacity="0.85" />
              <circle cx="132" cy="100" r="2.5" fill="#F7F4ED" fillOpacity="0.75" />
            </g>

            {/* Body & Antennae */}
            <ellipse cx="90" cy="76" rx="3.2" ry="20" fill="#DFC18A" />
            <circle cx="90" cy="54" r="3.4" fill="#F7F4ED" />
            <path
              d="M88 52C84 40 76 32 70 30M92 52C96 40 104 32 110 30"
              stroke="#DFC18A"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <circle cx="70" cy="30" r="1.8" fill="#F7F4ED" />
            <circle cx="110" cy="30" r="1.8" fill="#F7F4ED" />

            <defs>
              <linearGradient
                id="goldWingL"
                x1="14"
                y1="20"
                x2="88"
                y2="120"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#F7F4ED" />
                <stop offset="0.45" stopColor="#DFC18A" />
                <stop offset="1" stopColor="#9C7837" />
              </linearGradient>
              <linearGradient
                id="goldWingR"
                x1="166"
                y1="20"
                x2="92"
                y2="120"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#F7F4ED" />
                <stop offset="0.45" stopColor="#DFC18A" />
                <stop offset="1" stopColor="#9C7837" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="mt-5 text-center">
          <div className="font-editorial text-2xl sm:text-3xl text-[#F7F4ED] tracking-wide">
            Opulent Event Planners
          </div>
          <div className="mt-2 text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#DFC18A]">
            Create. Curate. Ornate.
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";

export default function EpicCtaBand() {
  return (
    <section className="bg-[#0B211E] text-[#F7F4ED] py-20 sm:py-28 px-4 sm:px-10 lg:px-14 border-t border-[#DFC18A]/20 overflow-hidden">
      <div className="max-w-[1360px] mx-auto flex flex-col items-center text-center">
        <span className="eyebrow text-[#DFC18A] mb-5">
          Create · Curate · Ornate
        </span>

        <Link
          href="/contact#enquiry-form"
          className="group relative inline-flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 py-4 cursor-pointer"
        >
          <span className="font-editorial text-[clamp(38px,7vw,92px)] leading-none tracking-[-0.02em] text-[#F7F4ED] group-hover:text-[#DFC18A] transition-colors duration-500">
            Let&apos;s Plan
          </span>

          {/* Epic.net-Inspired Drawing SVG Ring + Rotating Stamp Arrow */}
          <span className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center shrink-0">
            <svg
              viewBox="0 0 120 120"
              className="absolute inset-0 w-full h-full -rotate-90"
              aria-hidden="true"
            >
              <circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke="rgba(223, 193, 138, 0.28)"
                strokeWidth="1.5"
              />
              <circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke="#DFC18A"
                strokeWidth="2"
                strokeDasharray="340"
                className="epic-ring-draw"
              />
            </svg>

            <span
              aria-hidden="true"
              className="text-2xl sm:text-3xl text-[#DFC18A] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:-translate-y-1"
            >
              ↗
            </span>
          </span>
        </Link>

        <p className="mt-4 text-[14px] sm:text-[15px] text-[#F7F4ED]/70 max-w-md leading-[1.8]">
          Weddings, DJ Nights, Corporate Expos, PR Galas &amp; Workshops —
          crafted end to end in Chennai.
        </p>
      </div>
    </section>
  );
}

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import OpulentCrestLogo from "@/components/OpulentCrestLogo";
import { InstagramIcon, WhatsAppIcon, PhoneIcon } from "@/components/Icons";
import { BRAND, LEADERSHIP_TEAM } from "@/data/portfolioData";

const NAV_LINKS = [
  { href: "/", label: "Home", note: "Overview & Featured Work" },
  { href: "/portfolio", label: "Portfolio", note: "29 Curated Celebrations" },
  { href: "/services", label: "Services", note: "End-to-End Event Planning" },
  { href: "/faq", label: "FAQs", note: "Planning & Booking Answers" },
  { href: "/contact", label: "Contact", note: "Chennai Studio & Enquiries" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const hasPhotoHero =
    pathname === "/" ||
    pathname === "/portfolio" ||
    pathname === "/services" ||
    pathname === "/faq" ||
    pathname === "/contact";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  const showSolidBg = scrolled || !hasPhotoHero;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 px-5 sm:px-10 lg:px-14 transition-all duration-300 ${
          showSolidBg
            ? "bg-[#0D2521]/95 backdrop-blur-md shadow-[0_8px_28px_rgba(5,18,16,0.22)]"
            : "bg-gradient-to-b from-[#081C19]/85 via-[#081C19]/40 to-transparent"
        }`}
      >
        <div className="max-w-[1360px] mx-auto h-[76px] sm:h-[84px] flex items-center justify-between gap-4">
          {/* Brand Crest (Transparent, No Text Inside) + Crisp Wordmark */}
          <Link
            href="/"
            onClick={() => setDrawerOpen(false)}
            className="flex items-center gap-3 min-w-0 group"
          >
            <OpulentCrestLogo className="w-10 h-10 sm:w-11 sm:h-11 text-[#E6C78B] transition-transform duration-300 group-hover:scale-105 shrink-0" />
            <div className="leading-none min-w-0">
              <span className="block font-editorial text-lg sm:text-xl text-[#F7F4ED] truncate text-shadow-hero">
                {BRAND.name}
              </span>
              <span className="hidden xs:block sm:block mt-1 text-[10px] uppercase tracking-[0.22em] text-[#E6C78B] text-shadow-hero">
                {BRAND.tagline}
              </span>
            </div>
          </Link>

          {/* Right Controls: Borderless Editorial CTA + Crisp Hamburger Button */}
          <div className="flex items-center gap-4 sm:gap-6 shrink-0">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 sm:gap-3 py-1 text-[#F7F4ED] hover:text-[#E6C78B] transition-colors"
            >
              <span className="relative text-[11px] sm:text-xs uppercase tracking-[0.2em] font-semibold text-shadow-hero">
                <span className="sm:hidden">Enquire</span>
                <span className="hidden sm:inline">Plan Your Event</span>
                <span className="block h-[1px] bg-[#E6C78B] mt-1 origin-left scale-x-50 group-hover:scale-x-100 transition-transform duration-300" />
              </span>
              <span
                aria-hidden="true"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-[#F5E1B3] via-[#E0BA6F] to-[#C99E4E] text-[#071A17] shadow-[0_4px_14px_rgba(5,18,16,0.4)] flex items-center justify-center text-sm font-bold transition-transform duration-300 group-hover:scale-105 group-hover:translate-x-0.5"
              >
                →
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center bg-[#081C19]/45 hover:bg-[#081C19]/75 border border-white/20 text-[#F7F4ED] hover:text-[#E6C78B] rounded-[2px] transition-colors cursor-pointer"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="3" y1="6.5" x2="21" y2="6.5" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="8" y1="17.5" x2="21" y2="17.5" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Right-Hand Slide-Over Navigation Drawer */}
      <div
        className={`fixed inset-0 z-[70] transition-opacity duration-300 ${
          drawerOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-[#051412]/78 backdrop-blur-sm"
          onClick={() => setDrawerOpen(false)}
        />

        <aside
          className={`absolute top-0 right-0 bottom-0 w-full max-w-sm sm:max-w-[440px] bg-gradient-to-b from-[#0E2622] via-[#0B201C] to-[#081916] text-[#F7F4ED] border-l border-[#E6C78B]/20 shadow-[-20px_0_60px_rgba(0,0,0,0.45)] flex flex-col justify-between p-6 sm:p-9 overflow-y-auto transition-transform duration-300 ease-out ${
            drawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Drawer Header */}
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <div className="flex items-center gap-3.5">
                <OpulentCrestLogo className="w-10 h-10 text-[#E6C78B] shrink-0" />
                <div className="leading-tight">
                  <span className="block font-editorial text-lg text-[#F7F4ED]">
                    {BRAND.name}
                  </span>
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-[#E6C78B] mt-0.5">
                    Create. Curate. Ornate.
                  </span>
                </div>
              </div>

              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setDrawerOpen(false)}
                className="w-10 h-10 rounded-full flex items-center justify-center border border-white/15 bg-white/[0.04] text-[#F7F4ED] hover:border-[#E6C78B] hover:text-[#E6C78B] hover:rotate-90 text-xl cursor-pointer transition-all duration-300"
              >
                ×
              </button>
            </div>

            {/* Interactive Navigation Links */}
            <nav className="mt-7 flex flex-col gap-1.5">
              {NAV_LINKS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className={`group px-4 py-3.5 rounded-lg flex items-center justify-between gap-4 transition-all duration-200 ${
                      active
                        ? "bg-[#E6C78B]/12 border-l-2 border-[#E6C78B]"
                        : "hover:bg-white/[0.05] border-l-2 border-transparent"
                    }`}
                  >
                    <div className="transition-transform duration-200 group-hover:translate-x-1">
                      <span
                        className={`block font-editorial text-[22px] leading-snug transition-colors ${
                          active
                            ? "text-[#E6C78B]"
                            : "text-[#F7F4ED] group-hover:text-[#E6C78B]"
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="block text-xs text-[#F7F4ED]/60 mt-0.5">
                        {item.note}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`text-base transition-all duration-200 ${
                        active
                          ? "text-[#E6C78B] opacity-100 translate-x-0"
                          : "text-[#E6C78B] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0"
                      }`}
                    >
                      →
                    </span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Drawer Footer: Frosted Concierge Card + Right-Aligned CTA */}
          <div className="pt-6 mt-6 space-y-5">
            <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4 space-y-3">
              <span className="block text-[10px] uppercase tracking-[0.22em] text-[#E6C78B]">
                Direct Concierge · {BRAND.location}
              </span>
              {LEADERSHIP_TEAM.map((person) => (
                <div
                  key={person.name}
                  className="flex items-center justify-between gap-3 text-xs pt-2 border-t border-white/8 first-of-type:pt-0 first-of-type:border-t-0"
                >
                  <div className="min-w-0">
                    <span className="block text-[#F7F4ED] font-medium truncate">
                      {person.name}
                    </span>
                    <span className="block text-[11px] text-[#E6C78B]/80">
                      {person.role}
                    </span>
                  </div>
                  <a
                    href={person.phoneHref}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white/[0.05] hover:bg-[#E6C78B] text-[#F7F4ED] hover:text-[#081C19] transition-colors shrink-0"
                  >
                    <PhoneIcon className="w-3.5 h-3.5" />
                    <span>{person.phone}</span>
                  </a>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-11 h-11 rounded-lg border border-white/15 bg-white/[0.04] text-[#E6C78B] hover:bg-[#E6C78B] hover:text-[#081C19] hover:border-[#E6C78B] flex items-center justify-center transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://wa.me/919940014000"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-11 h-11 rounded-lg border border-white/15 bg-white/[0.04] text-[#E6C78B] hover:bg-[#E6C78B] hover:text-[#081C19] hover:border-[#E6C78B] flex items-center justify-center transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                </a>
              </div>

              <Link
                href="/contact"
                onClick={() => setDrawerOpen(false)}
                className="group inline-flex items-center gap-3 py-1 text-[#F7F4ED] hover:text-[#E6C78B] transition-colors"
              >
                <span className="relative text-xs uppercase tracking-[0.2em] font-semibold">
                  Plan Your Event
                  <span className="block h-[1px] bg-[#E6C78B] mt-1 origin-left scale-x-50 group-hover:scale-x-100 transition-transform duration-300" />
                </span>
                <span
                  aria-hidden="true"
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-[#F5E1B3] via-[#E0BA6F] to-[#C99E4E] text-[#071A17] shadow-[0_6px_18px_rgba(5,18,16,0.4)] flex items-center justify-center text-base font-bold transition-transform duration-300 group-hover:scale-105 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}

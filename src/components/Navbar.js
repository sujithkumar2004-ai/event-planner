"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { BRAND } from "@/data/portfolioData";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  { href: "/faq", label: "FAQs" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const hasPhotoHero =
    pathname === "/" ||
    pathname === "/portfolio" ||
    pathname === "/services" ||
    pathname === "/faq";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const showSolidBg = scrolled || !hasPhotoHero || mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 px-4 sm:px-10 lg:px-14 transition-all duration-300 ${
        showSolidBg
          ? "bg-[#102B27]/95 backdrop-blur-md"
          : "bg-gradient-to-b from-[#081C19]/60 to-transparent"
      }`}
    >
      <div className="max-w-[1360px] mx-auto min-h-[72px] sm:min-h-[92px] py-2.5 sm:py-3 flex items-center justify-between gap-3 sm:gap-6">
        {/* Brand Monogram & Wordmark */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 sm:gap-4 min-w-0 shrink"
        >
          <div className="relative w-11 h-11 sm:w-14 sm:h-14 overflow-hidden border border-[#DFC18A]/50 bg-[#F7F4ED] shrink-0">
            <Image
              src={BRAND.logo}
              alt="Opulent Event Planners Logo"
              fill
              sizes="(max-width: 640px) 44px, 56px"
              className="object-cover"
              priority
            />
          </div>
          <div className="leading-none min-w-0">
            <span className="block font-editorial text-[17px] sm:text-2xl lg:text-[26px] text-[#F7F4ED] tracking-wide truncate">
              {BRAND.name}
            </span>
            <span className="block mt-1 sm:mt-1.5 text-[9px] sm:text-[10px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#DFC18A] truncate">
              {BRAND.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Single-Row Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-xs uppercase tracking-[0.16em] transition-colors ${
                  active
                    ? "text-[#DFC18A] underline underline-offset-[10px] decoration-[#DFC18A]"
                    : "text-[#F7F4ED]/85 hover:text-[#DFC18A]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <Link
            href="/contact#enquiry-form"
            onClick={(e) => {
              if (pathname === "/contact") {
                e.preventDefault();
                document
                  .getElementById("enquiry-form")
                  ?.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="ml-2 px-5 py-3 border border-[#DFC18A] text-[#DFC18A] hover:bg-[#DFC18A] hover:text-[#102B27] text-xs uppercase tracking-[0.18em] transition-colors"
          >
            Enquire Now
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="lg:hidden px-4 py-2.5 border border-[#DFC18A] text-[#DFC18A] text-xs uppercase tracking-[0.18em] cursor-pointer"
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile Full-Width Forest Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#102B27] border-t border-[#DFC18A]/25 py-6">
          <nav className="max-w-[1360px] mx-auto flex flex-col gap-4">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-2.5 text-xs uppercase tracking-[0.18em] border-b border-white/10 ${
                    active ? "text-[#DFC18A]" : "text-[#F7F4ED]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact#enquiry-form"
              onClick={(e) => {
                setMobileOpen(false);
                if (pathname === "/contact") {
                  e.preventDefault();
                  document
                    .getElementById("enquiry-form")
                    ?.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="mt-2 inline-flex justify-center px-5 py-3.5 border border-[#DFC18A] bg-[#DFC18A] text-[#102B27] text-xs uppercase tracking-[0.18em]"
            >
              Enquire Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

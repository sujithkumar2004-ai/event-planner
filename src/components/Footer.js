"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import SplitReveal from "@/components/SplitReveal";
import Reveal from "@/components/Reveal";
import {
  PhoneIcon,
  WhatsAppIcon,
  InstagramIcon,
  MapPinIcon,
} from "@/components/Icons";
import { BRAND, LEADERSHIP_TEAM } from "@/data/portfolioData";

export default function Footer() {
  const pathname = usePathname();

  const handleEnquireClick = (e) => {
    if (pathname === "/contact") {
      e.preventDefault();
      document
        .getElementById("enquiry-form")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="mt-auto bg-[#102B27] text-[#F7F4ED]">
      {/* Warm Ivory Social Icon Band */}
      <div className="bg-[#F7F4ED] text-[#20332F] py-8 sm:py-10 px-4 sm:px-10 lg:px-14 border-t border-[#20332F]/10">
        <div className="max-w-[1360px] mx-auto flex flex-col sm:flex-row items-start sm:items-end justify-between gap-5 sm:gap-6">
          <div>
            <span className="eyebrow text-[#8F6B29] block mb-1.5">
              Connect With Us
            </span>
            <SplitReveal
              as="h2"
              text="Let's get"
              highlight="Social"
              highlightClassName="text-[#8F6B29]"
              className="text-[28px] sm:text-4xl text-[#102B27]"
            />
            <Reveal delay={120}>
              <p className="text-[14px] text-[#52635F] mt-1">
                Follow our latest celebrations from {BRAND.location}
              </p>
            </Reveal>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${BRAND.instagramHandle}`}
              title={`Instagram ${BRAND.instagramHandle}`}
              className="w-11 h-11 border border-[#20332F]/30 text-[#102B27] hover:bg-[#102B27] hover:text-[#DFC18A] hover:border-[#102B27] flex items-center justify-center transition-colors"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>
            <a
              href="https://wa.me/919940014000"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Opulent Event Planners"
              title="WhatsApp +91 9940014000"
              className="w-11 h-11 border border-[#20332F]/30 text-[#102B27] hover:bg-[#102B27] hover:text-[#DFC18A] hover:border-[#102B27] flex items-center justify-center transition-colors"
            >
              <WhatsAppIcon className="w-5 h-5" />
            </a>
            <a
              href={LEADERSHIP_TEAM[0].phoneHref}
              aria-label={`Call ${LEADERSHIP_TEAM[0].name}`}
              title={`Call ${LEADERSHIP_TEAM[0].phone}`}
              className="w-11 h-11 border border-[#20332F]/30 text-[#102B27] hover:bg-[#102B27] hover:text-[#DFC18A] hover:border-[#102B27] flex items-center justify-center transition-colors"
            >
              <PhoneIcon className="w-5 h-5" />
            </a>
            <Link
              href="/contact"
              aria-label={BRAND.location}
              title={BRAND.location}
              className="w-11 h-11 border border-[#20332F]/30 text-[#102B27] hover:bg-[#102B27] hover:text-[#DFC18A] hover:border-[#102B27] flex items-center justify-center transition-colors"
            >
              <MapPinIcon className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Deep Forest Flex Footer */}
      <div className="border-t border-[#DFC18A]/25 px-4 sm:px-10 lg:px-14 pt-12 sm:pt-16 pb-12 sm:pb-14">
        <div className="max-w-[1360px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-12">
          {/* Left: Brand & Positioning */}
          <div className="flex flex-col gap-4 max-w-sm">
            <div className="flex items-center gap-4">
              <div className="relative w-14 h-14 overflow-hidden border border-[#DFC18A]/45 bg-[#F7F4ED] shrink-0">
                <Image
                  src={BRAND.logo}
                  alt="Opulent Event Planners Crest"
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="text-[24px] sm:text-[26px] text-[#F7F4ED] leading-tight">
                  {BRAND.name}
                </h3>
                <span className="block text-[10px] uppercase tracking-[0.24em] text-[#DFC18A] mt-1">
                  Create. Curate. Ornate.
                </span>
              </div>
            </div>

            <p className="text-[14px] text-[#F7F4ED]/80 leading-[1.8]">
              Chennai&apos;s one stop shop for all your Event Needs — End to End
              Event Planning Solutions for {BRAND.specialties.join(", ")}.
            </p>
          </div>

          {/* Center: Direct Leadership Contacts Side-by-Side on All Screens */}
          <div className="flex flex-row items-start gap-4 sm:gap-8 w-full lg:w-auto">
            {LEADERSHIP_TEAM.map((person) => (
              <div
                key={person.name}
                className="flex-1 lg:flex-initial min-w-0 border-l border-[#DFC18A]/45 pl-3 sm:pl-4 py-0.5 flex flex-col justify-end"
              >
                <div className="text-[9px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#DFC18A]">
                  {person.role}
                </div>
                <div className="font-editorial text-[17px] sm:text-[20px] text-[#F7F4ED] mt-0.5 leading-snug">
                  {person.name}
                </div>
                <div className="mt-1.5 sm:mt-2 flex flex-wrap items-center gap-x-2.5 sm:gap-x-3 gap-y-1 text-[12px] sm:text-[13px] text-[#F7F4ED]/85">
                  <a
                    href={person.phoneHref}
                    className="inline-flex items-center gap-1.5 hover:text-[#DFC18A] transition-colors whitespace-nowrap"
                  >
                    <PhoneIcon className="w-3.5 h-3.5 text-[#DFC18A] shrink-0" />
                    <span>{person.phone}</span>
                  </a>
                  <a
                    href={`https://wa.me/${person.phone.replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp ${person.name}`}
                    title={`WhatsApp ${person.name}`}
                    className="inline-flex items-center text-[#DFC18A] hover:text-white transition-colors"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                  </a>
                </div>
                {person.alternatePhone && (
                  <a
                    href={person.alternatePhoneHref}
                    className="mt-1 inline-flex items-center gap-1.5 text-[11px] sm:text-[12px] text-[#F7F4ED]/65 hover:text-[#DFC18A] transition-colors whitespace-nowrap"
                  >
                    <PhoneIcon className="w-3 h-3 text-[#DFC18A]/80 shrink-0" />
                    <span>{person.alternatePhone}</span>
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* Right: Horizontal Nav + Enquire CTA */}
          <div className="flex flex-col items-start lg:items-end gap-5 shrink-0">
            <nav className="flex flex-wrap items-center lg:justify-end gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.18em] text-[#F7F4ED]/80">
              <Link
                href="/"
                className="hover:text-[#DFC18A] transition-colors"
              >
                Home
              </Link>
              <Link
                href="/portfolio"
                className="hover:text-[#DFC18A] transition-colors"
              >
                Portfolio
              </Link>
              <Link
                href="/services"
                className="hover:text-[#DFC18A] transition-colors"
              >
                Services
              </Link>
              <Link
                href="/faq"
                className="hover:text-[#DFC18A] transition-colors"
              >
                FAQs
              </Link>
              <Link
                href="/contact"
                className="hover:text-[#DFC18A] transition-colors"
              >
                Contact
              </Link>
            </nav>

            <Link
              href="/contact#enquiry-form"
              onClick={handleEnquireClick}
              className="group relative z-10 inline-flex items-center gap-2 pb-1.5 border-b border-[#DFC18A]/75 hover:border-[#DFC18A] text-[#F7F4ED] hover:text-[#DFC18A] text-[12px] tracking-[0.18em] uppercase transition-colors cursor-pointer"
            >
              <span>Enquire Now</span>
              <span
                aria-hidden="true"
                className="text-xs transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Deepest Forest Bottom Credit Bar */}
      <div className="bg-[#0B211E] py-4 px-4 sm:px-10 lg:px-14 border-t border-white/10">
        <div className="max-w-[1360px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left text-[11px] uppercase tracking-[0.16em] text-[#DFC18A]">
          <span>
            {BRAND.name} · {BRAND.location}
          </span>
          <span className="text-[#F7F4ED]/55">
            © {new Date().getFullYear()} All Rights Reserved
          </span>
        </div>
      </div>
    </footer>
  );
}

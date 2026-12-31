import Link from "next/link";
import Image from "next/image";
import {
  PhoneIcon,
  WhatsAppIcon,
  InstagramIcon,
  MapPinIcon,
} from "@/components/Icons";
import { BRAND, LEADERSHIP_TEAM } from "@/data/portfolioData";

export default function Footer() {
  return (
    <footer className="mt-auto bg-[#102B27] text-[#F7F4ED]">
      {/* Warm Ivory Social Icon Band */}
      <div className="bg-[#F7F4ED] text-[#20332F] py-10 px-6 sm:px-10 lg:px-14 border-t border-[#20332F]/10">
        <div className="max-w-[1360px] mx-auto flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
          <div>
            <span className="eyebrow text-[#8F6B29] block mb-1.5">
              Connect With Us
            </span>
            <h2 className="text-3xl sm:text-4xl text-[#102B27]">
              Let&apos;s get Social
            </h2>
            <p className="text-base text-[#52635F] mt-1">
              Follow our latest celebrations from {BRAND.location}
            </p>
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

      {/* Main Bottom-Aligned Deep Forest Footer */}
      <div className="border-t border-[#DFC18A]/25 px-6 sm:px-10 lg:px-14 pt-16 pb-14">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start md:items-end">
          {/* Left: Brand & Positioning */}
          <div className="md:col-span-5 space-y-5">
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
                <h3 className="text-2xl sm:text-3xl text-[#F7F4ED] leading-none">
                  {BRAND.name}
                </h3>
                <span className="block text-[11px] uppercase tracking-[0.22em] text-[#DFC18A] mt-1.5">
                  Create. Curate. Ornate.
                </span>
              </div>
            </div>

            <p className="text-base text-[#F7F4ED]/80 leading-relaxed max-w-md">
              Chennai&apos;s one stop shop for all your Event Needs — End to End
              Event Planning Solutions across {BRAND.specialties.join(", ")}.
            </p>
          </div>

          {/* Middle: Direct Leadership Contacts */}
          <div className="md:col-span-4 space-y-4">
            {LEADERSHIP_TEAM.map((person) => (
              <div
                key={person.name}
                className="border-l border-[#DFC18A]/45 pl-4 py-0.5"
              >
                <div className="text-[11px] uppercase tracking-[0.2em] text-[#DFC18A]">
                  {person.role}
                </div>
                <div className="text-xl text-[#F7F4ED] mt-0.5">
                  {person.name}
                </div>
                <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-[#F7F4ED]/80">
                  <a
                    href={person.phoneHref}
                    className="inline-flex items-center gap-1.5 hover:text-[#DFC18A] transition-colors"
                  >
                    <PhoneIcon className="w-3.5 h-3.5 text-[#DFC18A]" />
                    <span>{person.phone}</span>
                  </a>
                  <a
                    href={`https://wa.me/${person.phone.replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp ${person.name}`}
                    className="inline-flex items-center text-[#DFC18A] hover:text-white transition-colors"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                  </a>
                  {person.alternatePhone && (
                    <a
                      href={person.alternatePhoneHref}
                      className="inline-flex items-center gap-1.5 hover:text-[#DFC18A] transition-colors"
                    >
                      <PhoneIcon className="w-3.5 h-3.5 text-[#DFC18A]" />
                      <span>{person.alternatePhone}</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Right: Navigation + Borderless Enquire CTA */}
          <div className="md:col-span-3 flex flex-col items-start md:items-end gap-6">
            <nav className="flex flex-wrap md:justify-end gap-x-5 gap-y-2 text-xs uppercase tracking-[0.18em] text-[#F7F4ED]/80">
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
              href="/contact"
              className="group inline-flex items-center gap-2.5 pb-1.5 border-b border-[#DFC18A]/70 hover:border-[#DFC18A] text-[#F7F4ED] hover:text-[#DFC18A] text-base tracking-[0.16em] uppercase transition-colors"
            >
              <span>Enquire Now</span>
              <span
                aria-hidden="true"
                className="text-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Deepest Forest Bottom Credit Bar */}
      <div className="bg-[#0B211E] py-4 px-6 sm:px-10 lg:px-14 border-t border-white/5">
        <div className="max-w-[1360px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs uppercase tracking-[0.16em] text-[#DFC18A]">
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

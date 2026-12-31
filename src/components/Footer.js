import Link from "next/link";
import OpulentCrestLogo from "@/components/OpulentCrestLogo";
import {
  InstagramIcon,
  WhatsAppIcon,
  PhoneIcon,
  MapPinIcon,
} from "@/components/Icons";
import { BRAND, LEADERSHIP_TEAM } from "@/data/portfolioData";

export default function Footer() {
  return (
    <footer className="mt-auto bg-[#102B27] text-[#F7F4ED]">
      {/* Warm Ivory Social Icon Band */}
      <div className="bg-[#F7F4ED] text-[#162622] py-10 px-5 sm:px-10 lg:px-14 border-t border-[#162622]/10">
        <div className="max-w-[1360px] mx-auto flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
          <div>
            <span className="eyebrow text-[#8C692D] block mb-1.5">
              Connect With Us
            </span>
            <h2 className="text-2xl sm:text-3xl text-[#102B27]">
              Follow our latest celebrations
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${BRAND.instagramHandle}`}
              title={`Instagram ${BRAND.instagramHandle}`}
              className="w-11 h-11 border border-[#102B27]/30 text-[#102B27] hover:bg-[#102B27] hover:text-[#E6C78B] hover:border-[#102B27] rounded-[2px] flex items-center justify-center transition-colors"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>
            <a
              href="https://wa.me/919940014000"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Opulent Event Planners"
              title="WhatsApp +91 9940014000"
              className="w-11 h-11 border border-[#102B27]/30 text-[#102B27] hover:bg-[#102B27] hover:text-[#E6C78B] hover:border-[#102B27] rounded-[2px] flex items-center justify-center transition-colors"
            >
              <WhatsAppIcon className="w-5 h-5" />
            </a>
            <a
              href={LEADERSHIP_TEAM[0].phoneHref}
              aria-label={`Call ${LEADERSHIP_TEAM[0].name}`}
              title={`Call ${LEADERSHIP_TEAM[0].phone}`}
              className="w-11 h-11 border border-[#102B27]/30 text-[#102B27] hover:bg-[#102B27] hover:text-[#E6C78B] hover:border-[#102B27] rounded-[2px] flex items-center justify-center transition-colors"
            >
              <PhoneIcon className="w-5 h-5" />
            </a>
            <Link
              href="/contact"
              aria-label={`Studio Location: ${BRAND.location}`}
              title={BRAND.location}
              className="w-11 h-11 border border-[#102B27]/30 text-[#102B27] hover:bg-[#102B27] hover:text-[#E6C78B] hover:border-[#102B27] rounded-[2px] flex items-center justify-center transition-colors"
            >
              <MapPinIcon className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom-Aligned Main Footer Grid */}
      <div className="px-5 sm:px-10 lg:px-14 pt-14 pb-12 border-t border-[#E6C78B]/20">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-start md:items-end">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5 mb-4">
              <OpulentCrestLogo className="w-11 h-11 text-[#E6C78B] shrink-0" />
              <div>
                <h3 className="text-xl sm:text-2xl text-[#F7F4ED]">
                  {BRAND.name}
                </h3>
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#E6C78B]">
                  {BRAND.tagline}
                </span>
              </div>
            </div>
            <p className="text-sm text-[#F7F4ED]/80 leading-relaxed max-w-md">
              {BRAND.specialties.join(" · ")} in {BRAND.location}. Thoughtful
              planning, curated partners, and calm on-ground execution.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm">
            {LEADERSHIP_TEAM.map((person) => (
              <div
                key={person.name}
                className="border-l border-[#E6C78B]/45 pl-4"
              >
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#E6C78B]">
                  {person.role}
                </div>
                <div className="text-[#F7F4ED] font-medium">{person.name}</div>
                <div className="text-xs text-[#F7F4ED]/75 space-x-2">
                  <a href={person.phoneHref} className="hover:text-[#E6C78B]">
                    {person.phone}
                  </a>
                  {person.alternatePhone && (
                    <>
                      <span>·</span>
                      <a
                        href={person.alternatePhoneHref}
                        className="hover:text-[#E6C78B]"
                      >
                        {person.alternatePhone}
                      </a>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="md:col-span-3 flex flex-col items-start md:items-end gap-5">
            <nav className="flex flex-wrap md:justify-end gap-x-5 gap-y-2 text-xs uppercase tracking-[0.16em] text-[#F7F4ED]/80">
              <Link href="/portfolio" className="hover:text-[#E6C78B]">
                Portfolio
              </Link>
              <Link href="/services" className="hover:text-[#E6C78B]">
                Services
              </Link>
              <Link href="/faq" className="hover:text-[#E6C78B]">
                FAQs
              </Link>
              <Link href="/contact" className="hover:text-[#E6C78B]">
                Contact
              </Link>
            </nav>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-3.5 py-1 text-[#F7F4ED] hover:text-[#E6C78B] transition-colors"
            >
              <span className="relative text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold">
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
      </div>

      {/* Grounded Bottom Credit Bar */}
      <div className="bg-[#081C19] py-4 px-5 sm:px-10 lg:px-14 border-t border-white/5">
        <div className="max-w-[1360px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] uppercase tracking-[0.18em] text-[#E6C78B]">
          <span>
            {BRAND.name} · {BRAND.location}
          </span>
          <span className="text-[#F7F4ED]/60">
            © {new Date().getFullYear()} All Rights Reserved
          </span>
        </div>
      </div>
    </footer>
  );
}

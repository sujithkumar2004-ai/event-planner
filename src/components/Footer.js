import Link from "next/link";
import Image from "next/image";
import { BRAND, LEADERSHIP_TEAM } from "@/data/portfolioData";

export default function Footer() {
  return (
    <footer className="bg-[#102B27] text-[#F7F4ED]">
      {/* Warm Ivory Social & Direct Strip — Inspired by Editorial Lookbooks */}
      <div className="bg-[#F7F4ED] text-[#20332F] py-12 px-6 sm:px-10 lg:px-14 border-t border-[#20332F]/10">
        <div className="max-w-[1360px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-3xl sm:text-4xl text-[#20332F]">
              Let&apos;s get Social
            </h2>
            <p className="text-xl text-[#52635F] mt-1">
              Follow our latest weddings, mood boards &amp; celebrations from{" "}
              {BRAND.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="px-5 py-2.5 border border-[#20332F]/30 text-[#20332F] hover:bg-[#102B27] hover:text-[#DFC18A] hover:border-[#102B27] text-[11px] uppercase tracking-[0.18em] transition-colors"
            >
              Instagram · {BRAND.instagramHandle}
            </a>
            <a
              href={LEADERSHIP_TEAM[0].phoneHref}
              className="px-5 py-2.5 border border-[#20332F]/30 text-[#20332F] hover:bg-[#102B27] hover:text-[#DFC18A] hover:border-[#102B27] text-[11px] uppercase tracking-[0.18em] transition-colors"
            >
              Call {LEADERSHIP_TEAM[0].phone}
            </a>
            <a
              href={LEADERSHIP_TEAM[1].phoneHref}
              className="px-5 py-2.5 border border-[#20332F]/30 text-[#20332F] hover:bg-[#102B27] hover:text-[#DFC18A] hover:border-[#102B27] text-[11px] uppercase tracking-[0.18em] transition-colors"
            >
              Sales {LEADERSHIP_TEAM[1].phone}
            </a>
          </div>
        </div>
      </div>

      {/* Centered Forest Closing Statement */}
      <div className="border-t border-[#DFC18A]/30 py-16 sm:py-20 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="relative w-16 h-16 mx-auto mb-6 overflow-hidden border border-[#DFC18A]/50 bg-[#F7F4ED]">
            <Image
              src={BRAND.logo}
              alt="Opulent Event Planners Crest"
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>

          <h2 className="text-4xl sm:text-5xl text-[#F7F4ED]">
            Let&apos;s plan your celebration.
          </h2>
          <p className="text-xl sm:text-2xl text-[#F7F4ED]/80 mt-4 leading-relaxed">
            {BRAND.tagline} Explore our{" "}
            <Link
              href="/services"
              className="text-[#DFC18A] underline underline-offset-4 hover:text-white"
            >
              event planning &amp; decor services in {BRAND.location}
            </Link>{" "}
            across {BRAND.specialties.join(", ")}.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-8">
            <Link
              href="/contact"
              className="group inline-flex items-stretch bg-[#0B211E] border-b-2 border-[#DFC18A] text-[#F7F4ED] hover:bg-[#183631] transition-all duration-300"
            >
              <span className="px-7 py-3.5 text-lg tracking-[0.12em] uppercase font-medium group-hover:text-[#DFC18A] transition-colors">
                Enquire Now
              </span>
              <span
                aria-hidden="true"
                className="w-12 bg-[#DFC18A] text-[#102B27] flex items-center justify-center text-lg font-semibold transition-all duration-300 group-hover:w-14 group-hover:bg-[#F7F4ED]"
              >
                →
              </span>
            </Link>
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-2.5 pb-1.5 border-b border-[#DFC18A]/60 hover:border-[#DFC18A] text-[#F7F4ED] hover:text-[#DFC18A] text-lg tracking-[0.12em] uppercase transition-colors"
            >
              <span>View Portfolio</span>
              <span
                aria-hidden="true"
                className="text-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </Link>
          </div>

          {/* Direct Leadership Line */}
          <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-6 text-left max-w-xl mx-auto">
            {LEADERSHIP_TEAM.map((person) => (
              <div key={person.name} className="border-l border-[#DFC18A]/50 pl-4">
                <div className="text-[10px] uppercase tracking-[0.22em] text-[#DFC18A]">
                  {person.role}
                </div>
                <div className="text-lg text-[#F7F4ED] mt-0.5 font-medium">
                  {person.name}
                </div>
                <div className="text-xs text-[#F7F4ED]/70 mt-1 space-x-2">
                  <a href={person.phoneHref} className="hover:text-[#DFC18A]">
                    {person.phone}
                  </a>
                  {person.alternatePhone && (
                    <>
                      <span>·</span>
                      <a
                        href={person.alternatePhoneHref}
                        className="hover:text-[#DFC18A]"
                      >
                        {person.alternatePhone}
                      </a>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Deepest Forest Credit Bar */}
      <div className="bg-[#0B211E] py-5 px-6 sm:px-10 lg:px-14 border-t border-white/5">
        <div className="max-w-[1360px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] uppercase tracking-[0.18em] text-[#DFC18A]">
          <span>
            Curated by {BRAND.name} · {BRAND.location}
          </span>
          <span className="text-[#F7F4ED]/55">
            © {new Date().getFullYear()} {BRAND.name}
          </span>
        </div>
      </div>
    </footer>
  );
}

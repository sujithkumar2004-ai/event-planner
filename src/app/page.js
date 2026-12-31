import Image from "next/image";
import Link from "next/link";
import HeroShowcase from "@/components/HeroShowcase";
import PortfolioGallery from "@/components/PortfolioGallery";
import FaqAccordion from "@/components/FaqAccordion";
import ConsultationForm from "@/components/ConsultationForm";
import OpulentCrestLogo from "@/components/OpulentCrestLogo";
import { InstagramIcon, WhatsAppIcon, PhoneIcon } from "@/components/Icons";
import {
  BRAND,
  LEADERSHIP_TEAM,
  COMPLETE_SERVICES_LIST,
  EXPERIENCE_MOSAIC,
  PORTFOLIO_ITEMS,
  SERVICES,
  PROCESS_STEPS,
  TESTIMONIALS,
} from "@/data/portfolioData";

export default function HomePage() {
  return (
    <div className="bg-[#102B27] text-[#F7F4ED]">
      {/* HERO — Legible Typography, Clear HD Photography & Right-Hand Primary CTA */}
      <HeroShowcase />

      {/* SIGNATURE QUOTE BAND — Front & Center Positioning */}
      <section className="bg-[#0B211D] text-[#F7F4ED] py-10 sm:py-12 px-5 sm:px-10 lg:px-14 border-y border-[#E6C78B]/20">
        <div className="max-w-[1360px] mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl text-[#F7F4ED] italic font-normal leading-snug">
            &ldquo;Chennai&rsquo;s one stop shop for all your Event Needs!&rdquo;
          </h2>
          <p className="mt-2.5 text-xs sm:text-sm uppercase tracking-[0.26em] text-[#E6C78B] font-medium">
            End to End Event Planning Solutions!
          </p>
        </div>
      </section>

      {/* WARM IVORY EDITORIAL STATEMENT */}
      <section className="bg-[#F7F4ED] text-[#1C2D29] py-20 sm:py-28 px-6 sm:px-10 lg:px-14">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <span className="eyebrow text-[#9E7A3D] block mb-3">
              {BRAND.specialties.join(" · ")}
            </span>
            <h2 className="text-3xl sm:text-5xl text-[#102B27] leading-[1.15]">
              Full-service planning, far beyond decor.
            </h2>
            <p className="mt-6 text-base text-[#52635F] leading-relaxed">
              Founded by Chelsea Rawlin in Chennai, Opulent Event Planners
              orchestrates every dimension of your celebration — from gourmet
              catering, live culinary stations, music, DJs, and live bands to
              interactive games, photo-booths, ceremony rings, keepsakes, guest
              stays, and calm on-ground execution.
            </p>

            <div className="mt-8 pt-6 border-t border-[#1C2D29]/12 flex items-center gap-4">
              <OpulentCrestLogo className="w-12 h-12 text-[#9E7A3D] shrink-0" />
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-[#9E7A3D] font-semibold">
                  {BRAND.name}
                </div>
                <p className="text-sm text-[#1C2D29] mt-0.5">
                  {BRAND.tagline} · {BRAND.location}
                </p>
              </div>
            </div>
          </div>

          {/* Responsive Architectural 3-Image Composition — Showcasing Full Experience */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="sm:col-span-7 relative aspect-[4/3] sm:aspect-[3/4] bg-[#183631]">
              <Image
                src="/images/gourmet-catering.jpg"
                alt="Curated luxury catering and live culinary stations"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 60vw, 35vw"
                className="object-cover"
              />
            </div>
            <div className="sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 sm:grid-rows-2 gap-3">
              <div className="relative aspect-[4/3] sm:aspect-auto bg-[#183631]">
                <Image
                  src="/images/photobooth-keepsake-box.jpg"
                  alt="Curated photo-booth prints and event keepsakes"
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] sm:aspect-auto bg-[#183631]">
                <Image
                  src="/images/heirloom-ring-keepsake.jpg"
                  alt="Ceremony rings and heirloom botanical keepsake box"
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DEEP FOREST CURATED PORTFOLIO LOOKBOOK */}
      <section className="bg-[#102B27] text-[#F7F4ED] py-20 sm:py-24 px-6 sm:px-10 lg:px-14">
        <div className="max-w-[1360px] mx-auto">
          <PortfolioGallery
            heading="Selected Celebrations"
            maxItems={9}
            showControls
          />

          {/* Single Right-Aligned Editorial Action */}
          <div className="mt-10 flex justify-end">
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-3.5 py-1 text-[#F7F4ED] hover:text-[#E6C78B] transition-colors"
            >
              <span className="relative text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold">
                View All {PORTFOLIO_ITEMS.length} Albums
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
      </section>

      {/* WARM IVORY — COMPLETE 13-POINT SERVICES & 4 PILLARS (Zero Repetitive Card Buttons) */}
      <section className="bg-[#F7F4ED] text-[#1C2D29] py-20 sm:py-28 px-6 sm:px-10 lg:px-14">
        <div className="max-w-[1360px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#1C2D29]/12">
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                <span className="eyebrow text-[#9E7A3D] block mb-3">
                  Our Services
                </span>
                <h2 className="text-3xl sm:text-5xl text-[#102B27] leading-[1.12]">
                  We Plan, <span className="italic text-[#9E7A3D]">You Shine.</span>
                </h2>
                <p className="mt-5 text-base text-[#52635F] leading-relaxed">
                  From first venue walkthrough to final guest departure, every
                  detail is handled by one dedicated Chennai team.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3.5">
                {COMPLETE_SERVICES_LIST.map((service) => (
                  <li
                    key={service}
                    className="flex items-baseline gap-3 pb-3 border-b border-[#1C2D29]/10"
                  >
                    <span className="text-[#9E7A3D] shrink-0">—</span>
                    <p className="text-sm text-[#1C2D29] leading-snug">
                      {service}
                    </p>
                  </li>
                ))}
              </ul>

              {/* Single Right-Aligned Editorial CTA */}
              <div className="mt-8 flex justify-end">
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-3.5 py-1 text-[#0F2C27] hover:text-[#8C692D] transition-colors"
                >
                  <span className="relative text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold">
                    See Full Service Scope
                    <span className="block h-[1px] bg-[#8C692D] mt-1 origin-left scale-x-50 group-hover:scale-x-100 transition-transform duration-300" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="w-10 h-10 rounded-full bg-[#0F2C27] text-[#E6C78B] shadow-[0_6px_18px_rgba(15,44,39,0.22)] flex items-center justify-center text-base font-bold transition-transform duration-300 group-hover:scale-105 group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* 4 Editorial Service Pillars — Clean, Readable Cards Without Repetitive Buttons */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((service) => (
              <Link
                key={service.number}
                href={`/contact?style=${encodeURIComponent(service.title)}`}
                className="group bg-white border border-[#1C2D29]/10 flex flex-col hover:border-[#9E7A3D]/50 transition-colors"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#183631]">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-7 sm:p-8 flex-1">
                  <span className="eyebrow text-[#9E7A3D]">
                    {service.tagline}
                  </span>
                  <h3 className="text-2xl text-[#102B27] mt-2 leading-snug group-hover:text-[#9E7A3D] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#52635F] mt-3 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* DEEP FOREST — 4-COLUMN VISUAL TOUCHPOINT STRIP */}
      <section className="bg-[#102B27] text-[#F7F4ED] py-20 px-6 sm:px-10 lg:px-14 border-t border-white/10">
        <div className="max-w-[1360px] mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-8">
            <div>
              <span className="eyebrow text-[#DFC18A] block mb-2">
                360° Event Craft
              </span>
              <h2 className="text-3xl sm:text-4xl text-[#F7F4ED]">
                Every Detail, Curated
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="text-xs uppercase tracking-[0.18em] text-[#DFC18A] hover:text-white border-b border-[#DFC18A]/50 pb-1 transition-colors"
            >
              Full Archive →
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {EXPERIENCE_MOSAIC.map((item) => (
              <Link
                key={item.title}
                href="/portfolio"
                className="group relative aspect-[4/5] overflow-hidden bg-[#183631]"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(6,22,19,0.94) 0%, rgba(6,22,19,0.45) 48%, transparent 100%)",
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#E6C78B] text-shadow-card">
                    {item.tag}
                  </span>
                  <h3 className="text-base sm:text-xl text-[#F7F4ED] mt-1 leading-snug font-medium text-shadow-card">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WARM IVORY — LEADERSHIP, PROCESS, TESTIMONIALS & FAQ */}
      <section className="bg-[#F7F4ED] text-[#1C2D29] py-20 sm:py-28 px-6 sm:px-10 lg:px-14">
        <div className="max-w-[1360px] mx-auto">
          {/* Leadership */}
          <div className="pb-20 border-b border-[#1C2D29]/12">
            <span className="eyebrow text-[#9E7A3D] block mb-2">
              Leadership · {BRAND.location}
            </span>
            <h2 className="text-3xl sm:text-5xl text-[#102B27] mb-12">
              Meet Our Team
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {LEADERSHIP_TEAM.map((person) => (
                <div
                  key={person.name}
                  className="bg-white border border-[#1C2D29]/12 p-8 sm:p-10 flex flex-col justify-between"
                >
                  <div>
                    <span className="eyebrow text-[#9E7A3D]">{person.role}</span>
                    <h3 className="text-3xl text-[#102B27] mt-1">
                      {person.name}
                    </h3>
                    <div className="w-10 h-[1px] bg-[#9E7A3D] my-5" />
                    <p className="text-sm text-[#52635F] leading-relaxed">
                      {person.bio}
                    </p>
                  </div>

                  <div className="mt-8 pt-5 border-t border-[#1C2D29]/10 flex items-center justify-between gap-4">
                    <div className="space-y-1 text-sm">
                      <a
                        href={person.phoneHref}
                        className="inline-flex items-center gap-2 font-medium text-[#102B27] hover:text-[#9E7A3D]"
                      >
                        <PhoneIcon className="w-4 h-4 text-[#9E7A3D]" />
                        <span>{person.phone}</span>
                      </a>
                      {person.alternatePhone && (
                        <a
                          href={person.alternatePhoneHref}
                          className="flex items-center gap-2 text-xs text-[#52635F] hover:text-[#9E7A3D]"
                        >
                          <PhoneIcon className="w-3.5 h-3.5 text-[#9E7A3D]" />
                          <span>{person.alternatePhone}</span>
                        </a>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={`https://wa.me/${person.phone.replace(/[^0-9]/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`WhatsApp ${person.name}`}
                        title={`WhatsApp ${person.name}`}
                        className="w-9 h-9 border border-[#1C2D29]/20 text-[#102B27] hover:bg-[#102B27] hover:text-[#DFC18A] flex items-center justify-center transition-colors"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                      </a>
                      <a
                        href={BRAND.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                        title={person.instagram}
                        className="w-9 h-9 border border-[#1C2D29]/20 text-[#102B27] hover:bg-[#102B27] hover:text-[#DFC18A] flex items-center justify-center transition-colors"
                      >
                        <InstagramIcon className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4-Step Process */}
          <div className="py-20 border-b border-[#1C2D29]/12">
            <span className="eyebrow text-[#9E7A3D] block mb-2">
              How We Work
            </span>
            <h2 className="text-3xl sm:text-5xl text-[#102B27] mb-12">
              From Mood Board to Celebration
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {PROCESS_STEPS.map((s) => (
                <div key={s.step} className="border-t border-[#9E7A3D] pt-5">
                  <h3 className="text-xl text-[#102B27] mb-3 leading-snug">
                    {s.title}
                  </h3>
                  <p className="text-sm text-[#52635F] leading-relaxed">
                    {s.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div className="py-20 border-b border-[#1C2D29]/12">
            <span className="eyebrow text-[#9E7A3D] block mb-2">
              Client Words
            </span>
            <h2 className="text-3xl sm:text-5xl text-[#102B27] mb-12">
              Stories From Our Hosts
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {TESTIMONIALS.map((t) => (
                <blockquote
                  key={t.author}
                  className="border-l-2 border-[#9E7A3D] pl-6 flex flex-col justify-between"
                >
                  <p className="text-base text-[#1C2D29] leading-relaxed italic font-editorial">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <footer className="mt-6">
                    <div className="text-sm font-semibold text-[#102B27]">
                      {t.author}
                    </div>
                    <div className="text-[11px] uppercase tracking-[0.16em] text-[#52635F] mt-1">
                      {t.event}
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>

          {/* FAQ Preview */}
          <div className="pt-20">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <span className="eyebrow text-[#9E7A3D] block mb-2">
                  Common Questions
                </span>
                <h2 className="text-3xl sm:text-5xl text-[#102B27]">
                  Frequently Asked Questions
                </h2>
              </div>
              <Link
                href="/faq"
                className="text-xs uppercase tracking-[0.18em] text-[#102B27] hover:text-[#9E7A3D] border-b border-[#9E7A3D] pb-1 transition-colors"
              >
                All FAQs →
              </Link>
            </div>

            <FaqAccordion showFilters={false} maxItems={5} />
          </div>
        </div>
      </section>

      {/* CONSULTATION SECTION */}
      <section
        id="consultation"
        className="bg-[#EFEAE0] text-[#1C2D29] py-20 sm:py-24 px-6 sm:px-10 lg:px-14 border-t border-[#1C2D29]/10"
      >
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <span className="eyebrow text-[#9E7A3D] block mb-2">
              Private Consultation
            </span>
            <h2 className="text-3xl sm:text-5xl text-[#102B27] leading-tight">
              Begin planning your celebration.
            </h2>
            <p className="mt-4 text-base text-[#52635F] leading-relaxed">
              Share your event date, venue thoughts, and guest count. Our team
              in {BRAND.location} will prepare a tailored consultation.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="relative aspect-[3/4] bg-[#183631]">
                <Image
                  src="/images/bridal-getting-ready.jpg"
                  alt="Bridal morning celebration"
                  fill
                  sizes="(max-width: 1024px) 50vw, 20vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[3/4] bg-[#183631]">
                <Image
                  src="/images/groom-squad-editorial.jpg"
                  alt="Groom and groomsmen editorial portrait"
                  fill
                  sizes="(max-width: 1024px) 50vw, 20vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ConsultationForm />
          </div>
        </div>
      </section>
    </div>
  );
}

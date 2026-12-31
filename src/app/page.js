import Image from "next/image";
import Link from "next/link";
import HeroShowcase from "@/components/HeroShowcase";
import PortfolioGallery from "@/components/PortfolioGallery";
import FaqAccordion from "@/components/FaqAccordion";
import ConsultationForm from "@/components/ConsultationForm";
import Reveal from "@/components/Reveal";
import SplitReveal from "@/components/SplitReveal";
import EpicCtaBand from "@/components/EpicCtaBand";
import { PhoneIcon, WhatsAppIcon, InstagramIcon } from "@/components/Icons";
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
      {/* HERO — High-Clarity Full-Viewport Editorial Showcase */}
      <HeroShowcase />

      {/* WARM IVORY ABOUT US & FOUNDER EDITORIAL STATEMENT */}
      <section
        id="about"
        className="bg-[#F7F4ED] text-[#20332F] py-14 sm:py-28 px-4 sm:px-10 lg:px-14"
      >
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <Reveal className="lg:col-span-5">
            <span className="eyebrow text-[#8F6B29] block mb-3">
              About Us · {BRAND.specialties.join(" · ")}
            </span>
            <SplitReveal
              as="h2"
              text="Spaces made for"
              highlight="unforgettable moments."
              highlightClassName="text-[#8F6B29]"
              className="text-[clamp(34px,4.3vw,56px)] text-[#102B27] leading-[1.12]"
            />
            <p className="mt-6 text-[15px] text-[#52635F] leading-[1.9]">
              Founded by Chelsea Rawlin in Chennai, Opulent Event Planners
              curates every chapter of your celebration—from scouting venues and
              building mood boards to decorators, florists, caterers, guest
              accommodations, and seamless onground execution.
            </p>

            <div className="mt-8 pt-6 border-t border-[#20332F]/15 flex items-center gap-5">
              <div className="relative w-16 h-16 overflow-hidden border border-[#B69457]/50 bg-[#F7F4ED] shrink-0">
                <Image
                  src={BRAND.logo}
                  alt="Opulent Event Planners Official Crest"
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-[0.2em] text-[#8F6B29] font-medium">
                  {BRAND.name}
                </div>
                <p className="font-editorial text-[16px] text-[#20332F] mt-0.5">
                  {BRAND.tagline} · {BRAND.location}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Sharp Architectural 3-Image Editorial Composition Featuring Founder */}
          <Reveal delay={120} className="lg:col-span-7 grid grid-cols-12 gap-3">
            <div className="col-span-12 sm:col-span-7 relative aspect-[4/5] bg-[#F4F3EE] border border-[#B69457]/30 overflow-hidden">
              <Image
                src="/images/founder-chelsea-clean.jpg"
                alt="Meet the Founder — Chelsea Rawlin, Opulent Event Planners"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 60vw, 35vw"
                className="object-cover object-center"
              />
            </div>
            <div className="col-span-12 sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 sm:grid-rows-2 gap-3">
              <div className="relative aspect-[4/3] sm:aspect-auto bg-[#183631]">
                <Image
                  src="/images/candelabra-tablescape.jpg"
                  alt="Emerald and gold candelabra wedding reception dining"
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 40vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] sm:aspect-auto bg-[#183631]">
                <Image
                  src="/images/bespoke-stationery.jpg"
                  alt="Bespoke wedding invitations with wax seals and sage silk"
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 40vw, 25vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* DEEP FOREST CURATED PORTFOLIO LOOKBOOK */}
      <section className="bg-[#102B27] text-[#F7F4ED] py-14 sm:py-24 px-4 sm:px-10 lg:px-14">
        <div className="max-w-[1360px] mx-auto">
          <PortfolioGallery
            heading="Selected Celebrations"
            maxItems={9}
            showControls
          />

          <div className="mt-12 text-center">
            <Link
              href="/portfolio"
              className="inline-block px-8 py-4 border border-[#DFC18A] text-[#DFC18A] hover:bg-[#DFC18A] hover:text-[#102B27] text-[11px] uppercase tracking-[0.2em] font-medium transition-colors"
            >
              View All {PORTFOLIO_ITEMS.length} Albums
            </Link>
          </div>
        </div>
      </section>

      {/* WARM IVORY — COMPLETE 13-POINT SERVICES & CAPABILITIES */}
      <section className="bg-[#F7F4ED] text-[#20332F] py-14 sm:py-28 px-4 sm:px-10 lg:px-14">
        <div className="max-w-[1360px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#20332F]/15">
            <div className="lg:col-span-4">
              <span className="eyebrow text-[#8F6B29] block mb-3">
                Our Services
              </span>
              <SplitReveal
                as="h2"
                text="We Plan,"
                highlight="You Shine."
                highlightClassName="text-[#8F6B29]"
                className="text-[clamp(34px,4.3vw,56px)] text-[#102B27] leading-[1.12]"
              />
              <p className="mt-5 text-[15px] text-[#52635F] leading-[1.9]">
                From first venue walkthrough to final guest departure, every
                detail is handled by one dedicated team.
              </p>
              <Link
                href="/services"
                className="mt-8 inline-block px-6 py-3.5 bg-[#102B27] text-[#DFC18A] hover:bg-[#20332F] text-[11px] uppercase tracking-[0.2em] transition-colors"
              >
                Explore All Services
              </Link>
            </div>

            <div className="lg:col-span-8">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4">
                {COMPLETE_SERVICES_LIST.map((service, i) => (
                  <li
                    key={service}
                    className="pb-3 border-b border-[#20332F]/10"
                  >
                    <Reveal delay={(i % 4) * 65} className="flex items-baseline gap-4">
                      <span className="text-[11px] tracking-[0.16em] text-[#8F6B29] font-medium shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="text-[15px] text-[#20332F] leading-[1.6]">
                        {service}
                      </p>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 4 Editorial Service Pillars */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.number} delay={idx * 90}>
                <article className="group h-full bg-white border border-[#20332F]/12 flex flex-col transition-shadow duration-500 hover:shadow-xl">
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#183631]">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="eyebrow text-[#8F6B29]">
                        {service.number} · {service.tagline}
                      </span>
                      <h3 className="text-[25px] text-[#102B27] mt-2 leading-[1.25]">
                        {service.title}
                      </h3>
                      <p className="text-[14px] text-[#52635F] mt-3 leading-[1.75]">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* DEEP FOREST — 4-COLUMN VISUAL TOUCHPOINT STRIP (Portrait 4:5 Lookbook) */}
      <section className="bg-[#102B27] text-[#F7F4ED] py-14 sm:py-20 px-4 sm:px-10 lg:px-14 border-t border-white/10">
        <div className="max-w-[1360px] mx-auto">
          <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6">
            <div>
              <span className="eyebrow text-[#DFC18A] block mb-2">
                360° Event Craft
              </span>
              <SplitReveal
                as="h2"
                text="Every Detail,"
                highlight="Curated"
                className="text-[clamp(30px,3.8vw,46px)] text-[#F7F4ED] leading-[1.12]"
              />
            </div>
            <Link
              href="/portfolio"
              className="text-[11px] uppercase tracking-[0.2em] text-[#DFC18A] hover:text-white underline underline-offset-8"
            >
              Full Archive →
            </Link>
          </div>

          {/* Seamless Edge-to-Edge Editorial Collage (Zero Gap Between Photos) */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-0">
            {EXPERIENCE_MOSAIC.map((item, idx) => {
              const aspects = [
                "aspect-[4/5]",
                "aspect-[4/3]",
                "aspect-[3/4]",
                "aspect-[16/10]",
                "aspect-[1/1]",
                "aspect-[4/3]",
                "aspect-[5/6]",
                "aspect-[3/2]",
              ];
              return (
                <Reveal
                  key={item.title}
                  variant="clip"
                  delay={(idx % 3) * 90}
                  className="m-0 break-inside-avoid"
                >
                  <Link
                    href="/portfolio"
                    className={`group relative block ${aspects[idx % aspects.length]} overflow-hidden bg-[#183631]`}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(8,28,25,0.9) 0%, rgba(8,28,25,0.2) 42%, transparent 100%)",
                      }}
                    />
                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 transition-transform duration-500 ease-out group-hover:-translate-y-1">
                      <span className="block text-[9px] sm:text-[10px] uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#DFC18A]">
                        {item.tag}
                      </span>
                      <h3 className="text-[18px] sm:text-[22px] text-[#F7F4ED] mt-1 leading-[1.25]">
                        {item.title}
                      </h3>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* WARM IVORY — LEADERSHIP & PROCESS */}
      <section className="bg-[#F7F4ED] text-[#20332F] py-14 sm:py-28 px-4 sm:px-10 lg:px-14">
        <div className="max-w-[1360px] mx-auto">
          {/* Leadership */}
          <div className="pb-20 border-b border-[#20332F]/15">
            <span className="eyebrow text-[#8F6B29] block mb-2">
              Leadership · {BRAND.location}
            </span>
            <SplitReveal
              as="h2"
              text="Meet Our"
              highlight="Team"
              highlightClassName="text-[#8F6B29]"
              className="text-[clamp(34px,4.3vw,56px)] text-[#102B27] mb-12 leading-[1.12]"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {LEADERSHIP_TEAM.map((person, idx) => (
                <Reveal key={person.name} delay={idx * 100}>
                <div
                  className="h-full bg-white border border-[#20332F]/15 p-8 sm:p-10 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-4 sm:gap-5">
                      {person.image && (
                        <div className="relative w-16 h-20 sm:w-20 sm:h-24 shrink-0 overflow-hidden border border-[#B69457]/45 bg-[#F7F4ED]">
                          <Image
                            src={person.image}
                            alt={`${person.name} — ${person.role}`}
                            fill
                            sizes="80px"
                            className="object-cover object-top"
                          />
                        </div>
                      )}
                      <div>
                        <span className="eyebrow text-[#8F6B29]">{person.role}</span>
                        <h3 className="text-[28px] text-[#102B27] mt-1">
                          {person.name}
                        </h3>
                      </div>
                    </div>
                    <div className="w-12 h-[1px] bg-[#B69457] my-5" />
                    <p className="text-[14px] text-[#52635F] leading-[1.8]">
                      {person.bio}
                    </p>
                  </div>

                  <div className="mt-7 sm:mt-8 pt-5 border-t border-[#20332F]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
                    <div className="space-y-1.5">
                      <a
                        href={person.phoneHref}
                        className="inline-flex items-center gap-2 font-medium text-[#102B27] hover:text-[#8F6B29]"
                      >
                        <PhoneIcon className="w-4 h-4 text-[#8F6B29]" />
                        <span>{person.phone}</span>
                      </a>
                      {person.alternatePhone && (
                        <a
                          href={person.alternatePhoneHref}
                          className="flex items-center gap-2 text-xs text-[#52635F] hover:text-[#8F6B29]"
                        >
                          <PhoneIcon className="w-3.5 h-3.5 text-[#8F6B29]" />
                          <span>{person.alternatePhone}</span>
                        </a>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={`https://wa.me/${person.phone.replace(/[^0-9]/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`WhatsApp ${person.name}`}
                        title={`WhatsApp ${person.phone}`}
                        className="w-9 h-9 border border-[#20332F]/20 text-[#102B27] hover:bg-[#102B27] hover:text-[#DFC18A] flex items-center justify-center transition-colors"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                      </a>
                      <a
                        href={BRAND.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                        title={person.instagram}
                        className="w-9 h-9 border border-[#20332F]/20 text-[#102B27] hover:bg-[#102B27] hover:text-[#DFC18A] flex items-center justify-center transition-colors"
                      >
                        <InstagramIcon className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* 4-Step Process */}
          <div className="py-20 border-b border-[#20332F]/15">
            <span className="eyebrow text-[#8F6B29] block mb-2">
              How We Work
            </span>
            <SplitReveal
              as="h2"
              text="From Mood Board to"
              highlight="Celebration"
              highlightClassName="text-[#8F6B29]"
              className="text-[clamp(34px,4.3vw,56px)] text-[#102B27] mb-12 leading-[1.12]"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {PROCESS_STEPS.map((s, idx) => (
                <Reveal key={s.step} delay={idx * 80} className="border-t border-[#B69457] pt-5">
                  <span className="eyebrow text-[#8F6B29]">Step {s.step}</span>
                  <h3 className="text-[22px] text-[#102B27] mt-2 mb-3">
                    {s.title}
                  </h3>
                  <p className="text-[14px] text-[#52635F] leading-[1.75]">
                    {s.description}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div className="py-20 border-b border-[#20332F]/15">
            <span className="eyebrow text-[#8F6B29] block mb-2">
              Client Words
            </span>
            <SplitReveal
              as="h2"
              text="Stories From Our"
              highlight="Hosts"
              highlightClassName="text-[#8F6B29]"
              className="text-[clamp(34px,4.3vw,56px)] text-[#102B27] mb-12 leading-[1.12]"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {TESTIMONIALS.map((t, idx) => (
                <Reveal key={t.author} delay={idx * 90}>
                  <blockquote className="h-full border-l-2 border-[#B69457] pl-6 flex flex-col justify-between">
                    <p className="font-editorial text-[20px] text-[#20332F] leading-[1.5]">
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
                </Reveal>
              ))}
            </div>
          </div>

          {/* FAQ Preview */}
          <div className="pt-20">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <span className="eyebrow text-[#8F6B29] block mb-2">
                  Common Questions
                </span>
                <SplitReveal
                  as="h2"
                  text="Frequently Asked"
                  highlight="Questions"
                  highlightClassName="text-[#8F6B29]"
                  className="text-[clamp(34px,4.3vw,56px)] text-[#102B27] leading-[1.12]"
                />
              </div>
              <Link
                href="/faq"
                className="text-[11px] uppercase tracking-[0.18em] text-[#102B27] hover:text-[#8F6B29] border-b border-[#8F6B29] pb-1.5 transition-colors"
              >
                View All FAQs →
              </Link>
            </div>

            <FaqAccordion showFilters={false} maxItems={5} />
          </div>
        </div>
      </section>

      {/* CONSULTATION SECTION */}
      <section
        id="consultation"
        className="bg-[#EFEAE0] text-[#20332F] py-14 sm:py-24 px-4 sm:px-10 lg:px-14 border-t border-[#20332F]/10"
      >
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-5">
            <span className="eyebrow text-[#8F6B29] block mb-2">
              Private Consultation
            </span>
            <SplitReveal
              as="h2"
              text="Begin planning your"
              highlight="celebration."
              highlightClassName="text-[#8F6B29]"
              className="text-[clamp(34px,4.3vw,56px)] text-[#102B27] leading-[1.12]"
            />
            <p className="mt-4 text-[15px] text-[#52635F] leading-[1.9]">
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
          </Reveal>

          <div className="lg:col-span-7">
            <ConsultationForm />
          </div>
        </div>
      </section>

      {/* EPIC.NET-INSPIRED OVERSIZED SVG RING CTA BAND */}
      <EpicCtaBand />
    </div>
  );
}

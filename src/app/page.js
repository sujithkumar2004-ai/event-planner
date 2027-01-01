import Image from "next/image";
import Link from "next/link";
import HeroShowcase from "@/components/HeroShowcase";
import PortfolioGallery from "@/components/PortfolioGallery";
import FaqAccordion from "@/components/FaqAccordion";
import ConsultationForm from "@/components/ConsultationForm";
import Reveal from "@/components/Reveal";
import SplitReveal from "@/components/SplitReveal";
import {
  BRAND,
  PORTFOLIO_ITEMS,
  SERVICES,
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
                src="/images/founder-chelsea-new.jpg"
                alt="Meet the Founder — Chelsea Rawlin, Founder of Opulent Event Planners"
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

      {/* WARM IVORY — EDITORIAL SERVICES OVERVIEW */}
      <section className="bg-[#F7F4ED] text-[#20332F] py-14 sm:py-24 px-4 sm:px-10 lg:px-14">
        <div className="max-w-[1360px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#20332F]/15">
            <div className="max-w-xl">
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
              <p className="mt-4 text-[15px] text-[#52635F] leading-[1.9]">
                From first venue walkthrough to final guest departure, every
                detail is handled by one dedicated team.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-block px-6 py-3.5 bg-[#102B27] text-[#DFC18A] hover:bg-[#20332F] text-[11px] uppercase tracking-[0.2em] transition-colors shrink-0 self-start md:self-end"
            >
              Explore All Services →
            </Link>
          </div>

          {/* 4 Editorial Service Pillars */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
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

      {/* WARM IVORY — TESTIMONIALS & FAQ PREVIEW */}
      <section className="bg-[#F7F4ED] text-[#20332F] pb-16 sm:pb-24 px-4 sm:px-10 lg:px-14 border-t border-[#20332F]/10">
        <div className="max-w-[1360px] mx-auto">
          {/* Testimonials */}
          <div className="py-16 sm:py-20 border-b border-[#20332F]/15">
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
          <div className="pt-16 sm:pt-20">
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

            <FaqAccordion showFilters={false} maxItems={4} />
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
    </div>
  );
}

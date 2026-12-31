import Image from "next/image";
import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";
import Reveal from "@/components/Reveal";
import SplitReveal from "@/components/SplitReveal";
import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { BRAND, LEADERSHIP_TEAM } from "@/data/portfolioData";

export const metadata = {
  title: "FAQs — Opulent Event Planners | Chennai, India",
  description:
    "Frequently asked questions about wedding planning, social events, corporate galas, PR events, workshops, venues, mood boards, and logistics with Opulent Event Planners.",
};

export default function FaqPage() {
  return (
    <div className="bg-[#F7F4ED] text-[#20332F]">
      {/* HD Deep Forest Banner */}
      <section className="relative min-h-[280px] sm:min-h-[400px] flex items-end px-4 sm:px-10 lg:px-14 pt-28 sm:pt-32 pb-12 sm:pb-14 overflow-hidden bg-[#081C19] text-[#F7F4ED]">
        <Image
          src="/images/floral-stage-aisle.jpg"
          alt="Opulent Event Planners floral wedding stage"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(8, 28, 25, 0.82) 0%, rgba(8, 28, 25, 0.42) 52%, rgba(8, 28, 25, 0.1) 100%)",
          }}
        />
        <div className="relative z-10 max-w-[1360px] mx-auto w-full">
          <span className="eyebrow text-[#DFC18A] block mb-3">
            {BRAND.name} · {BRAND.location}
          </span>
          <SplitReveal
            as="h1"
            immediate
            baseDelay={580}
            stagger={75}
            text="Frequently Asked"
            highlight="Questions"
            className="text-[clamp(44px,6vw,78px)] text-[#F7F4ED] leading-[1.04]"
          />
          <p className="mt-4 text-[16px] leading-[1.8] text-[#F1EEE7] max-w-[580px] animate-hero-fade-delay">
            Everything you need to know about planning your wedding, social
            celebration, corporate gala, PR event, or workshop with us.
          </p>
        </div>
      </section>

      {/* Interactive FAQ Section */}
      <section className="px-4 sm:px-10 lg:px-14 py-14 sm:py-20">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <Reveal className="lg:col-span-8">
            <FaqAccordion showFilters />
          </Reveal>

          {/* Right Direct Concierge Box */}
          <Reveal delay={120} className="lg:col-span-4">
          <aside className="bg-white border border-[#20332F]/15 border-t-[3px] border-t-[#102B27] p-6 sm:p-8 space-y-6">
            <div>
              <span className="eyebrow text-[#8F6B29] block">
                Still Have Questions?
              </span>
              <h2 className="text-[26px] text-[#102B27] mt-1 leading-[1.2]">
                Speak directly with our team
              </h2>
              <p className="text-[14px] text-[#52635F] mt-3 leading-[1.8]">
                Every celebration is unique. Reach out to Chelsea or Sudhakar
                for a personal walkthrough of venues, timelines, and bespoke
                mood boards.
              </p>
            </div>

            <div className="divide-y divide-[#20332F]/10 border-t border-[#20332F]/12">
              {LEADERSHIP_TEAM.map((person) => (
                <div
                  key={person.name}
                  className="py-4 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-[#8F6B29]">
                      {person.role}
                    </span>
                    <span className="block font-editorial text-[19px] text-[#102B27] mt-0.5 leading-snug">
                      {person.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={person.phoneHref}
                      aria-label={`Call ${person.name} at ${person.phone}`}
                      title={`Call ${person.phone}`}
                      className="w-9 h-9 border border-[#20332F]/20 text-[#102B27] hover:bg-[#102B27] hover:text-[#DFC18A] hover:border-[#102B27] flex items-center justify-center transition-colors"
                    >
                      <PhoneIcon className="w-4 h-4" />
                    </a>
                    <a
                      href={`https://wa.me/${person.phone.replace(/[^0-9]/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp ${person.name}`}
                      title={`WhatsApp ${person.phone}`}
                      className="w-9 h-9 border border-[#20332F]/20 text-[#102B27] hover:bg-[#102B27] hover:text-[#DFC18A] hover:border-[#102B27] flex items-center justify-center transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/contact#enquiry-form"
              className="group w-full inline-flex items-stretch justify-between bg-[#102B27] border-b-2 border-[#DFC18A] text-[#F7F4ED] hover:bg-[#183631] transition-colors"
            >
              <span className="px-6 py-3.5 text-[11px] tracking-[0.18em] uppercase">
                Enquire Now
              </span>
              <span
                aria-hidden="true"
                className="w-12 bg-[#DFC18A] text-[#102B27] flex items-center justify-center text-lg font-semibold"
              >
                →
              </span>
            </Link>
          </aside>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

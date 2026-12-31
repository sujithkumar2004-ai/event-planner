import Image from "next/image";
import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";
import { InstagramIcon, WhatsAppIcon, PhoneIcon } from "@/components/Icons";
import { BRAND, LEADERSHIP_TEAM } from "@/data/portfolioData";

export const metadata = {
  title: "FAQs — Opulent Event Planners | Chennai, India",
  description:
    "Frequently asked questions about wedding planning, social events, corporate galas, PR events, workshops, venues, mood boards, and logistics with Opulent Event Planners.",
};

export default function FaqPage() {
  return (
    <div className="bg-[#F7F4ED] text-[#1C2D29]">
      {/* HD Deep Forest Banner */}
      <section className="relative min-h-[340px] sm:min-h-[400px] flex items-end px-6 sm:px-10 lg:px-14 pt-32 pb-14 overflow-hidden bg-[#081C19] text-[#F7F4ED]">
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
              "linear-gradient(90deg, rgba(8, 28, 25, 0.84) 0%, rgba(8, 28, 25, 0.44) 52%, rgba(8, 28, 25, 0.12) 100%)",
          }}
        />
        <div className="relative z-10 max-w-[1360px] mx-auto w-full">
          <span className="eyebrow text-[#E6C78B] block mb-3 text-shadow-hero">
            {BRAND.name} · {BRAND.location}
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl text-[#F7F4ED] leading-[1.1] text-shadow-hero">
            Frequently Asked{" "}
            <span className="italic text-[#E6C78B]">Questions</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#F7F4ED] max-w-2xl leading-relaxed text-shadow-hero">
            Everything you need to know about planning your wedding, social
            celebration, corporate gala, PR event, or workshop with us.
          </p>
        </div>
      </section>

      {/* Interactive FAQ Section */}
      <section className="px-6 sm:px-10 lg:px-14 py-20">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-8">
            <FaqAccordion showFilters />
          </div>

          {/* Right Direct Concierge Box with Right-Aligned Primary CTA */}
          <aside className="lg:col-span-4 bg-white border border-[#1C2D29]/12 border-t-[3px] border-t-[#102B27] p-8 space-y-6">
            <div>
              <span className="eyebrow text-[#9E7A3D] block">
                Still Have Questions?
              </span>
              <h2 className="text-2xl text-[#102B27] mt-1.5 leading-snug">
                Speak directly with our team
              </h2>
              <p className="text-sm text-[#52635F] mt-3 leading-relaxed">
                Every celebration is unique. Reach out to Chelsea or Sudhakar
                for a personal walkthrough of venues, timelines, and bespoke
                mood boards.
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-[#1C2D29]/10">
              {LEADERSHIP_TEAM.map((person) => (
                <div
                  key={person.name}
                  className="flex items-center justify-between gap-3"
                >
                  <div>
                    <span className="block text-xs uppercase tracking-[0.14em] text-[#9E7A3D] font-semibold">
                      {person.name} · {person.role}
                    </span>
                    <a
                      href={person.phoneHref}
                      className="inline-flex items-center gap-1.5 text-sm text-[#102B27] hover:text-[#9E7A3D] mt-0.5"
                    >
                      <PhoneIcon className="w-3.5 h-3.5 text-[#9E7A3D]" />
                      <span>{person.phone}</span>
                    </a>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={`https://wa.me/${person.phone.replace(/[^0-9]/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp ${person.name}`}
                      className="w-9 h-9 border border-[#1C2D29]/20 text-[#102B27] hover:bg-[#102B27] hover:text-[#DFC18A] flex items-center justify-center transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                    </a>
                    <a
                      href={BRAND.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="w-9 h-9 border border-[#1C2D29]/20 text-[#102B27] hover:bg-[#102B27] hover:text-[#DFC18A] flex items-center justify-center transition-colors"
                    >
                      <InstagramIcon className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-2">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3.5 py-1 text-[#0F2C27] hover:text-[#8C692D] transition-colors"
              >
                <span className="relative text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold">
                  Plan Your Event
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
          </aside>
        </div>
      </section>
    </div>
  );
}

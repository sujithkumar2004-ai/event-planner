import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SplitReveal from "@/components/SplitReveal";
import { PhoneIcon, WhatsAppIcon, InstagramIcon } from "@/components/Icons";
import { BRAND, LEADERSHIP_TEAM } from "@/data/portfolioData";

export const metadata = {
  title: "Team — Opulent Event Planners | Chennai, India",
  description:
    "Meet Founder Chelsea Rawlin and Sales & Marketing Head Sudhakar Samuel — the leadership team behind Opulent Event Planners in Chennai.",
};

export default function TeamPage() {
  const [founder, salesHead] = LEADERSHIP_TEAM;

  return (
    <div className="bg-[#F7F4ED] text-[#20332F]">
      {/* Deep Forest Header Strip */}
      <section className="bg-[#102B27] text-[#F7F4ED] pt-28 sm:pt-36 pb-12 sm:pb-16 px-4 sm:px-10 lg:px-14 border-b border-[#DFC18A]/25">
        <div className="max-w-[1360px] mx-auto">
          <span className="eyebrow text-[#DFC18A] block mb-3">
            {BRAND.name} · {BRAND.location}
          </span>
          <SplitReveal
            as="h1"
            immediate
            baseDelay={580}
            stagger={75}
            text="Meet Our"
            highlight="Team"
            className="text-[clamp(44px,5.5vw,72px)] text-[#F7F4ED] leading-[1.04]"
          />
          <p className="mt-4 text-[16px] leading-[1.8] text-[#F1EEE7] max-w-[580px] animate-hero-fade-delay">
            The creative vision and dedicated leadership orchestrating every
            wedding, social milestone, corporate gala, PR launch, and workshop.
          </p>
        </div>
      </section>

      {/* Founder Feature Spotlight */}
      <section className="px-4 sm:px-10 lg:px-14 py-14 sm:py-24 border-b border-[#20332F]/12">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <Reveal
            variant="clip"
            className="lg:col-span-5 relative aspect-[4/5] bg-[#F4F3EE] border border-[#B69457]/35 overflow-hidden"
          >
            <Image
              src="/images/founder-chelsea-new.jpg"
              alt={`${founder.name} — ${founder.role}, ${BRAND.name}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-center"
            />
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7 space-y-6">
            <div>
              <span className="eyebrow text-[#8F6B29] block">
                {founder.role} · {BRAND.name}
              </span>
              <h2 className="text-[clamp(34px,4.3vw,54px)] text-[#102B27] mt-2 leading-[1.1]">
                {founder.name}
              </h2>
            </div>

            <div className="w-14 h-[1px] bg-[#B69457]" />

            <p className="text-[15px] text-[#52635F] leading-[1.9] max-w-xl">
              {founder.bio}
            </p>

            <p className="text-[15px] text-[#52635F] leading-[1.9] max-w-xl">
              Guided by our vision — to create no two events in the same way and
              to curate each celebration with its own story and meaning —
              Chelsea leads concept design, mood boarding, vendor curation, and
              on-ground creative direction.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-3">
              <a
                href={founder.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#102B27] text-[#DFC18A] hover:bg-[#1B3F39] text-[12px] tracking-[0.06em] transition-colors"
              >
                <PhoneIcon className="w-4 h-4" />
                <span>{founder.phone}</span>
              </a>
              <a
                href={`https://wa.me/${founder.phone.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#20332F]/20 text-[#102B27] hover:border-[#102B27] text-[12px] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#065F46]" />
                <span>WhatsApp</span>
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-11 h-11 border border-[#20332F]/20 text-[#102B27] hover:bg-[#102B27] hover:text-[#DFC18A] flex items-center justify-center transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Sales & Marketing Leadership */}
      <section className="px-4 sm:px-10 lg:px-14 py-14 sm:py-20">
        <div className="max-w-[1360px] mx-auto">
          <Reveal className="bg-white border border-[#20332F]/15 border-t-[3px] border-t-[#102B27] p-7 sm:p-11 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="eyebrow text-[#8F6B29] block">
                {salesHead.role}
              </span>
              <h2 className="text-[30px] sm:text-[38px] text-[#102B27] mt-1 leading-tight">
                {salesHead.name}
              </h2>
              <p className="text-[15px] text-[#52635F] leading-[1.85] mt-4">
                {salesHead.bio}
              </p>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-3 shrink-0">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={salesHead.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#102B27] text-[#DFC18A] hover:bg-[#1B3F39] text-[12px] tracking-[0.06em] transition-colors"
                >
                  <PhoneIcon className="w-4 h-4" />
                  <span>{salesHead.phone}</span>
                </a>
                <a
                  href={`https://wa.me/${salesHead.phone.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 border border-[#20332F]/20 text-[#102B27] hover:border-[#102B27] text-[12px] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#065F46]" />
                  <span>WhatsApp</span>
                </a>
              </div>
              {salesHead.alternatePhone && (
                <a
                  href={salesHead.alternatePhoneHref}
                  className="inline-flex items-center gap-1.5 text-[13px] text-[#52635F] hover:text-[#8F6B29]"
                >
                  <PhoneIcon className="w-3.5 h-3.5 text-[#8F6B29]" />
                  <span>Alternate: {salesHead.alternatePhone}</span>
                </a>
              )}
            </div>
          </Reveal>

          <div className="mt-12 text-center">
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center gap-2.5 pb-1.5 border-b border-[#8F6B29] text-[12px] uppercase tracking-[0.18em] text-[#102B27] hover:text-[#8F6B29] transition-colors"
            >
              <span>Start Planning With Our Team</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

import Image from "next/image";
import ConsultationForm from "@/components/ConsultationForm";
import Reveal from "@/components/Reveal";
import SplitReveal from "@/components/SplitReveal";
import {
  PhoneIcon,
  WhatsAppIcon,
  InstagramIcon,
  MapPinIcon,
} from "@/components/Icons";
import { BRAND, LEADERSHIP_TEAM } from "@/data/portfolioData";

export const metadata = {
  title: "Contact — Opulent Event Planners | Chennai, India",
  description:
    "Connect with Founder Chelsea Rawlin and Sales & Marketing Head Sudhakar Samuel at Opulent Event Planners in Chennai, India.",
};

export default async function ContactPage({ searchParams }) {
  const params = await searchParams;
  const style = typeof params?.style === "string" ? params.style : "";

  return (
    <div className="bg-[#F7F4ED] text-[#20332F]">
      {/* Dark Forest Header Strip */}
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
            text="Enquire"
            highlight="Now"
            className="text-[clamp(44px,5.5vw,72px)] text-[#F7F4ED] leading-[1.04]"
          />
          <p className="mt-4 text-[16px] leading-[1.8] text-[#F1EEE7] max-w-[580px] animate-hero-fade-delay">
            {BRAND.tagline} Connect directly with our founder or sales team, or
            share your event brief below.
          </p>
        </div>
      </section>

      {/* Stacked Contact Layout: Enquiry Form on Top, Direct Leadership Contacts Below */}
      <section className="px-4 sm:px-10 lg:px-14 py-12 sm:py-20">
        <div className="max-w-[1360px] mx-auto flex flex-col gap-10 sm:gap-14">
          {/* Top: Enquiry Form */}
          <Reveal className="w-full">
            <div id="enquiry-form" className="w-full scroll-mt-28">
              <ConsultationForm defaultStyle={style} />
            </div>
          </Reveal>

          {/* Below: Direct Contacts with Flex Row for Leadership Cards */}
          <Reveal delay={100} className="w-full space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#20332F]/15">
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 overflow-hidden border border-[#B69457]/50 bg-[#F7F4ED] shrink-0">
                  <Image
                    src={BRAND.logo}
                    alt="Opulent Event Planners Crest"
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="font-editorial text-xl text-[#102B27]">
                    {BRAND.name}
                  </div>
                  <div className="text-[11px] uppercase tracking-[0.18em] text-[#8F6B29] mt-0.5">
                    {BRAND.specialties.join(" · ")}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 text-sm text-[#20332F]">
                <MapPinIcon className="w-4 h-4 text-[#8F6B29] shrink-0" />
                <span>{BRAND.location}</span>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-6 items-stretch">
              {LEADERSHIP_TEAM.map((person) => (
                <div
                  key={person.name}
                  className="flex-1 bg-white border border-[#20332F]/15 border-t-[2px] border-t-[#102B27] p-6 sm:p-8 flex flex-col justify-between gap-6"
                >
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
                    <div className="min-w-0">
                      <span className="eyebrow text-[#8F6B29]">
                        {person.role}
                      </span>
                      <h2 className="text-[26px] sm:text-3xl text-[#102B27] mt-1">
                        {person.name}
                      </h2>
                      <p className="text-[13px] text-[#52635F] leading-[1.7] mt-2">
                        {person.bio}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#20332F]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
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
                        title={BRAND.instagramHandle}
                        className="w-9 h-9 border border-[#20332F]/20 text-[#102B27] hover:bg-[#102B27] hover:text-[#DFC18A] flex items-center justify-center transition-colors"
                      >
                        <InstagramIcon className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

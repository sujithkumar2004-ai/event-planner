import Image from "next/image";
import ConsultationForm from "@/components/ConsultationForm";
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
          <h1 className="text-[clamp(44px,5.5vw,72px)] text-[#F7F4ED] leading-[1.04]">
            Enquire Now
          </h1>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#F1EEE7] max-w-[580px]">
            {BRAND.tagline} Connect directly with our founder or sales team, or
            share your event brief below.
          </p>
        </div>
      </section>

      {/* Stacked Contact Layout: Enquiry Form on Top, Direct Leadership Contacts Below */}
      <section className="px-4 sm:px-10 lg:px-14 py-12 sm:py-20">
        <div className="max-w-4xl mx-auto flex flex-col gap-10 sm:gap-14">
          {/* Top: Enquiry Form */}
          <div className="w-full">
            <ConsultationForm defaultStyle={style} />
          </div>

          {/* Below: Direct Contacts Stacked Vertically */}
          <div className="w-full space-y-6">
            <div className="flex items-center gap-4 pb-6 border-b border-[#20332F]/15">
              <div className="relative w-16 h-16 overflow-hidden border border-[#B69457]/50 bg-[#F7F4ED] shrink-0">
                <Image
                  src={BRAND.logo}
                  alt="Opulent Event Planners Crest"
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div>
                <div className="text-base font-semibold text-[#102B27]">
                  {BRAND.name}
                </div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-[#8F6B29] mt-0.5">
                  {BRAND.specialties.join(" · ")}
                </div>
              </div>
            </div>

            {LEADERSHIP_TEAM.map((person) => (
              <div
                key={person.name}
                className="bg-white border border-[#20332F]/15 p-5 sm:p-7"
              >
                <span className="eyebrow text-[#8F6B29]">{person.role}</span>
                <h2 className="text-[26px] sm:text-3xl text-[#102B27] mt-1">{person.name}</h2>
                <div className="mt-4 pt-4 border-t border-[#20332F]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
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

            <div className="bg-[#EFEAE0] border border-[#20332F]/12 p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
              <div className="flex items-center gap-2.5 text-[#20332F]">
                <MapPinIcon className="w-4 h-4 text-[#8F6B29] shrink-0" />
                <span className="text-base">{BRAND.location}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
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
                <a
                  href="https://wa.me/919940014000"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  title="WhatsApp +91 9940014000"
                  className="w-9 h-9 border border-[#20332F]/20 text-[#102B27] hover:bg-[#102B27] hover:text-[#DFC18A] flex items-center justify-center transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

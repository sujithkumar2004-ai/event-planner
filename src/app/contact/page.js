import Image from "next/image";
import ConsultationForm from "@/components/ConsultationForm";
import { BRAND, LEADERSHIP_TEAM } from "@/data/portfolioData";

export const metadata = {
  title: "Contact — Opulent Event Planners | Chennai, India",
  description:
    "Connect with Founder Chelsea Rawlin and Sales & Marketing lead Sudhakar Samuel at Opulent Event Planners in Chennai, India.",
};

export default async function ContactPage({ searchParams }) {
  const params = await searchParams;
  const style = typeof params?.style === "string" ? params.style : "";

  return (
    <div className="bg-[#F7F4ED] text-[#20332F]">
      {/* Dark Forest Header Strip */}
      <section className="bg-[#102B27] text-[#F7F4ED] pt-36 pb-16 px-6 sm:px-10 lg:px-14 border-b border-[#DFC18A]/25">
        <div className="max-w-[1360px] mx-auto">
          <span className="eyebrow text-[#DFC18A] block mb-3">
            {BRAND.name} · {BRAND.location}
          </span>
          <h1 className="text-5xl sm:text-6xl text-[#F7F4ED]">
            Enquire Now
          </h1>
          <p className="mt-3 text-2xl text-[#F7F4ED]/80 max-w-2xl">
            {BRAND.tagline} Connect directly with our founder or sales team, or
            share your event brief below.
          </p>
        </div>
      </section>

      {/* Main Split Contact Layout */}
      <section className="px-6 sm:px-10 lg:px-14 py-20">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Direct Contacts */}
          <div className="lg:col-span-5 space-y-6">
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
                <div className="text-sm font-semibold text-[#102B27]">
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
                className="bg-white border border-[#20332F]/15 p-7"
              >
                <span className="eyebrow text-[#8F6B29]">{person.role}</span>
                <h2 className="text-3xl text-[#102B27] mt-1">{person.name}</h2>
                <div className="mt-4 pt-4 border-t border-[#20332F]/10 space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="eyebrow text-[#52635F]">Contact No</span>
                    <a
                      href={person.phoneHref}
                      className="font-medium text-[#102B27] hover:text-[#8F6B29]"
                    >
                      {person.phone}
                    </a>
                  </div>
                  {person.alternatePhone && (
                    <div className="flex items-center justify-between">
                      <span className="eyebrow text-[#52635F]">
                        Alternate No
                      </span>
                      <a
                        href={person.alternatePhoneHref}
                        className="font-medium text-[#102B27] hover:text-[#8F6B29]"
                      >
                        {person.alternatePhone}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}

            <div className="bg-[#EFEAE0] border border-[#20332F]/12 p-7 space-y-3 text-sm">
              <div>
                <span className="eyebrow text-[#8F6B29] block">Instagram</span>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#102B27] font-medium hover:text-[#8F6B29]"
                >
                  {BRAND.instagramHandle} ↗
                </a>
              </div>
              <div>
                <span className="eyebrow text-[#8F6B29] block">Location</span>
                <p className="text-xl text-[#20332F]">{BRAND.location}</p>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <ConsultationForm defaultStyle={style} />
          </div>
        </div>
      </section>
    </div>
  );
}

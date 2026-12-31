import Image from "next/image";
import ConsultationForm from "@/components/ConsultationForm";
import {
  InstagramIcon,
  WhatsAppIcon,
  PhoneIcon,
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
    <div className="bg-[#F7F4ED] text-[#162622]">
      {/* HD Atmospheric Hero Banner */}
      <section className="relative min-h-[360px] sm:min-h-[420px] flex items-end px-5 sm:px-10 lg:px-14 pt-32 pb-24 overflow-hidden bg-[#081C19] text-[#F7F4ED]">
        <Image
          src="/images/catering-buffet.jpg"
          alt="Opulent Event Planners luxury hospitality and event planning in Chennai"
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
              "linear-gradient(90deg, rgba(6, 22, 19, 0.88) 0%, rgba(6, 22, 19, 0.56) 54%, rgba(6, 22, 19, 0.22) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(6, 22, 19, 0.9) 0%, transparent 55%)",
          }}
        />

        <div className="relative z-10 max-w-[1360px] mx-auto w-full">
          <span className="eyebrow text-[#E6C78B] block mb-3 text-shadow-hero">
            {BRAND.name} · {BRAND.location}
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl text-[#F7F4ED] leading-[1.08] text-shadow-hero">
            Let&apos;s Plan Your{" "}
            <span className="italic text-[#E6C78B]">Celebration.</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#F7F4ED]/90 max-w-2xl leading-relaxed text-shadow-hero">
            {BRAND.tagline} Connect directly with our leadership team or share
            your brief below — we respond personally within 12 hours.
          </p>
        </div>
      </section>

      {/* Floating Split Concierge Section: Deep Forest Card Left + Elevated White 3-Step Form Right */}
      <section className="relative z-20 -mt-12 px-5 sm:px-10 lg:px-14 pb-24">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Unified Dark Forest Concierge Panel */}
          <aside className="lg:col-span-5 bg-gradient-to-b from-[#0F2C27] via-[#0C231F] to-[#081A17] text-[#F7F4ED] rounded-xl border border-[#E6C78B]/20 shadow-[0_24px_60px_rgba(8,28,25,0.2)] p-7 sm:p-9 space-y-6">
            {/* Direct Leadership Cards */}
            <div className="space-y-4">

              {LEADERSHIP_TEAM.map((person) => (
                <div
                  key={person.name}
                  className="rounded-lg bg-white/[0.04] border border-white/10 p-5 space-y-3.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-[#E6C78B]">
                        {person.role}
                      </span>
                      <h3 className="text-2xl text-[#F7F4ED] mt-0.5">
                        {person.name}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={`https://wa.me/${person.phone.replace(/[^0-9]/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`WhatsApp ${person.name}`}
                        title={`WhatsApp ${person.name}`}
                        className="w-9 h-9 rounded-lg border border-white/15 bg-white/[0.04] text-[#E6C78B] hover:bg-[#E6C78B] hover:text-[#081C19] hover:border-[#E6C78B] flex items-center justify-center transition-colors"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                      </a>
                      <a
                        href={BRAND.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                        title={BRAND.instagramHandle}
                        className="w-9 h-9 rounded-lg border border-white/15 bg-white/[0.04] text-[#E6C78B] hover:bg-[#E6C78B] hover:text-[#081C19] hover:border-[#E6C78B] flex items-center justify-center transition-colors"
                      >
                        <InstagramIcon className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2 border-t border-white/8">
                    <a
                      href={person.phoneHref}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/[0.06] hover:bg-[#E6C78B] text-[#F7F4ED] hover:text-[#081C19] text-xs transition-colors"
                    >
                      <PhoneIcon className="w-3.5 h-3.5" />
                      <span>{person.phone}</span>
                    </a>
                    {person.alternatePhone && (
                      <a
                        href={person.alternatePhoneHref}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/[0.06] hover:bg-[#E6C78B] text-[#F7F4ED]/85 hover:text-[#081C19] text-xs transition-colors"
                      >
                        <PhoneIcon className="w-3.5 h-3.5" />
                        <span>{person.alternatePhone}</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Studio Location & Verticals */}
            <div className="pt-5 border-t border-white/10 space-y-3 text-xs">
              <div className="flex items-center gap-2.5 text-[#F7F4ED]">
                <MapPinIcon className="w-4 h-4 text-[#E6C78B] shrink-0" />
                <span>{BRAND.location} · Available for Destination Events</span>
              </div>
              <p className="text-[#F7F4ED]/65 leading-relaxed">
                {BRAND.specialties.join(" · ")}
              </p>
            </div>
          </aside>

          {/* Right Elevated 3-Step Interactive Brief */}
          <div className="lg:col-span-7">
            <ConsultationForm defaultStyle={style} />
          </div>
        </div>
      </section>
    </div>
  );
}

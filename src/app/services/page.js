import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SplitReveal from "@/components/SplitReveal";
import {
  BRAND,
  COMPLETE_SERVICES_LIST,
  SERVICES,
  PROCESS_STEPS,
} from "@/data/portfolioData";

export const metadata = {
  title: "Our Services — Opulent Event Planners | We Plan, You Shine.",
  description:
    "Full-service event planning by Opulent Event Planners in Chennai: venues, mood boards, decorators, florists, caterers, artists, stationery, logistics, and onground execution.",
};

export default function ServicesPage() {
  return (
    <div className="bg-[#F7F4ED] text-[#20332F]">
      {/* Dark Forest Editorial Banner */}
      <section className="relative min-h-[280px] sm:min-h-[400px] flex items-end px-4 sm:px-10 lg:px-14 pt-28 sm:pt-32 pb-12 sm:pb-14 overflow-hidden bg-[#081C19] text-[#F7F4ED]">
        <Image
          src="/images/chandelier-draping.jpg"
          alt="Opulent Event Planners bespoke silk ceiling draping and crystal chandeliers"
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
              "linear-gradient(90deg, rgba(8, 28, 25, 0.78) 0%, rgba(8, 28, 25, 0.38) 50%, rgba(8, 28, 25, 0.08) 100%)",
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
            text="We Plan,"
            highlight="You Shine."
            className="text-[clamp(44px,6vw,78px)] text-[#F7F4ED] leading-[1.04]"
          />
          <p className="mt-4 text-[16px] leading-[1.8] text-[#F1EEE7] max-w-2xl animate-hero-fade-delay">
            {BRAND.specialties.join(" · ")}
          </p>
        </div>
      </section>

      {/* Complete 13-Point Services Checklist */}
      <section className="px-4 sm:px-10 lg:px-14 py-14 sm:py-20 border-b border-[#20332F]/15">
        <div className="max-w-[1360px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="eyebrow text-[#8F6B29] block mb-2">
              End-to-End Scope
            </span>
            <SplitReveal
              as="h2"
              text="Our"
              highlight="Services"
              highlightClassName="text-[#8F6B29]"
              className="text-[clamp(34px,4.3vw,56px)] text-[#102B27] leading-[1.12]"
            />
          </div>
          <div className="relative w-16 h-16 overflow-hidden border border-[#B69457]/50 bg-[#F7F4ED] shrink-0">
            <Image
              src={BRAND.logo}
              alt="Opulent Event Planners Crest"
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
          {COMPLETE_SERVICES_LIST.map((item, idx) => (
            <li
              key={item}
              className="pb-3.5 border-b border-[#20332F]/12"
            >
              <Reveal delay={(idx % 4) * 70} className="flex items-baseline gap-4">
                <span className="text-[11px] tracking-[0.18em] text-[#8F6B29] font-medium shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="text-[15px] text-[#20332F] leading-[1.6]">{item}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        </div>
      </section>

      {/* Alternating Service Deep-Dives */}
      <section className="px-4 sm:px-10 lg:px-14 py-14 sm:py-20">
        <div className="max-w-[1360px] mx-auto space-y-14 sm:space-y-20">
        {SERVICES.map((service, index) => {
          const reversed = index % 2 === 1;
          return (
            <Reveal
              key={service.number}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              <div
                className={`lg:col-span-6 relative aspect-[4/3] bg-[#183631] ${
                  reversed ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className={`lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}>
                <span className="eyebrow text-[#8F6B29]">
                  {service.number} · {service.tagline}
                </span>
                <h2 className="text-[clamp(28px,3.2vw,40px)] text-[#102B27] mt-2 leading-[1.15]">
                  {service.title}
                </h2>
                <p className="text-[15px] text-[#52635F] leading-[1.9] mt-4">
                  {service.description}
                </p>

                <ul className="mt-6 pt-6 border-t border-[#20332F]/15 space-y-2.5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-[#20332F]"
                    >
                      <span className="text-[#8F6B29]">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Link
                    href={`/contact?style=${encodeURIComponent(service.title)}`}
                    className="inline-block px-6 py-3.5 bg-[#102B27] text-[#DFC18A] hover:bg-[#20332F] text-[11px] uppercase tracking-[0.2em] transition-colors"
                  >
                    Request Proposal
                  </Link>
                </div>
              </div>
            </Reveal>
          );
        })}
        </div>
      </section>

      {/* Forest Process Band */}
      <section className="bg-[#102B27] text-[#F7F4ED] py-14 sm:py-20 px-4 sm:px-10 lg:px-14">
        <div className="max-w-[1360px] mx-auto">
          <span className="eyebrow text-[#DFC18A] block mb-2">
            Our Planning Workflow
          </span>
          <SplitReveal
            as="h2"
            text="Designed for Effortless"
            highlight="Peace of Mind"
            className="text-[clamp(34px,4.3vw,56px)] text-[#F7F4ED] mb-12 leading-[1.12]"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((s, idx) => (
              <Reveal key={s.step} delay={idx * 80} className="border-t border-[#DFC18A]/40 pt-5">
                <span className="eyebrow text-[#DFC18A]">Step {s.step}</span>
                <h3 className="text-[22px] text-[#F7F4ED] mt-2 mb-3">
                  {s.title}
                </h3>
                <p className="text-[14px] text-[#F7F4ED]/80 leading-[1.75]">
                  {s.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

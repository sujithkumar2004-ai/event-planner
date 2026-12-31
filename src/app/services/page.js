import Image from "next/image";
import Link from "next/link";
import OpulentCrestLogo from "@/components/OpulentCrestLogo";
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
    <div className="bg-[#F7F4ED] text-[#1C2D29]">
      {/* Dark Forest Editorial Banner */}
      <section className="relative min-h-[340px] sm:min-h-[400px] flex items-end px-6 sm:px-10 lg:px-14 pt-32 pb-14 overflow-hidden bg-[#081C19] text-[#F7F4ED]">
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
              "linear-gradient(90deg, rgba(8, 28, 25, 0.82) 0%, rgba(8, 28, 25, 0.42) 52%, rgba(8, 28, 25, 0.12) 100%)",
          }}
        />
        <div className="relative z-10 max-w-[1360px] mx-auto w-full">
          <span className="eyebrow text-[#E6C78B] block mb-3 text-shadow-hero">
            {BRAND.name} · {BRAND.location}
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl text-[#F7F4ED] leading-[1.1] text-shadow-hero">
            We Plan, <span className="italic text-[#E6C78B]">You Shine.</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#F7F4ED] max-w-2xl text-shadow-hero">
            {BRAND.specialties.join(" · ")}
          </p>
        </div>
      </section>

      {/* Complete 13-Point Services Checklist */}
      <section className="px-6 sm:px-10 lg:px-14 py-20 border-b border-[#1C2D29]/12">
        <div className="max-w-[1360px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="eyebrow text-[#9E7A3D] block mb-2">
                End-to-End Scope
              </span>
              <h2 className="text-3xl sm:text-5xl text-[#102B27]">
                Our Services
              </h2>
            </div>
            <OpulentCrestLogo className="w-12 h-12 text-[#9E7A3D] shrink-0" />
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
            {COMPLETE_SERVICES_LIST.map((item) => (
              <li
                key={item}
                className="flex items-baseline gap-3 pb-3.5 border-b border-[#1C2D29]/12"
              >
                <span className="text-[#9E7A3D] shrink-0">—</span>
                <p className="text-sm sm:text-base text-[#1C2D29] leading-snug">
                  {item}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Alternating Service Deep-Dives — Clean Hierarchy, Right-Aligned Link */}
      <section className="px-6 sm:px-10 lg:px-14 py-20">
        <div className="max-w-[1360px] mx-auto space-y-20">
          {SERVICES.map((service, index) => {
            const reversed = index % 2 === 1;
            return (
              <div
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
                  <span className="eyebrow text-[#9E7A3D]">
                    {service.tagline}
                  </span>
                  <h2 className="text-3xl text-[#102B27] mt-2 leading-snug">
                    {service.title}
                  </h2>
                  <p className="text-base text-[#52635F] leading-relaxed mt-4">
                    {service.description}
                  </p>

                  <ul className="mt-6 pt-6 border-t border-[#1C2D29]/12 space-y-2.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-[#1C2D29]"
                      >
                        <span className="text-[#9E7A3D]">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}

          {/* Single Right-Aligned Editorial CTA for the Entire Section */}
          <div className="pt-8 border-t border-[#1C2D29]/12 flex justify-end">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3.5 py-1 text-[#0F2C27] hover:text-[#8C692D] transition-colors"
            >
              <span className="relative text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold">
                Request a Custom Proposal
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
        </div>
      </section>

      {/* Forest Process Band */}
      <section className="bg-[#102B27] text-[#F7F4ED] py-20 px-6 sm:px-10 lg:px-14">
        <div className="max-w-[1360px] mx-auto">
          <span className="eyebrow text-[#DFC18A] block mb-2">
            Our Planning Workflow
          </span>
          <h2 className="text-3xl sm:text-5xl text-[#F7F4ED] mb-12">
            Designed for Effortless Peace of Mind
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((s) => (
              <div key={s.step} className="border-t border-[#DFC18A]/40 pt-5">
                <h3 className="text-xl text-[#F7F4ED] mb-3 leading-snug">
                  {s.title}
                </h3>
                <p className="text-sm text-[#F7F4ED]/80 leading-relaxed">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

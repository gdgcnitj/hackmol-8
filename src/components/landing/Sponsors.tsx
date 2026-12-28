import Image from "next/image";
import { HiArrowUpRight } from "react-icons/hi2";
import { sponsors, sponsorTiers } from "@/data/sponsors";
import { siteConfig } from "@/data/site";
import { cocAssets } from "@/data/assets";
import SectionHeading from "@/components/ui/SectionHeading";
import ClashButton from "@/components/ui/ClashButton";
import ScrollRevealGrid from "@/components/ui/ScrollRevealGrid";

export default function Sponsors() {
  return (
    <section
      id="sponsors"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#EAF3FF] via-[#F3F8FF] to-[#EBF4FF] border-t border-sky-200/70 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Clan Alliances"
          title="Our"
          highlight="Sponsors"
          description="Great alliances power epic hackathons. We are onboarding sponsors and community partners for HackMol 8.0."
          theme="light"
        />

        <div className="space-y-12">
          {sponsorTiers.map((tier) => {
            const tierItems = sponsors.filter((s) => s.category === tier.key);
            if (tierItems.length === 0) return null;

            const gridCols =
              tier.columns === 2
                ? "grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto"
                : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3";

            return (
              <div key={tier.key} className="space-y-4">
                <div className="text-center">
                  <h3 className="font-display text-xl sm:text-2xl text-[#111C33]">
                    {tier.title}
                  </h3>
                  <p className="font-heading text-xs font-semibold text-slate-500 mt-0.5">
                    {tier.tagline}
                  </p>
                </div>

                <ScrollRevealGrid className={`grid gap-4 sm:gap-5 ${gridCols}`}>
                  {tierItems.map((item, idx) => {
                    const cardContent = (
                      <div
                        className={`group rounded-2xl p-6 flex flex-col items-center justify-center text-center min-h-[124px] transition-all duration-250 ${
                          item.isPlaceholder
                            ? "bg-white/85 border-2 border-dashed border-sky-300/90 hover:border-amber-400 hover:bg-white"
                            : "bg-white border border-sky-200 shadow-[0_8px_24px_rgba(29,99,216,0.07)] hover:-translate-y-1 hover:border-[#1D63D8]/50"
                        }`}
                      >
                        <p className="font-display text-lg sm:text-xl text-[#111C33] group-hover:text-[#1D63D8] transition-colors">
                          {item.name}
                        </p>
                        <p className="font-heading mt-1 text-xs font-semibold text-slate-500">
                          {item.label}
                        </p>
                      </div>
                    );

                    return item.url ? (
                      <a
                        key={`${tier.key}-${idx}`}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {cardContent}
                      </a>
                    ) : (
                      <div key={`${tier.key}-${idx}`}>{cardContent}</div>
                    );
                  })}
                </ScrollRevealGrid>
              </div>
            );
          })}
        </div>

        {/* Vibrant Royal Blue Sponsor CTA Banner with Cheerful Barbarian Mascot */}
        <div
          className="relative mt-16 rounded-3xl p-8 sm:p-10 lg:px-12 lg:py-10 text-center lg:text-left text-white shadow-[0_22px_54px_rgba(20,58,138,0.24)] border border-sky-300/25 overflow-visible"
          style={{
            background:
              "radial-gradient(110% 120% at 85% 50%, #2463D8 0%, #17419C 52%, #102A66 100%)",
          }}
        >
          {/* Subtle Clash diamond lattice clipped cleanly inside the rounded banner */}
          <div className="pointer-events-none absolute inset-0 rounded-3xl overflow-hidden" aria-hidden="true">
            <svg
              className="w-full h-full text-white/[0.06]"
              style={{
                WebkitMaskImage:
                  "radial-gradient(ellipse 90% 90% at 80% 50%, black 20%, transparent 82%)",
                maskImage:
                  "radial-gradient(ellipse 90% 90% at 80% 50%, black 20%, transparent 82%)",
              }}
            >
              <defs>
                <pattern
                  id="sponsor-cta-lattice"
                  width="36"
                  height="36"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M18 2 L34 18 L18 34 L2 18 Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                  <circle cx="18" cy="18" r="1.8" fill="currentColor" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#sponsor-cta-lattice)" />
            </svg>
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-xl">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#FFE047] mb-2">
                Sponsorships Open
              </p>
              <h3 className="font-display text-2xl sm:text-3xl text-white coc-stroke-dark">
                Back NIT Jalandhar&apos;s Top Builders
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-sky-100/90 mb-6">
                Partner with HackMol 8.0 to put your brand, APIs, and hiring pipeline in
                front of 500+ student builders from across India.
              </p>
              <ClashButton
                variant="gold"
                size="md"
                href={siteConfig.sponsorshipBrochureUrl}
                external
              >
                Partner With Us
                <HiArrowUpRight className="w-4 h-4" />
              </ClashButton>
            </div>

            {/* Free-standing Cheerful Barbarian perched cleanly on Desktop */}
            <div
              className="hidden lg:flex relative items-end justify-center w-64 shrink-0 self-stretch pointer-events-none select-none"
              aria-hidden="true"
            >
              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255, 224, 71, 0.22) 0%, rgba(96, 165, 250, 0.14) 50%, transparent 72%)",
                }}
              />
              <Image
                src={cocAssets.barbarian}
                alt=""
                width={260}
                height={260}
                className="relative z-10 w-[235px] h-auto -my-12 object-contain drop-shadow-[0_20px_28px_rgba(7,18,48,0.45)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

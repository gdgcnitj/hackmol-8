import { HiArrowUpRight } from "react-icons/hi2";
import { sponsors, sponsorTiers } from "@/data/sponsors";
import { siteConfig } from "@/data/site";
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

        {/* Vibrant Royal Blue Sponsor CTA Banner */}
        <div
          className="mt-14 rounded-3xl p-8 sm:p-10 text-center text-white shadow-[0_20px_50px_rgba(20,58,138,0.22)]"
          style={{
            background:
              "linear-gradient(135deg, #163C8C 0%, #1D56C4 50%, #143275 100%)",
          }}
        >
          <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#FFE047] mb-2">
            Sponsorships Open
          </p>
          <h3 className="font-display text-2xl sm:text-3xl text-white coc-stroke-dark">
            Back NIT Jalandhar&apos;s Top Builders
          </h3>
          <p className="mt-2.5 text-sm sm:text-base text-sky-100/90 max-w-xl mx-auto mb-6">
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
      </div>
    </section>
  );
}

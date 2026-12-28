"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { specialPrizes, topPrizes, totalPrizePool } from "@/data/prizes";
import { cocAssets } from "@/data/assets";
import SectionHeading from "@/components/ui/SectionHeading";
import { ResourceIcon } from "@/components/ui/ClashCrest";
import ScrollRevealGrid from "@/components/ui/ScrollRevealGrid";

gsap.registerPlugin(ScrollTrigger);

export default function Prizes() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      // Celebratory podium settle: 2nd -> 1st (Grand Champion) -> 3rd (once: true)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".prizes-podium-trigger",
          start: "top 92%",
          once: true,
        },
      });

      tl.from(".podium-2nd", {
        y: 22,
        opacity: 0,
        duration: 0.48,
        ease: "power2.out",
        clearProps: "transform,opacity",
      })
        .from(
          ".podium-1st",
          {
            y: 28,
            scale: 0.96,
            opacity: 0,
            duration: 0.56,
            ease: "back.out(1.2)",
            clearProps: "transform,opacity",
          },
          "-=0.28"
        )
        .from(
          ".podium-trophy",
          {
            y: 10,
            scale: 0.92,
            duration: 0.45,
            ease: "back.out(1.5)",
            clearProps: "transform",
          },
          "-=0.32"
        )
        .from(
          ".podium-3rd",
          {
            y: 22,
            opacity: 0,
            duration: 0.48,
            ease: "power2.out",
            clearProps: "transform,opacity",
          },
          "-=0.38"
        );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="prizes"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#FAF9F6] via-[#FFFFFF] to-[#F6F7FA] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="The Treasury Vault"
          title="Prizes &"
          highlight="Rewards"
          description={`Over ${totalPrizePool} in total cash prizes plus swags and goodies awaiting the top clans of HackMol 8.0.`}
          theme="light"
        />

        {/* Crisp Total Pool Summary */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-white border-2 border-amber-300 shadow-[0_10px_28px_rgba(217,119,6,0.12)]">
            <ResourceIcon type="trophy" className="w-8 h-8" />
            <div className="flex items-baseline gap-2.5">
              <span className="font-heading text-sm font-bold text-slate-600">
                Total Cash Pool
              </span>
              <span className="font-display text-2xl sm:text-3xl text-[#D97706]">
                {totalPrizePool}
              </span>
            </div>
          </div>
        </div>

        {/* Top 3 Podium */}
        <div className="prizes-podium-trigger grid grid-cols-1 md:grid-cols-3 gap-6 items-end mb-10">
          {topPrizes.map((prize) => {
            const isFirst = Boolean(prize.highlight);
            const podiumClass = `podium-${prize.rank}`;

            return (
              <article
                key={prize.rank}
                className={`${podiumClass} relative rounded-3xl overflow-hidden p-7 sm:p-8 text-center transition-transform duration-250 active:scale-[0.98] md:active:scale-100 hover:-translate-y-1.5 ${
                  isFirst
                    ? "bg-gradient-to-b from-[#173A8A] via-[#132C69] to-[#0E204E] text-white border-2 border-[#FFD43B] shadow-[0_22px_54px_rgba(23,58,138,0.28)] md:-translate-y-4 order-first md:order-none"
                    : "bg-white text-[#111C33] border border-slate-200 shadow-[0_12px_32px_rgba(15,23,42,0.07)]"
                }`}
              >
                {/* Restrained periodic golden sheen across Grand Champion card */}
                {isFirst && (
                  <div className="prize-champion-sheen" aria-hidden="true" />
                )}

                <div className="relative z-10 flex justify-center mb-4">
                  {isFirst ? (
                    <Image
                      src={cocAssets.trophy}
                      alt="Grand Champion Trophy"
                      width={132}
                      height={132}
                      className="podium-trophy w-28 h-28 object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.35)]"
                    />
                  ) : (
                    <div className="relative flex items-center justify-center">
                      <Image
                        src={cocAssets.legendLeague}
                        alt={`${prize.rank} Place Crest`}
                        width={88}
                        height={88}
                        className={`w-20 h-20 object-contain drop-shadow-[0_8px_16px_rgba(15,23,42,0.18)] ${
                          prize.accent === "silver"
                            ? "hue-rotate-180 saturate-75"
                            : "hue-rotate-[30deg]"
                        }`}
                      />
                      <span className="absolute font-display text-xl text-white coc-stroke-dark">
                        {prize.rank}
                      </span>
                    </div>
                  )}
                </div>

                <p
                  className={`relative z-10 font-heading text-xs font-bold uppercase tracking-wider mb-1 ${
                    isFirst ? "text-[#FFE047]" : "text-[#1D63D8]"
                  }`}
                >
                  {prize.league}
                </p>

                <h3
                  className={`relative z-10 font-display text-2xl ${
                    isFirst ? "text-white" : "text-[#111C33]"
                  }`}
                >
                  {prize.title}
                </h3>

                <p
                  className={`relative z-10 mt-3 font-display tabular-nums tracking-wide ${
                    isFirst
                      ? "text-5xl text-[#FFE047] coc-stroke-dark"
                      : "text-4xl text-[#111C33]"
                  }`}
                >
                  {prize.amount}
                </p>

                <p
                  className={`relative z-10 mt-3 text-sm leading-relaxed ${
                    isFirst ? "text-sky-100/90" : "text-slate-600"
                  }`}
                >
                  {prize.description}
                </p>

                <p
                  className={`relative z-10 font-heading mt-5 pt-4 border-t text-xs font-semibold ${
                    isFirst
                      ? "border-white/15 text-[#FFE047]"
                      : "border-slate-200 text-slate-600"
                  }`}
                >
                  {prize.perks}
                </p>
              </article>
            );
          })}
        </div>

        {/* Dedicated Track Prizes with Subtle Scroll-Reveal */}
        <ScrollRevealGrid className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {specialPrizes.map((item) => {
            const isEmerald = item.accent === "emerald";
            return (
              <article
                key={item.category}
                className={`rounded-2xl p-6 sm:p-7 bg-white border-2 transition-all duration-250 hover:-translate-y-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_10px_28px_rgba(15,23,42,0.06)] ${
                  isEmerald
                    ? "border-emerald-300 hover:border-emerald-500"
                    : "border-fuchsia-300 hover:border-fuchsia-500"
                }`}
              >
                <div className="space-y-1.5">
                  <p
                    className={`font-heading text-xs font-bold uppercase tracking-wider ${
                      isEmerald ? "text-emerald-700" : "text-fuchsia-700"
                    }`}
                  >
                    {item.category}
                  </p>
                  <h4 className="font-display text-2xl text-[#111C33]">
                    {item.title}
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                  <p className="font-heading text-xs font-semibold text-slate-500 pt-1">
                    {item.perks}
                  </p>
                </div>

                <div className="sm:text-right shrink-0">
                  <p
                    className={`font-display text-4xl tabular-nums ${
                      isEmerald ? "text-emerald-600" : "text-fuchsia-700"
                    }`}
                  >
                    {item.amount}
                  </p>
                  <span className="font-heading text-xs font-semibold text-slate-500">
                    Track Prize
                  </span>
                </div>
              </article>
            );
          })}
        </ScrollRevealGrid>
      </div>
    </section>
  );
}

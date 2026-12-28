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

      const mm = gsap.matchMedia();

      // DESKTOP: Celebratory podium settle: 2nd -> 1st (Grand Champion) -> 3rd
      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".prizes-podium-trigger",
            start: "top 95%",
            once: true,
          },
        });

        tl.from(".podium-2nd", {
          y: 22,
          opacity: 0,
          duration: 0.45,
          ease: "power2.out",
          clearProps: "transform,opacity",
        })
          .from(
            ".podium-1st",
            {
              y: 26,
              scale: 0.96,
              opacity: 0,
              duration: 0.52,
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
              duration: 0.42,
              ease: "back.out(1.5)",
              clearProps: "transform",
            },
            "-=0.3"
          )
          .from(
            ".podium-3rd",
            {
              y: 22,
              opacity: 0,
              duration: 0.45,
              ease: "power2.out",
              clearProps: "transform,opacity",
            },
            "-=0.36"
          );
      });

      // MOBILE: Visual top-to-bottom order (1st -> 2nd -> 3rd) so anchor jumps never leave a blank gap!
      mm.add("(max-width: 767px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".prizes-podium-trigger",
            start: "top 98%",
            once: true,
          },
        });

        tl.from(".podium-1st", {
          y: 18,
          opacity: 0,
          duration: 0.4,
          ease: "power2.out",
          clearProps: "transform,opacity",
        })
          .from(
            ".podium-2nd",
            {
              y: 16,
              opacity: 0,
              duration: 0.38,
              ease: "power2.out",
              clearProps: "transform,opacity",
            },
            "-=0.22"
          )
          .from(
            ".podium-3rd",
            {
              y: 16,
              opacity: 0,
              duration: 0.38,
              ease: "power2.out",
              clearProps: "transform,opacity",
            },
            "-=0.22"
          );
      });

      return () => mm.revert();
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
            const isSecond = prize.accent === "silver";
            const podiumClass = `podium-${prize.rank}`;

            const cardBgStyle = isFirst
              ? {
                  background:
                    "radial-gradient(120% 85% at 50% 15%, #2758C6 0%, #153585 48%, #0B1D47 100%)",
                }
              : isSecond
                ? {
                    background:
                      "radial-gradient(120% 90% at 50% 10%, #FFFFFF 0%, #EFF6FF 50%, #D9EAFF 100%)",
                  }
                : {
                    background:
                      "radial-gradient(120% 90% at 50% 10%, #FFFFFF 0%, #FAF5FF 50%, #EFE2FF 100%)",
                  };

            const watermarkSrc = isFirst
              ? cocAssets.townHall
              : isSecond
                ? cocAssets.pekka
                : cocAssets.wizard;

            return (
              <article
                key={prize.rank}
                style={cardBgStyle}
                className={`${podiumClass} group relative rounded-3xl overflow-hidden p-7 sm:p-8 text-center transition-all duration-300 active:scale-[0.98] md:active:scale-100 hover:-translate-y-1.5 ${
                  isFirst
                    ? "text-white border-2 border-[#FFD43B] ring-1 ring-inset ring-white/15 shadow-[0_24px_56px_rgba(18,48,120,0.3)] md:-translate-y-4 order-first md:order-none"
                    : isSecond
                      ? "text-[#111C33] border border-sky-200/90 ring-1 ring-inset ring-white/90 shadow-[0_14px_34px_rgba(29,99,216,0.09)] hover:border-sky-300 hover:shadow-[0_20px_42px_rgba(29,99,216,0.14)]"
                      : "text-[#111C33] border border-purple-200/90 ring-1 ring-inset ring-white/90 shadow-[0_14px_34px_rgba(126,34,206,0.08)] hover:border-purple-300 hover:shadow-[0_20px_42px_rgba(126,34,206,0.13)]"
                }`}
              >
                {/* Soft atmospheric top glow behind trophy/crest */}
                <div
                  className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-56 h-40 rounded-full blur-2xl"
                  style={{
                    background: isFirst
                      ? "radial-gradient(circle, rgba(255, 212, 59, 0.24) 0%, transparent 72%)"
                      : isSecond
                        ? "radial-gradient(circle, rgba(59, 130, 246, 0.16) 0%, transparent 72%)"
                        : "radial-gradient(circle, rgba(168, 85, 247, 0.15) 0%, transparent 72%)",
                  }}
                  aria-hidden="true"
                />

                {/* Integral Clash Silhouette Watermark blended into card background */}
                <div
                  className={`pointer-events-none select-none absolute -bottom-5 -left-6 w-52 h-52 sm:w-56 sm:h-56 transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                    isFirst ? "opacity-[0.14]" : "opacity-[0.11]"
                  }`}
                  style={{
                    WebkitMaskImage:
                      "radial-gradient(ellipse 85% 85% at 38% 68%, black 32%, transparent 78%)",
                    maskImage:
                      "radial-gradient(ellipse 85% 85% at 38% 68%, black 32%, transparent 78%)",
                  }}
                  aria-hidden="true"
                >
                  <Image
                    src={watermarkSrc}
                    alt=""
                    width={240}
                    height={240}
                    className={`w-full h-full object-contain ${
                      isFirst
                        ? "mix-blend-luminosity brightness-125 contrast-110"
                        : isSecond
                          ? "mix-blend-multiply saturate-[0.35] contrast-110"
                          : "mix-blend-multiply saturate-[0.35] contrast-110"
                    }`}
                  />
                </div>

                {/* Subtle matching secondary geometric corner crest accent */}
                <div
                  className="pointer-events-none absolute top-4 right-4 w-16 h-16 opacity-[0.08]"
                  aria-hidden="true"
                >
                  <Image
                    src={isFirst ? cocAssets.goldCoin : cocAssets.legendLeague}
                    alt=""
                    width={64}
                    height={64}
                    className={`w-full h-full object-contain ${
                      isFirst ? "brightness-125" : "grayscale contrast-125"
                    }`}
                  />
                </div>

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
                          isSecond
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
                    isFirst
                      ? "text-[#FFE047]"
                      : isSecond
                        ? "text-[#1D63D8]"
                        : "text-purple-700"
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

                {/* Crisp Clash ornamental diamond divider */}
                <div
                  className="relative z-10 mt-5 mb-3.5 flex items-center justify-center gap-2.5"
                  aria-hidden="true"
                >
                  <span
                    className={`h-px flex-1 max-w-[76px] ${
                      isFirst
                        ? "bg-gradient-to-r from-transparent to-[#FFD43B]/45"
                        : isSecond
                          ? "bg-gradient-to-r from-transparent to-sky-300/80"
                          : "bg-gradient-to-r from-transparent to-purple-300/80"
                    }`}
                  />
                  <span
                    className={`w-2 h-2 rotate-45 rounded-[2px] ${
                      isFirst
                        ? "bg-[#FFD43B]"
                        : isSecond
                          ? "bg-sky-400"
                          : "bg-purple-400"
                    }`}
                  />
                  <span
                    className={`h-px flex-1 max-w-[76px] ${
                      isFirst
                        ? "bg-gradient-to-l from-transparent to-[#FFD43B]/45"
                        : isSecond
                          ? "bg-gradient-to-l from-transparent to-sky-300/80"
                          : "bg-gradient-to-l from-transparent to-purple-300/80"
                    }`}
                  />
                </div>

                <p
                  className={`relative z-10 font-heading text-xs font-semibold ${
                    isFirst
                      ? "text-[#FFE047]"
                      : isSecond
                        ? "text-slate-700"
                        : "text-slate-700"
                  }`}
                >
                  {prize.perks}
                </p>
              </article>
            );
          })}
        </div>

        {/* Dedicated Track Prizes with Integral Clash Background Artwork */}
        <ScrollRevealGrid className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {specialPrizes.map((item) => {
            const isEmerald = item.accent === "emerald";
            return (
              <article
                key={item.category}
                style={{
                  background: isEmerald
                    ? "radial-gradient(125% 110% at 14% 15%, #FFFFFF 0%, #F1FDF6 55%, #DCFCE7 100%)"
                    : "radial-gradient(125% 110% at 14% 15%, #FFFFFF 0%, #FDF4FF 55%, #F5D9FE 100%)",
                }}
                className={`group relative overflow-hidden rounded-2xl p-6 sm:p-7 border-2 ring-1 ring-inset ring-white/90 transition-all duration-300 hover:-translate-y-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_12px_30px_rgba(15,23,42,0.06)] ${
                  isEmerald
                    ? "border-emerald-300/90 hover:border-emerald-500 hover:shadow-[0_18px_38px_rgba(16,185,129,0.13)]"
                    : "border-fuchsia-300/90 hover:border-fuchsia-500 hover:shadow-[0_18px_38px_rgba(192,38,211,0.12)]"
                }`}
              >
                {/* Integral Clash character watermark blended into the right-bottom backdrop */}
                <div
                  className="pointer-events-none select-none absolute -bottom-5 -right-3 w-40 h-40 opacity-[0.11] transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                  style={{
                    WebkitMaskImage:
                      "radial-gradient(ellipse 85% 85% at 62% 66%, black 30%, transparent 78%)",
                    maskImage:
                      "radial-gradient(ellipse 85% 85% at 62% 66%, black 30%, transparent 78%)",
                  }}
                  aria-hidden="true"
                >
                  <Image
                    src={isEmerald ? cocAssets.builder : cocAssets.archerQueen}
                    alt=""
                    width={180}
                    height={180}
                    className="w-full h-full object-contain mix-blend-multiply saturate-[0.38] contrast-110"
                  />
                </div>

                <div className="relative z-10 space-y-1.5">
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
                  <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
                    {item.description}
                  </p>
                  <p className="font-heading text-xs font-semibold text-slate-600 pt-1">
                    {item.perks}
                  </p>
                </div>

                <div className="relative z-10 sm:text-right shrink-0">
                  <p
                    className={`font-display text-4xl tabular-nums ${
                      isEmerald ? "text-emerald-700" : "text-fuchsia-700"
                    }`}
                  >
                    {item.amount}
                  </p>
                  <span className="font-heading text-xs font-semibold text-slate-600">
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

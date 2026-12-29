"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { journeyMilestones, stats } from "@/data/about";
import { cocAssets } from "@/data/assets";
import type { StatItem } from "@/types";
import { ResourceIcon } from "@/components/ui/ClashCrest";
import ScrollRevealGrid from "@/components/ui/ScrollRevealGrid";

gsap.registerPlugin(ScrollTrigger);

// Winding sunlit Village Trail (01 -> 03) climbing early & high into Golden Sky Flight (04 -> 05)
// Keeps the entire bottom-right quadrant open for the floating 3D story card!
const JOURNEY_PATH_D =
  "M 28 290 C 135 230, 215 230, 305 302 C 390 368, 470 355, 555 245 C 635 142, 745 84, 885 52 C 980 30, 1060 22, 1125 18";

interface PathPoint {
  xPct: number;
  yPct: number;
}

function useCountUp(target: number, duration = 1350, enabled = false): number {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!enabled) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      if (prefersReducedMotion) {
        setCount(target);
        return;
      }
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, duration, enabled]);

  return count;
}

const statAccentMap: Record<
  StatItem["accent"],
  {
    bg: string;
    border: string;
    number: string;
    patternColor: string;
    hoverGlow: string;
    watermark: string;
  }
> = {
  gold: {
    bg: "radial-gradient(125% 110% at 100% 0%, #FEF3C7 0%, #FFFDF5 48%, #FFFFFF 100%)",
    border: "border-amber-200/90 hover:border-amber-400",
    number: "text-[#D97706]",
    patternColor: "text-amber-700/[0.08]",
    hoverGlow: "hover:shadow-[0_16px_34px_rgba(217,119,6,0.14)]",
    watermark: cocAssets.goldCoin,
  },
  elixir: {
    bg: "radial-gradient(125% 110% at 100% 0%, #F5D9FE 0%, #FDF4FF 48%, #FFFFFF 100%)",
    border: "border-fuchsia-200/90 hover:border-fuchsia-400",
    number: "text-[#A21CAF]",
    patternColor: "text-fuchsia-700/[0.075]",
    hoverGlow: "hover:shadow-[0_16px_34px_rgba(162,28,175,0.12)]",
    watermark: cocAssets.elixir,
  },
  gem: {
    bg: "radial-gradient(125% 110% at 100% 0%, #DCFCE7 0%, #F0FDF6 48%, #FFFFFF 100%)",
    border: "border-emerald-200/90 hover:border-emerald-400",
    number: "text-[#15803D]",
    patternColor: "text-emerald-700/[0.075]",
    hoverGlow: "hover:shadow-[0_16px_34px_rgba(21,128,61,0.12)]",
    watermark: cocAssets.gem,
  },
  sky: {
    bg: "radial-gradient(125% 110% at 100% 0%, #DBEAFE 0%, #F2F7FF 48%, #FFFFFF 100%)",
    border: "border-sky-200/90 hover:border-sky-400",
    number: "text-[#1D63D8]",
    patternColor: "text-blue-700/[0.075]",
    hoverGlow: "hover:shadow-[0_16px_34px_rgba(29,99,216,0.12)]",
    watermark: cocAssets.legendLeague,
  },
};

function StatCard({ stat, animate }: { stat: StatItem; animate: boolean }) {
  const count = useCountUp(stat.end, 1350, animate);
  const accent = statAccentMap[stat.accent];
  const patternId = `clash-stat-pattern-${stat.accent}`;

  return (
    <div
      style={{ background: accent.bg }}
      className={`group relative overflow-hidden rounded-2xl p-5 sm:p-6 border ring-1 ring-inset ring-white/90 ${accent.border} ${accent.hoverGlow} shadow-[0_10px_26px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1`}
    >
      {/* Consistent Clash Diamond Lattice Pattern softly fading from top-right */}
      <svg
        className={`pointer-events-none absolute inset-0 w-full h-full ${accent.patternColor}`}
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 90% at 92% 12%, black 18%, transparent 82%)",
          maskImage:
            "radial-gradient(ellipse 85% 90% at 92% 12%, black 18%, transparent 82%)",
        }}
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={patternId}
            width="30"
            height="30"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M15 2 L28 15 L15 28 L2 15 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle cx="15" cy="15" r="1.8" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>

      {/* Integral Clash Relic Watermark tucked cleanly into the top-right corner */}
      <div
        className="pointer-events-none select-none absolute -top-2.5 -right-2.5 w-24 h-24 sm:w-28 sm:h-28 opacity-[0.17] -rotate-12 transition-transform duration-500 ease-out group-hover:scale-[1.08] group-hover:-rotate-6"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 85% at 62% 38%, black 34%, transparent 80%)",
          maskImage:
            "radial-gradient(ellipse 85% 85% at 62% 38%, black 34%, transparent 80%)",
        }}
        aria-hidden="true"
      >
        <Image
          src={accent.watermark}
          alt=""
          width={120}
          height={120}
          className="w-full h-full object-contain mix-blend-multiply saturate-[0.75]"
        />
      </div>

      <div className="relative z-10 mb-3 inline-block transition-transform duration-250 group-hover:scale-110">
        <ResourceIcon type={stat.accent} className="w-8 h-8" />
      </div>
      <p className="relative z-10 font-display text-3xl sm:text-4xl text-[#111C33] tabular-nums tracking-wide">
        {count.toLocaleString()}
        <span className={accent.number}>{stat.suffix}</span>
      </p>
      <p className="relative z-10 font-heading mt-1 text-sm font-semibold text-slate-600">
        {stat.label}
      </p>
    </div>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const journeyWrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const kingRef = useRef<HTMLDivElement>(null);
  const phoenixRef = useRef<HTMLDivElement>(null);
  const meadowWorldRef = useRef<HTMLDivElement>(null);
  const skyWorldRef = useRef<HTMLDivElement>(null);
  const cardBarRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  const [activeStep, setActiveStep] = useState(0);
  const [nodePoints, setNodePoints] = useState<PathPoint[]>([
    { xPct: 10, yPct: 60 },
    { xPct: 30, yPct: 75 },
    { xPct: 48, yPct: 62 },
    { xPct: 70, yPct: 24 },
    { xPct: 92, yPct: 6 },
  ]);
  const [animateStats, setAnimateStats] = useState(false);

  // Measure exact SVG milestone coordinates once on mount
  useEffect(() => {
    const pathEl = pathRef.current;
    if (!pathEl) return;
    const totalLen = pathEl.getTotalLength();
    const pts = journeyMilestones.map((m) => {
      const p = pathEl.getPointAtLength(totalLen * m.pathProgress);
      return {
        xPct: (p.x / 1160) * 100,
        yPct: (p.y / 400) * 100,
      };
    });
    const raf = requestAnimationFrame(() => setNodePoints(pts));
    return () => cancelAnimationFrame(raf);
  }, []);

  // Trigger stats count-up when visible
  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimateStats(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Desktop Full-Screen Living Clash World: Camera Pan/Dolly + Barbarian King -> Phoenix Handoff
  useGSAP(
    () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const wrap = journeyWrapRef.current;
        const pathEl = pathRef.current;
        if (!wrap || !pathEl) return;

        const totalLen = pathEl.getTotalLength();
        pathEl.style.strokeDasharray = `${totalLen}`;
        pathEl.style.strokeDashoffset = `${totalLen * 0.92}`;

        // Initial positions: Barbarian King at 01, Phoenix poised at 03 handoff
        const p0 = pathEl.getPointAtLength(totalLen * 0.08);
        if (kingRef.current) {
          gsap.set(kingRef.current, {
            left: `${(p0.x / 1160) * 100}%`,
            top: `${(p0.y / 400) * 100}%`,
            opacity: 1,
            scale: 1,
          });
        }
        const pHandoff = pathEl.getPointAtLength(totalLen * 0.54);
        if (phoenixRef.current) {
          gsap.set(phoenixRef.current, {
            left: `${(pHandoff.x / 1160) * 100}%`,
            top: `${(pHandoff.y / 400) * 100}%`,
            opacity: 0,
            scale: 0.78,
            rotate: -14,
          });
        }

        ScrollTrigger.create({
          trigger: wrap,
          start: "top top",
          end: "bottom bottom",
          scrub: reduced ? false : 0.45,
          onUpdate: (self) => {
            const p = self.progress;
            const drawnProgress = 0.08 + p * 0.87; // 0.08 -> 0.95
            pathEl.style.strokeDashoffset = `${totalLen * (1 - drawnProgress)}`;

            // Smooth living camera motion across the 2 painted Clash worlds:
            // Act 1 Meadow pans & dollies gently forward, then descends cleanly into Act 2 Sky!
            const act2Mix = gsap.utils.clamp(0, 1, (p - 0.36) / 0.28);

            if (meadowWorldRef.current) {
              gsap.set(meadowWorldRef.current, {
                opacity: 1 - act2Mix,
                scale: 1.04 + p * 0.14,
                xPercent: 1.5 - p * 5.5,
                yPercent: act2Mix * 5,
              });
            }

            if (skyWorldRef.current) {
              gsap.set(skyWorldRef.current, {
                opacity: act2Mix,
                scale: 1.14 - act2Mix * 0.08 + (p - 0.5) * 0.06,
                xPercent: 2.5 - p * 5,
                yPercent: (1 - act2Mix) * -4,
              });
            }

            // Act 1 Legend: Barbarian King marches along sunlit meadow curve (0.08 -> 0.54),
            // then fades smoothly away as Phoenix takes flight (zero lingering ghost!)
            const kingProg = Math.min(drawnProgress, 0.54);
            const kPt = pathEl.getPointAtLength(totalLen * kingProg);
            const kAhead = pathEl.getPointAtLength(
              Math.min(totalLen, totalLen * kingProg + 8)
            );
            const slopeDeg =
              (Math.atan2(kAhead.y - kPt.y, kAhead.x - kPt.x) * 180) / Math.PI;
            const kingTilt = gsap.utils.clamp(-8, 8, slopeDeg * 0.22);
            const kingOpacity =
              drawnProgress <= 0.52
                ? 1
                : gsap.utils.clamp(0, 1, 1 - (drawnProgress - 0.52) / 0.1);

            if (kingRef.current) {
              gsap.set(kingRef.current, {
                left: `${(kPt.x / 1160) * 100}%`,
                top: `${(kPt.y / 400) * 100}%`,
                opacity: kingOpacity,
                rotate: kingTilt,
                scale: 0.96 + kingOpacity * 0.04,
              });
            }

            // Act 2 Legend: Blazing Phoenix ignites at 03 handoff and soars upward to 05 summit!
            const phoenixProg = Math.max(0.54, drawnProgress);
            const phPt = pathEl.getPointAtLength(totalLen * phoenixProg);
            const phAhead = pathEl.getPointAtLength(
              Math.min(totalLen, totalLen * phoenixProg + 12)
            );
            const flightAngle =
              (Math.atan2(phAhead.y - phPt.y, phAhead.x - phPt.x) * 180) /
              Math.PI;
            const phoenixBank = gsap.utils.clamp(-18, 6, flightAngle * 0.45);
            const phoenixFade = gsap.utils.clamp(
              0,
              1,
              (drawnProgress - 0.46) / 0.11
            );

            if (phoenixRef.current) {
              gsap.set(phoenixRef.current, {
                left: `${(phPt.x / 1160) * 100}%`,
                top: `${(phPt.y / 400) * 100}%`,
                opacity: phoenixFade,
                scale: 0.8 + phoenixFade * 0.2,
                rotate: phoenixBank,
              });
            }

            // Smooth continuous progress bar beneath the floating story card
            if (cardBarRef.current) {
              gsap.set(cardBarRef.current, {
                scaleX: 0.2 + p * 0.8,
              });
            }

            // Map continuous scroll progress to active milestone (0..4)
            const idx = Math.min(
              journeyMilestones.length - 1,
              Math.max(0, Math.floor(p * journeyMilestones.length))
            );
            setActiveStep((prev) => (prev === idx ? prev : idx));
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const current = journeyMilestones[activeStep] ?? journeyMilestones[0];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative z-20 -mt-10 sm:-mt-14 rounded-t-[36px] sm:rounded-t-[56px] border-t-2 border-white/80 bg-[#FAF7F0] shadow-[0_-18px_48px_rgba(14,45,105,0.2)] overflow-x-clip"
    >
      {/* =====================================================================
          DESKTOP FULL-SCREEN LIVING CLASH WORLD (Painted Meadow -> Golden Sky)
          Camera pans & dollies on scroll + Barbarian King -> Phoenix handoff!
         ===================================================================== */}
      <div
        ref={journeyWrapRef}
        className="hidden lg:block relative h-[290vh] rounded-t-[56px] overflow-x-clip"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden rounded-t-[56px] flex flex-col justify-between pt-24 pb-8 bg-[#1E6CE0]">
          {/* ACT 1 PAINTED WORLD: Sunlit Emerald Clash Valley (Camera Pan + Dolly) */}
          <div
            ref={meadowWorldRef}
            className="pointer-events-none absolute -inset-8 z-0 will-change-transform"
            style={{ transformOrigin: "50% 55%" }}
            aria-hidden="true"
          >
            <Image
              src={cocAssets.worldMeadow}
              alt=""
              fill
              unoptimized
              sizes="100vw"
              className="object-cover object-center brightness-[1.02] saturate-[1.06]"
            />
          </div>

          {/* ACT 2 PAINTED WORLD: Radiant Golden Clan Capital Sky & Floating Islands */}
          <div
            ref={skyWorldRef}
            className="pointer-events-none absolute -inset-8 z-0 opacity-0 will-change-transform"
            style={{ transformOrigin: "50% 45%" }}
            aria-hidden="true"
          >
            <Image
              src={cocAssets.worldSky}
              alt=""
              fill
              unoptimized
              sizes="100vw"
              className="object-cover object-center brightness-[1.03] saturate-[1.08]"
            />
          </div>

          {/* Soft Atmospheric Readability Veil — protects headline & luminous trail without dimming the cheerful world */}
          <div
            className="pointer-events-none absolute inset-0 z-[1]"
            aria-hidden="true"
          >
            <div className="absolute top-0 inset-x-0 h-60 bg-gradient-to-b from-[#0A2256]/48 via-[#0A2256]/18 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 h-44 bg-gradient-to-t from-[#0A1F3D]/38 via-[#0A1F3D]/12 to-transparent" />
          </div>

          {/* TOP HEADER (Crisp Clash Typography over Azure Sky) */}
          <div className="relative z-10 max-w-7xl w-full mx-auto px-8">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-[#FFE047] drop-shadow-[0_2px_6px_rgba(8,22,56,0.75)] mb-2">
              The Clan Capital of Innovation
            </p>
            <h2 className="font-display text-4xl xl:text-5xl text-white coc-stroke-hero leading-[1.05]">
              The HackMol <span className="text-[#FFE047]">Journey</span>
            </h2>
            <p className="mt-2.5 font-heading text-sm xl:text-base font-medium text-white/95 max-w-xl leading-relaxed drop-shadow-[0_2px_10px_rgba(8,22,56,0.7)]">
              From our first GDGC NIT Jalandhar sprint to 7 iconic editions.
              Scroll through the Clash valley with the Royal Champion and soar
              with Phoenix into HackMol 8.0.
            </p>
          </div>

          {/* MIDDLE-LOWER LUMINOUS WINDING PATH + HERO-SCALE CHARACTERS + 3D CARD */}
          <div className="relative z-10 max-w-7xl w-full mx-auto px-8 flex-1 flex items-center">
            <div className="relative w-full aspect-[1160/400] max-h-[56vh]">
              {/* Luminous Golden-White Winding SVG Track */}
              <svg
                viewBox="0 0 1160 400"
                fill="none"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="journeyPathGrad"
                    x1="0%"
                    y1="70%"
                    x2="100%"
                    y2="10%"
                  >
                    <stop offset="0%" stopColor="#FFE047" />
                    <stop offset="50%" stopColor="#FFF7CC" />
                    <stop offset="100%" stopColor="#FFB800" />
                  </linearGradient>
                  <filter
                    id="journeyGlow"
                    x="-15%"
                    y="-15%"
                    width="130%"
                    height="130%"
                  >
                    <feDropShadow
                      dx="0"
                      dy="2"
                      stdDeviation="4"
                      floodColor="#FFD428"
                      floodOpacity="0.65"
                    />
                  </filter>
                </defs>

                {/* Base dotted sunlit preview trail */}
                <path
                  d={JOURNEY_PATH_D}
                  stroke="rgba(255,255,255,0.68)"
                  strokeWidth="3.5"
                  strokeDasharray="5 11"
                  strokeLinecap="round"
                />

                {/* Glowing scrubbed golden trajectory */}
                <path
                  ref={pathRef}
                  d={JOURNEY_PATH_D}
                  stroke="url(#journeyPathGrad)"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  filter="url(#journeyGlow)"
                />
              </svg>

              {/* 5 Crisp Frosted Milestone Nodes Locked to Exact SVG Curve Coordinates */}
              {journeyMilestones.map((m, idx) => {
                const pt = nodePoints[idx];
                if (!pt) return null;
                const isActive = idx === activeStep;
                const isReached = idx <= activeStep;
                const labelBelow = idx <= 2;

                return (
                  <div
                    key={m.step}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none"
                    style={{ left: `${pt.xPct}%`, top: `${pt.yPct}%` }}
                  >
                    {/* Glowing Clash node orb */}
                    <div
                      className={`relative w-5 h-5 rounded-full border-[3px] transition-all duration-400 ease-out ${
                        isActive
                          ? "bg-[#FFE047] border-white shadow-[0_0_0_7px_rgba(255,224,71,0.42),0_4px_14px_rgba(0,0,0,0.4)] scale-115"
                          : isReached
                            ? "bg-[#FFD428] border-white shadow-[0_2px_10px_rgba(0,0,0,0.35)]"
                            : "bg-white/90 border-[#1D63D8]/70 shadow-sm"
                      }`}
                    />

                    {/* High-contrast frosted Clash caption pill */}
                    <div
                      className={`absolute left-1/2 -translate-x-1/2 whitespace-nowrap transition-all duration-300 ${
                        labelBelow ? "top-7" : "bottom-7"
                      } ${isReached ? "opacity-100" : "opacity-80"}`}
                    >
                      <div
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full backdrop-blur-md border shadow-[0_6px_16px_rgba(6,18,44,0.3)] ${
                          isActive
                            ? "bg-[#0C2050]/90 border-[#FFE047]/80"
                            : "bg-[#0C2050]/72 border-white/25"
                        }`}
                      >
                        <span className="font-display text-[11px] text-[#FFE047]">
                          {m.step}
                        </span>
                        <span className="font-heading text-[11px] font-bold uppercase tracking-wider text-white">
                          {m.shortLabel}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* ACT 1 HERO LEGEND: Fierce Royal Champion charging across the sunlit meadow valley */}
              <div
                ref={kingRef}
                className="pointer-events-none select-none absolute z-20 -translate-x-1/2 -translate-y-[82%] will-change-transform"
                aria-hidden="true"
              >
                <div className="relative flex flex-col items-center">
                  {/* Soft grounded meadow shadow under boots */}
                  <div className="absolute -bottom-1 w-28 h-4 rounded-[100%] bg-black/35 blur-sm" />
                  <Image
                    src={cocAssets.royalChampion}
                    alt=""
                    width={220}
                    height={180}
                    className="relative z-10 w-36 xl:w-44 h-auto object-contain drop-shadow-[0_16px_22px_rgba(8,20,48,0.45)]"
                  />
                </div>
              </div>

              {/* ACT 2 SKY LEGEND: Blazing Golden-Crimson Phoenix soaring into the sunlit clouds */}
              <div
                ref={phoenixRef}
                className="pointer-events-none select-none absolute z-20 -translate-x-1/2 -translate-y-[74%] will-change-transform"
                aria-hidden="true"
              >
                <div className="relative flex items-center justify-center">
                  {/* Radiant golden-ember sky aura behind Phoenix */}
                  <div
                    className="absolute inset-0 scale-125 rounded-full blur-xl"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(255, 212, 59, 0.55) 0%, rgba(249, 115, 22, 0.25) 45%, transparent 72%)",
                    }}
                  />
                  <Image
                    src={cocAssets.phoenix}
                    alt=""
                    width={240}
                    height={170}
                    className="relative z-10 w-40 xl:w-48 h-auto object-contain drop-shadow-[0_16px_24px_rgba(120,35,0,0.42)]"
                  />
                </div>
              </div>

              {/* FLOATING 3D-TILTING PHOTO STORY CARD (Sleek Frosted Glass in Bottom-Right Open Quadrant) */}
              <div className="absolute bottom-[-34px] right-0 z-30 w-[335px] xl:w-[365px]">
                <article
                  key={current.step}
                  className="journey-card-flip rounded-3xl overflow-hidden text-white border border-white/30 backdrop-blur-md shadow-[0_26px_60px_rgba(6,18,48,0.48)]"
                  style={{
                    background:
                      "linear-gradient(155deg, rgba(20, 56, 138, 0.92) 0%, rgba(12, 32, 82, 0.95) 100%)",
                  }}
                >
                  {/* Real Past HackMol Photo or Gleaming Town Hall Summit */}
                  <div
                    className={`relative h-32 xl:h-36 w-full overflow-hidden ${
                      current.isArtwork
                        ? "bg-gradient-to-b from-[#CBE6FF] via-[#E4F3FF] to-[#FFF9E6] flex items-center justify-center p-2.5"
                        : "bg-slate-900"
                    }`}
                  >
                    <Image
                      src={current.image}
                      alt={current.imageAlt}
                      width={480}
                      height={320}
                      className={
                        current.isArtwork
                          ? "h-full w-auto object-contain drop-shadow-[0_14px_20px_rgba(15,35,80,0.3)]"
                          : "w-full h-full object-cover"
                      }
                    />
                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#0C2052]/85 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-2">
                      <span className="font-heading px-2.5 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-[#0B1B42]/85 text-[#FFE047] border border-amber-300/35 backdrop-blur-xs">
                        {current.act} • {current.step} / 05
                      </span>
                    </div>
                  </div>

                  {/* Crisp Story Body */}
                  <div className="p-4 xl:p-5">
                    <h3 className="font-display text-lg xl:text-xl text-white leading-snug">
                      {current.title}
                    </h3>
                    <p className="mt-1.5 text-xs xl:text-[13px] text-sky-100/90 leading-relaxed">
                      {current.summary}
                    </p>
                    <div className="mt-3 pt-2.5 border-t border-white/15 flex items-center justify-between gap-2">
                      <span className="font-heading text-xs font-bold text-[#FFE047]">
                        {current.highlight}
                      </span>
                      <span className="font-heading text-[10px] font-semibold text-sky-200/80">
                        Scroll to travel
                      </span>
                    </div>
                  </div>
                </article>

                {/* Thin luminous progress bar directly beneath the card */}
                <div className="mt-2.5 h-1.5 w-full rounded-full bg-white/30 backdrop-blur-xs overflow-hidden">
                  <div
                    ref={cardBarRef}
                    className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#FFE047] via-[#FFF4B8] to-[#F59E0B] will-change-transform"
                    style={{ transform: "scaleX(0.2)" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          MOBILE LIVING CLASH BANNER + VERTICAL STORY TRAIL (Zero Pinning, 60fps!)
         ===================================================================== */}
      <div className="lg:hidden">
        {/* Vibrant Painted Clash Meadow Intro Header on Mobile */}
        <div className="relative overflow-hidden rounded-t-[36px] px-5 pt-14 pb-12 text-center">
          <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
            <Image
              src={cocAssets.worldMeadow}
              alt=""
              fill
              unoptimized
              sizes="100vw"
              className="object-cover object-center brightness-[0.98]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0A2256]/60 via-[#0A2256]/42 to-[#FAF7F0]" />
          </div>

          <div className="relative z-10 max-w-md mx-auto">
            <div className="flex justify-center mb-3">
              <Image
                src={cocAssets.phoenix}
                alt="Clash Phoenix"
                width={150}
                height={100}
                className="w-28 h-auto object-contain drop-shadow-[0_10px_18px_rgba(8,20,48,0.45)]"
              />
            </div>
            <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#FFE047] mb-1.5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">
              The Clan Capital of Innovation
            </p>
            <h2 className="font-display text-4xl text-white coc-stroke-hero">
              The HackMol <span className="text-[#FFE047]">Journey</span>
            </h2>
            <p className="mt-2.5 text-sm font-heading font-medium text-white/95 leading-relaxed drop-shadow-[0_2px_6px_rgba(8,22,56,0.75)]">
              From our first GDGC NIT Jalandhar sprint to 7 iconic editions,
              leading straight into HackMol 8.0.
            </p>
          </div>
        </div>

        {/* Clean 5-Chapter Vertical Photo Cards */}
        <div className="max-w-2xl mx-auto px-4 sm:px-6 pb-6 -mt-4 relative z-10">
          <ScrollRevealGrid className="space-y-5">
            {journeyMilestones.map((m) => (
              <article
                key={m.step}
                className="rounded-3xl overflow-hidden bg-white border border-sky-200/90 shadow-[0_12px_30px_rgba(15,23,42,0.07)]"
              >
                <div
                  className={`relative h-48 w-full overflow-hidden ${
                    m.isArtwork
                      ? "bg-gradient-to-b from-[#CBE6FF] via-[#E4F3FF] to-[#FFF9E6] flex items-center justify-center p-4"
                      : "bg-slate-900"
                  }`}
                >
                  <Image
                    src={m.image}
                    alt={m.imageAlt}
                    width={640}
                    height={420}
                    className={
                      m.isArtwork
                        ? "h-full w-auto object-contain drop-shadow-[0_12px_18px_rgba(15,35,80,0.28)]"
                        : "w-full h-full object-cover"
                    }
                  />
                  <span className="absolute top-3 left-3 font-heading px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-[#0B1B42]/85 text-[#FFE047] border border-amber-300/35 backdrop-blur-xs">
                    {m.act} • {m.step} / 05
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl text-[#111C33]">
                    {m.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {m.summary}
                  </p>
                  <p className="mt-3 pt-2.5 border-t border-slate-100 font-heading text-xs font-bold text-[#1D63D8]">
                    {m.highlight}
                  </p>
                </div>
              </article>
            ))}
          </ScrollRevealGrid>
        </div>
      </div>

      {/* =====================================================================
          4 LEGACY STATS CARDS PAYOFF (Warm Sunlit Band below the Full-Screen World)
         ===================================================================== */}
      <div
        ref={statsRef}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-14 pb-20 sm:pb-28"
      >
        <ScrollRevealGrid className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} animate={animateStats} />
          ))}
        </ScrollRevealGrid>
      </div>
    </section>
  );
}

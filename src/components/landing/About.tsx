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

// Winding sinusoidal Village Trail (01 -> 03) climbing early & high into Sky Flight (04 -> 05)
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
  const builderRef = useRef<HTMLDivElement>(null);
  const dragonRef = useRef<HTMLDivElement>(null);
  const meadowBgRef = useRef<HTMLDivElement>(null);
  const skyBgRef = useRef<HTMLDivElement>(null);
  const cardBarRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  const [activeStep, setActiveStep] = useState(0);
  const [nodePoints, setNodePoints] = useState<PathPoint[]>([
    { xPct: 10, yPct: 60 },
    { xPct: 30, yPct: 75 },
    { xPct: 50, yPct: 62 },
    { xPct: 72, yPct: 34 },
    { xPct: 94, yPct: 12 },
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

  // Desktop sticky scroll-driven Winding Path + Builder -> Baby Dragon handoff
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

        // Position Builder at step 0 initially
        const p0 = pathEl.getPointAtLength(totalLen * 0.08);
        if (builderRef.current) {
          gsap.set(builderRef.current, {
            left: `${(p0.x / 1160) * 100}%`,
            top: `${(p0.y / 400) * 100}%`,
            opacity: 1,
          });
        }
        const pHandoff = pathEl.getPointAtLength(totalLen * 0.54);
        if (dragonRef.current) {
          gsap.set(dragonRef.current, {
            left: `${(pHandoff.x / 1160) * 100}%`,
            top: `${(pHandoff.y / 400) * 100}%`,
            opacity: 0,
            scale: 0.85,
          });
        }

        ScrollTrigger.create({
          trigger: wrap,
          start: "top top",
          end: "bottom bottom",
          scrub: reduced ? false : 0.4,
          onUpdate: (self) => {
            const p = self.progress;
            const drawnProgress = 0.08 + p * 0.88; // 0.08 -> 0.96
            pathEl.style.strokeDashoffset = `${totalLen * (1 - drawnProgress)}`;

            // Act 1 -> Act 2 background cross-fade (Meadow -> Sunlit Sky Clouds)
            const act2Mix = gsap.utils.clamp(0, 1, (p - 0.36) / 0.32);
            if (meadowBgRef.current) {
              gsap.set(meadowBgRef.current, {
                opacity: 1 - act2Mix * 0.82,
                y: act2Mix * 24,
              });
            }
            if (skyBgRef.current) {
              gsap.set(skyBgRef.current, {
                opacity: 0.15 + act2Mix * 0.85,
                y: (1 - act2Mix) * 20,
              });
            }

            // Builder runs Act 1 ground trail (0.08 -> 0.54), then pauses softly at the handoff
            const builderProg = Math.min(drawnProgress, 0.54);
            const bPt = pathEl.getPointAtLength(totalLen * builderProg);
            const builderOpacity =
              drawnProgress <= 0.54
                ? 1
                : gsap.utils.clamp(0.32, 1, 1 - (drawnProgress - 0.54) * 2.8);
            if (builderRef.current) {
              gsap.set(builderRef.current, {
                left: `${(bPt.x / 1160) * 100}%`,
                top: `${(bPt.y / 400) * 100}%`,
                opacity: builderOpacity,
              });
            }

            // Baby Dragon lifts off at the 0.54 handoff and soars to 0.96 summit
            const dragonProg = Math.max(0.54, drawnProgress);
            const dPt = pathEl.getPointAtLength(totalLen * dragonProg);
            const dragonFadeIn = gsap.utils.clamp(
              0,
              1,
              (drawnProgress - 0.45) / 0.12
            );
            if (dragonRef.current) {
              gsap.set(dragonRef.current, {
                left: `${(dPt.x / 1160) * 100}%`,
                top: `${(dPt.y / 400) * 100}%`,
                opacity: dragonFadeIn,
                scale: 0.85 + dragonFadeIn * 0.15,
              });
            }

            // Smooth progress bar inside the floating story card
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
      className="relative z-20 -mt-10 sm:-mt-14 rounded-t-[36px] sm:rounded-t-[56px] border-t-2 border-white/90 bg-gradient-to-b from-[#EEF6FF] via-[#FFFDF8] to-[#FAF7F0] shadow-[0_-16px_44px_rgba(14,45,105,0.14)] overflow-x-clip"
    >
      {/* =====================================================================
          DESKTOP PINNED WINDING JOURNEY STAGE (Inspired by Brand Identity School 04)
          Uses CSS position:sticky + GSAP scrubbed SVG path (0px layout jump!)
         ===================================================================== */}
      <div ref={journeyWrapRef} className="hidden lg:block relative h-[270vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between pt-24 pb-8">
          {/* ACT 1 BACKDROP: Soft Illustrated Sunlit Village Meadow Hills */}
          <div
            ref={meadowBgRef}
            className="pointer-events-none absolute inset-0 z-0 will-change-transform"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 1440 900"
              preserveAspectRatio="xMidYMax slice"
              className="w-full h-full"
            >
              <defs>
                <linearGradient id="meadowHillFar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#D7EECE" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#EEF8E8" stopOpacity="0.2" />
                </linearGradient>
                <linearGradient id="meadowHillMid" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#C1E5B6" stopOpacity="0.52" />
                  <stop offset="100%" stopColor="#F5FBF0" stopOpacity="0.1" />
                </linearGradient>
                <linearGradient id="meadowHillNear" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#AEDBA3" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#FAF7F0" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Soft rolling meadow layers */}
              <path
                d="M0 590 Q 260 470, 560 555 T 1140 520 T 1440 560 L 1440 900 L 0 900 Z"
                fill="url(#meadowHillFar)"
              />
              <path
                d="M0 660 Q 340 565, 690 640 T 1440 605 L 1440 900 L 0 900 Z"
                fill="url(#meadowHillMid)"
              />
              <path
                d="M0 740 Q 420 660, 820 730 T 1440 700 L 1440 900 L 0 900 Z"
                fill="url(#meadowHillNear)"
              />
            </svg>
          </div>

          {/* ACT 2 BACKDROP: Soft Illustrated Sunlit Clouds & Golden Sunbeams */}
          <div
            ref={skyBgRef}
            className="pointer-events-none absolute inset-0 z-0 opacity-15 will-change-transform"
            aria-hidden="true"
          >
            <div
              className="absolute -top-24 right-[-6%] w-[780px] h-[780px] rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(255, 224, 110, 0.34) 0%, rgba(147, 197, 253, 0.18) 42%, transparent 72%)",
              }}
            />
            <svg
              viewBox="0 0 1440 900"
              preserveAspectRatio="xMidYMid slice"
              className="w-full h-full opacity-70"
            >
              {/* Soft stylized sunlit cloud silhouettes */}
              <g fill="#FFFFFF" fillOpacity="0.72">
                <ellipse cx="1060" cy="210" rx="185" ry="56" />
                <ellipse cx="1150" cy="182" rx="125" ry="58" />
                <ellipse cx="970" cy="202" rx="110" ry="44" />
                <ellipse cx="320" cy="490" rx="190" ry="54" fillOpacity="0.55" />
                <ellipse cx="420" cy="465" rx="120" ry="52" fillOpacity="0.55" />
                <ellipse cx="760" cy="360" rx="150" ry="42" fillOpacity="0.45" />
              </g>
            </svg>
          </div>

          {/* TOP HEADER (Left-aligned editorial rhythm like Brand Identity School 04) */}
          <div className="relative z-10 max-w-7xl w-full mx-auto px-8">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#1D63D8] mb-2">
              The Clan Capital of Innovation
            </p>
            <h2 className="font-display text-4xl xl:text-5xl text-[#111C33] leading-[1.05]">
              The HackMol <span className="text-[#D97706]">Journey</span>
            </h2>
            <p className="mt-2.5 text-sm xl:text-base text-slate-600 max-w-xl leading-relaxed">
              From our first GDGC NIT Jalandhar sprint to 7 iconic editions.
              Scroll to follow the Builder&apos;s village trail and soar with Baby
              Dragon into HackMol 8.0.
            </p>
          </div>

          {/* MIDDLE-LOWER WINDING SVG PATH + TRAVELLING MASCOTS + FLOATING 3D CARD */}
          <div className="relative z-10 max-w-7xl w-full mx-auto px-8 flex-1 flex items-center">
            <div className="relative w-full aspect-[1160/400] max-h-[56vh]">
              {/* Winding SVG Track */}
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
                    <stop offset="0%" stopColor="#1D63D8" />
                    <stop offset="52%" stopColor="#2563EB" />
                    <stop offset="100%" stopColor="#F59E0B" />
                  </linearGradient>
                </defs>

                {/* Base dotted preview track */}
                <path
                  d={JOURNEY_PATH_D}
                  stroke="#93C5FD"
                  strokeWidth="3"
                  strokeDasharray="4 10"
                  strokeLinecap="round"
                />

                {/* Solid scrubbed drawn trajectory */}
                <path
                  ref={pathRef}
                  d={JOURNEY_PATH_D}
                  stroke="url(#journeyPathGrad)"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>

              {/* 5 Milestone Nodes Locked to Exact SVG Curve Coordinates */}
              {journeyMilestones.map((m, idx) => {
                const pt = nodePoints[idx];
                if (!pt) return null;
                const isActive = idx === activeStep;
                const isReached = idx <= activeStep;
                // Keep ground-trail labels (01-03) cleanly BELOW the curve so Builder walks unobstructed above,
                // and keep sky-ascent labels (04-05) cleanly ABOVE the curve away from the bottom-right card!
                const labelBelow = idx <= 2;

                return (
                  <div
                    key={m.step}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none"
                    style={{ left: `${pt.xPct}%`, top: `${pt.yPct}%` }}
                  >
                    {/* Crisp milestone node dot */}
                    <div
                      className={`relative w-5 h-5 rounded-full border-[3px] transition-all duration-400 ease-out ${
                        isActive
                          ? "bg-[#FFD428] border-[#1D63D8] shadow-[0_0_0_6px_rgba(255,212,40,0.34)] scale-110"
                          : isReached
                            ? "bg-[#1D63D8] border-white shadow-sm"
                            : "bg-white border-sky-300"
                      }`}
                    />

                    {/* Clean milestone caption */}
                    <div
                      className={`absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-center transition-opacity duration-300 ${
                        labelBelow ? "top-7" : "bottom-7"
                      } ${isReached ? "opacity-100" : "opacity-55"}`}
                    >
                      <span className="block font-display text-xs text-[#1D63D8]">
                        {m.step}
                      </span>
                      <span className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#111C33]">
                        {m.shortLabel}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* ACT 1 MASCOT: Cheerful Builder travelling along the meadow trail */}
              <div
                ref={builderRef}
                className="pointer-events-none select-none absolute z-20 -translate-x-1/2 -translate-y-[82%] will-change-transform"
                aria-hidden="true"
              >
                <Image
                  src={cocAssets.builder}
                  alt=""
                  width={96}
                  height={96}
                  className="w-16 xl:w-20 h-auto object-contain drop-shadow-[0_10px_14px_rgba(15,35,80,0.28)]"
                />
              </div>

              {/* ACT 2 MASCOT: Baby Dragon lifting off at 03 and soaring to 05 */}
              <div
                ref={dragonRef}
                className="pointer-events-none select-none absolute z-20 -translate-x-1/2 -translate-y-[88%] will-change-transform"
                aria-hidden="true"
              >
                <Image
                  src={cocAssets.dragon}
                  alt=""
                  width={108}
                  height={108}
                  className="w-20 xl:w-24 h-auto object-contain drop-shadow-[0_14px_18px_rgba(15,35,80,0.26)]"
                />
              </div>

              {/* FLOATING 3D-TILTING STORY CARD (Sleek, tucked into Bottom-Right Open Quadrant) */}
              <div className="absolute bottom-[-34px] right-0 z-30 w-[335px] xl:w-[365px]">
                <article
                  key={current.step}
                  className="journey-card-flip rounded-3xl overflow-hidden bg-[#112454] text-white border border-sky-300/30 shadow-[0_24px_56px_rgba(10,25,64,0.32)]"
                  style={{
                    background:
                      "radial-gradient(120% 100% at 85% 0%, #1E4EAD 0%, #132F70 52%, #0C1F4A 100%)",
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
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#0C1F4A]/80 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-2">
                      <span className="font-heading px-2.5 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-[#0B1B42]/80 text-[#FFE047] border border-amber-300/30 backdrop-blur-xs">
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
                    <div className="mt-3 pt-2.5 border-t border-white/12 flex items-center justify-between gap-2">
                      <span className="font-heading text-xs font-bold text-[#FFE047]">
                        {current.highlight}
                      </span>
                      <span className="font-heading text-[10px] font-semibold text-sky-200/75">
                        Scroll to explore
                      </span>
                    </div>
                  </div>
                </article>

                {/* Thin continuous journey bar directly beneath the card */}
                <div className="mt-2.5 h-1.5 w-full rounded-full bg-sky-200/70 overflow-hidden">
                  <div
                    ref={cardBarRef}
                    className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#1D63D8] via-[#3B82F6] to-[#F59E0B] will-change-transform"
                    style={{ transform: "scaleX(0.2)" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          MOBILE CLEAN VERTICAL STORY TRAIL (Zero Scroll-Pinning, 60fps!)
         ===================================================================== */}
      <div className="lg:hidden max-w-2xl mx-auto px-4 sm:px-6 pt-16 pb-6">
        <div className="text-center mb-10">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#1D63D8] mb-2">
            The Clan Capital of Innovation
          </p>
          <h2 className="font-display text-4xl text-[#111C33]">
            The HackMol <span className="text-[#D97706]">Journey</span>
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            From our first GDGC NIT Jalandhar sprint to 7 iconic editions,
            leading straight into HackMol 8.0.
          </p>
        </div>

        <ScrollRevealGrid className="space-y-5">
          {journeyMilestones.map((m) => (
            <article
              key={m.step}
              className="rounded-3xl overflow-hidden bg-white border border-sky-200/90 shadow-[0_12px_30px_rgba(15,23,42,0.06)]"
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
                <span className="absolute top-3 left-3 font-heading px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-[#0B1B42]/80 text-[#FFE047] border border-amber-300/30 backdrop-blur-xs">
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

      {/* =====================================================================
          4 LEGACY STATS CARDS PAYOFF (Shared Desktop & Mobile)
         ===================================================================== */}
      <div
        ref={statsRef}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-8 pb-20 sm:pb-28"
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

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

// Winding sunlit Village Trail (01 -> 03) with a comfortable mid-viewport valley (y<=292)
// so full-height characters & pills NEVER clip on 1366x768 or 1440x900 laptop screens!
const JOURNEY_PATH_D =
  "M 32 238 C 140 185, 220 190, 310 258 C 392 315, 472 302, 558 214 C 638 128, 745 78, 885 48 C 980 28, 1060 22, 1125 18";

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
      <p className="relative z-10 font-heading mt-1 text-[15px] font-semibold text-slate-600">
        {stat.label}
      </p>
    </div>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const journeyWrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const championRef = useRef<HTMLDivElement>(null);
  const phoenixRef = useRef<HTMLDivElement>(null);
  const handoffFlareRef = useRef<HTMLDivElement>(null);
  const meadowWorldRef = useRef<HTMLDivElement>(null);
  const skyWorldRef = useRef<HTMLDivElement>(null);
  const cloudMistRef = useRef<HTMLDivElement>(null);
  const sunbeamRef = useRef<HTMLDivElement>(null);
  const cardPhotoRef = useRef<HTMLDivElement>(null);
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

  // Desktop Full-Screen Living Clash World: Multi-Layer Parallax + Sunburst Royal Champion -> Phoenix Handoff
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

        const p0 = pathEl.getPointAtLength(totalLen * 0.08);
        if (championRef.current) {
          gsap.set(championRef.current, {
            left: `${(p0.x / 1160) * 100}%`,
            top: `${(p0.y / 400) * 100}%`,
            xPercent: -50,
            yPercent: -94,
            y: 0,
            opacity: 1,
            scale: 1,
          });
        }
        const pHandoff = pathEl.getPointAtLength(totalLen * 0.52);
        if (phoenixRef.current) {
          gsap.set(phoenixRef.current, {
            left: `${(pHandoff.x / 1160) * 100}%`,
            top: `${(pHandoff.y / 400) * 100}%`,
            xPercent: -50,
            yPercent: -82,
            y: 0,
            opacity: 0,
            scale: 0.72,
            rotate: -18,
          });
        }
        if (handoffFlareRef.current) {
          gsap.set(handoffFlareRef.current, {
            left: `${(pHandoff.x / 1160) * 100}%`,
            top: `${(pHandoff.y / 400) * 100}%`,
            xPercent: -50,
            yPercent: -50,
            opacity: 0,
            scale: 0.5,
          });
        }

        ScrollTrigger.create({
          trigger: wrap,
          start: "top top",
          end: "bottom bottom",
          scrub: reduced ? false : 0.45,
          onUpdate: (self) => {
            const p = self.progress;
            const drawnProgress = 0.08 + p * 0.86; // 0.08 -> 0.94
            pathEl.style.strokeDashoffset = `${totalLen * (1 - drawnProgress)}`;

            // 1. Living Multi-Layer World Camera Motion (Meadow -> Sunlit Sky + Foreground Clouds + Sunbeams)
            const act2Mix = gsap.utils.clamp(0, 1, (p - 0.36) / 0.28);

            if (meadowWorldRef.current) {
              gsap.set(meadowWorldRef.current, {
                opacity: 1 - act2Mix,
                scale: 1.04 + p * 0.16,
                xPercent: 2 - p * 6.5,
                yPercent: act2Mix * 6,
              });
            }

            if (skyWorldRef.current) {
              gsap.set(skyWorldRef.current, {
                opacity: act2Mix,
                scale: 1.16 - act2Mix * 0.1 + (p - 0.5) * 0.07,
                xPercent: 3 - p * 6,
                yPercent: (1 - act2Mix) * -5,
              });
            }

            // Foreground volumetric cloud mist gliding faster (1.6x depth parallax!)
            if (cloudMistRef.current) {
              gsap.set(cloudMistRef.current, {
                xPercent: 6 - p * 18,
                yPercent: (1 - act2Mix) * 8 - act2Mix * 4,
                opacity: 0.22 + act2Mix * 0.48,
              });
            }

            // Warm golden sunbeams breathing gently from upper-right sky
            if (sunbeamRef.current) {
              gsap.set(sunbeamRef.current, {
                opacity: 0.32 + act2Mix * 0.42,
                rotate: -4 + p * 7,
                scale: 1 + p * 0.08,
              });
            }

            // 2. Act 1 Legend: Royal Champion charging cleanly ON TOP of the curve (yPercent: -94 preserved!)
            const champProg = Math.min(drawnProgress, 0.52);
            const cPt = pathEl.getPointAtLength(totalLen * champProg);
            const cAhead = pathEl.getPointAtLength(
              Math.min(totalLen, totalLen * champProg + 8)
            );
            const slopeDeg =
              (Math.atan2(cAhead.y - cPt.y, cAhead.x - cPt.x) * 180) / Math.PI;
            const champTilt = gsap.utils.clamp(-8, 8, slopeDeg * 0.22);
            const strideBob =
              drawnProgress < 0.52 ? Math.sin(p * 36) * 4 : 0;
            const champExit = gsap.utils.clamp(
              0,
              1,
              (drawnProgress - 0.46) / 0.1
            );

            if (championRef.current) {
              gsap.set(championRef.current, {
                left: `${(cPt.x / 1160) * 100}%`,
                top: `${(cPt.y / 400) * 100}%`,
                xPercent: -50,
                yPercent: -94,
                y: strideBob - champExit * 14,
                opacity: 1 - champExit,
                rotate: champTilt - champExit * 6,
                scale: 1 - champExit * 0.08,
              });
            }

            // 3. Sunlit Golden Burst Handoff Flare right at Milestone 03 (0.44 -> 0.60)
            const flareDist = Math.abs(drawnProgress - 0.52);
            const flareIntensity = gsap.utils.clamp(0, 1, 1 - flareDist / 0.09);
            if (handoffFlareRef.current) {
              gsap.set(handoffFlareRef.current, {
                xPercent: -50,
                yPercent: -50,
                opacity: flareIntensity * 0.9,
                scale: 0.65 + flareIntensity * 0.85,
              });
            }

            // 4. Act 2 Sky Legend: Blazing Phoenix soaring cleanly ABOVE the sky curve!
            const phoenixProg = Math.max(0.52, drawnProgress);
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
              (drawnProgress - 0.45) / 0.1
            );
            const wingSoar =
              drawnProgress > 0.52 ? Math.sin(p * 28) * 5 : 0;

            if (phoenixRef.current) {
              gsap.set(phoenixRef.current, {
                left: `${(phPt.x / 1160) * 100}%`,
                top: `${(phPt.y / 400) * 100}%`,
                xPercent: -50,
                yPercent: -82,
                y: wingSoar + (1 - phoenixFade) * 18,
                opacity: phoenixFade,
                scale: 0.72 + phoenixFade * 0.28,
                rotate: phoenixBank,
              });
            }

            // 5. Scroll-synced Ken-Burns photo breath inside the sunlit glass story card
            const stepCount = journeyMilestones.length;
            const localProgress = (p * stepCount) % 1;
            if (cardPhotoRef.current) {
              gsap.set(cardPhotoRef.current, {
                scale: 1 + localProgress * 0.06,
              });
            }

            if (cardBarRef.current) {
              gsap.set(cardBarRef.current, {
                scaleX: 0.2 + p * 0.8,
              });
            }

            const idx = Math.min(
              stepCount - 1,
              Math.max(0, Math.floor(p * stepCount))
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
      className="relative z-20 -mt-10 sm:-mt-14 rounded-t-[36px] sm:rounded-t-[56px] border-t-2 border-white/85 bg-[#FAF7F0] shadow-[0_-18px_48px_rgba(14,45,105,0.2)] overflow-x-clip"
    >
      {/* =====================================================================
          DESKTOP FULL-SCREEN LIVING CLASH WORLD (Bright Meadow -> Golden Sky)
         ===================================================================== */}
      <div
        ref={journeyWrapRef}
        className="hidden lg:block relative h-[295vh] rounded-t-[56px] overflow-x-clip"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden rounded-t-[56px] flex flex-col justify-between pt-24 pb-8 bg-[#2477EC]">
          {/* ACT 1 PAINTED WORLD: Bright Sunlit Emerald Clash Valley */}
          <div
            ref={meadowWorldRef}
            className="pointer-events-none absolute -inset-10 z-0 will-change-transform"
            style={{ transformOrigin: "50% 55%" }}
            aria-hidden="true"
          >
            <Image
              src={cocAssets.worldMeadow}
              alt=""
              fill
              unoptimized
              sizes="100vw"
              className="object-cover object-center brightness-[1.07] saturate-[1.12]"
            />
          </div>

          {/* ACT 2 PAINTED WORLD: Radiant Golden Clan Capital Sky & Floating Islands */}
          <div
            ref={skyWorldRef}
            className="pointer-events-none absolute -inset-10 z-0 opacity-0 will-change-transform"
            style={{ transformOrigin: "50% 45%" }}
            aria-hidden="true"
          >
            <Image
              src={cocAssets.worldSky}
              alt=""
              fill
              unoptimized
              sizes="100vw"
              className="object-cover object-center brightness-[1.06] saturate-[1.12]"
            />
          </div>

          {/* LIVE DRIFTING GOLDEN SUNBEAMS (Soft radial-masked, zero hard box edge!) */}
          <div
            ref={sunbeamRef}
            className="pointer-events-none absolute -top-28 -right-24 w-[820px] h-[820px] z-[1] opacity-35 blur-2xl will-change-transform"
            style={{
              background:
                "conic-gradient(from 205deg at 78% 18%, transparent 0deg, rgba(255,244,184,0.34) 16deg, transparent 34deg, rgba(255,232,140,0.28) 52deg, transparent 74deg, rgba(255,248,204,0.24) 94deg, transparent 120deg)",
              WebkitMaskImage:
                "radial-gradient(circle at 76% 20%, black 12%, transparent 68%)",
              maskImage:
                "radial-gradient(circle at 76% 20%, black 12%, transparent 68%)",
              mixBlendMode: "screen",
            }}
            aria-hidden="true"
          />

          {/* FOREGROUND PARALLAX VOLUMETRIC CLOUD WISPS (1.6x Scroll Depth!) */}
          <div
            ref={cloudMistRef}
            className="pointer-events-none absolute inset-x-[-12%] bottom-[-8%] h-[42%] z-[2] opacity-25 will-change-transform"
            aria-hidden="true"
          >
            <div
              className="absolute bottom-0 left-[4%] w-[420px] h-[180px] rounded-full blur-2xl"
              style={{
                background:
                  "radial-gradient(ellipse, rgba(255,255,255,0.62) 0%, rgba(255,250,235,0.22) 55%, transparent 78%)",
              }}
            />
            <div
              className="absolute bottom-6 left-[34%] w-[460px] h-[160px] rounded-full blur-2xl"
              style={{
                background:
                  "radial-gradient(ellipse, rgba(255,255,255,0.48) 0%, rgba(224,242,254,0.18) 55%, transparent 78%)",
              }}
            />
            <div
              className="absolute bottom-2 right-[6%] w-[400px] h-[170px] rounded-full blur-2xl"
              style={{
                background:
                  "radial-gradient(ellipse, rgba(255,248,220,0.52) 0%, transparent 75%)",
              }}
            />
          </div>

          {/* Ultra-light Top Sky Contrast Veil — keeps the world cheerful & bright */}
          <div
            className="pointer-events-none absolute inset-0 z-[2]"
            aria-hidden="true"
          >
            <div className="absolute top-0 inset-x-0 h-56 bg-gradient-to-b from-[#0A255E]/38 via-[#0A255E]/12 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 h-36 bg-gradient-to-t from-[#0A2044]/26 via-transparent to-transparent" />
          </div>

          {/* TOP HEADER (Larger, Refined Typography over Bright Azure Sky) */}
          <div className="relative z-10 max-w-7xl w-full mx-auto px-8">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-[#FFE047] drop-shadow-[0_2px_6px_rgba(8,22,56,0.7)] mb-2">
              The Clan Capital of Innovation
            </p>
            <h2 className="font-display text-5xl xl:text-[54px] text-white coc-stroke-hero leading-[1.04]">
              The HackMol <span className="text-[#FFE047]">Journey</span>
            </h2>
            <p className="mt-3 font-sans text-[15px] xl:text-[16.5px] font-medium text-white/95 max-w-xl leading-relaxed drop-shadow-[0_2px_10px_rgba(8,22,56,0.68)]">
              From our first GDGC NIT Jalandhar sprint to 7 iconic editions.
              Scroll through the Clash valley with the Royal Champion and soar
              with Phoenix into HackMol 8.0.
            </p>
          </div>

          {/* MIDDLE-LOWER LUMINOUS WINDING PATH + HERO-SCALE CHARACTERS + SUNLIT GLASS CARD */}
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
                    <stop offset="50%" stopColor="#FFF8D6" />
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
                      stdDeviation="4.5"
                      floodColor="#FFD428"
                      floodOpacity="0.72"
                    />
                  </filter>
                </defs>

                <path
                  d={JOURNEY_PATH_D}
                  stroke="rgba(255,255,255,0.72)"
                  strokeWidth="3.5"
                  strokeDasharray="5 11"
                  strokeLinecap="round"
                />

                <path
                  ref={pathRef}
                  d={JOURNEY_PATH_D}
                  stroke="url(#journeyPathGrad)"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  filter="url(#journeyGlow)"
                />
              </svg>

              {/* 5 Crisp Frosted Milestone Nodes */}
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
                    <div
                      className={`relative w-5 h-5 rounded-full border-[3px] transition-all duration-400 ease-out ${
                        isActive
                          ? "bg-[#FFE047] border-white shadow-[0_0_0_7px_rgba(255,224,71,0.45),0_4px_14px_rgba(0,0,0,0.35)] scale-115"
                          : isReached
                            ? "bg-[#FFD428] border-white shadow-[0_2px_10px_rgba(0,0,0,0.3)]"
                            : "bg-white/95 border-[#1D63D8]/70 shadow-sm"
                      }`}
                    />

                    <div
                      className={`absolute left-1/2 -translate-x-1/2 whitespace-nowrap transition-all duration-300 ${
                        labelBelow ? "top-7" : "bottom-7"
                      } ${isReached ? "opacity-100" : "opacity-85"}`}
                    >
                      <div
                        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full backdrop-blur-md border shadow-[0_6px_16px_rgba(6,18,44,0.24)] ${
                          isActive
                            ? "bg-[#0B1E4A]/92 border-[#FFE047]/90"
                            : "bg-[#0B1E4A]/70 border-white/28"
                        }`}
                      >
                        <span className="font-heading text-[11px] font-bold tracking-wider text-[#FFE047] tabular-nums">
                          {m.step}
                        </span>
                        <span className="w-px h-3 bg-white/25" aria-hidden="true" />
                        <span className="font-heading text-xs font-semibold tracking-[0.02em] text-white">
                          {m.shortLabel}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* GOLDEN SUNBURST HANDOFF FLARE at Milestone 03 */}
              <div
                ref={handoffFlareRef}
                className="pointer-events-none select-none absolute z-15 w-52 h-52 rounded-full blur-xl will-change-transform"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,244,179,0.92) 0%, rgba(255,204,51,0.52) 40%, transparent 72%)",
                  mixBlendMode: "screen",
                }}
                aria-hidden="true"
              />

              {/* ACT 1 HERO LEGEND: Fierce Royal Champion standing cleanly ON TOP of the curve */}
              <div
                ref={championRef}
                className="pointer-events-none select-none absolute z-20 will-change-transform"
                aria-hidden="true"
              >
                <div className="relative flex flex-col items-center">
                  <div className="absolute -bottom-1 w-28 h-4 rounded-[100%] bg-black/32 blur-sm" />
                  <Image
                    src={cocAssets.royalChampion}
                    alt=""
                    width={240}
                    height={195}
                    className="relative z-10 w-36 xl:w-44 h-auto object-contain drop-shadow-[0_16px_22px_rgba(8,20,48,0.42)]"
                  />
                </div>
              </div>

              {/* ACT 2 SKY LEGEND: Blazing Phoenix soaring cleanly ABOVE the sky curve */}
              <div
                ref={phoenixRef}
                className="pointer-events-none select-none absolute z-20 will-change-transform"
                aria-hidden="true"
              >
                <div className="relative flex items-center justify-center">
                  <div
                    className="absolute inset-0 scale-125 rounded-full blur-xl"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(255, 212, 59, 0.58) 0%, rgba(249, 115, 22, 0.25) 45%, transparent 72%)",
                    }}
                  />
                  <Image
                    src={cocAssets.phoenix}
                    alt=""
                    width={260}
                    height={175}
                    className="relative z-10 w-44 xl:w-52 h-auto object-contain drop-shadow-[0_18px_24px_rgba(120,35,0,0.4)]"
                  />
                </div>
              </div>

              {/* INTEGRAL SUNLIT FROSTED-GLASS 3D STORY CARD (Bright, Airy, Part of the World!) */}
              <div className="absolute bottom-[-34px] right-0 z-30 w-[350px] xl:w-[385px]">
                <article
                  key={current.step}
                  className="journey-card-flip rounded-3xl overflow-hidden bg-white/82 backdrop-blur-xl border border-white/90 ring-1 ring-inset ring-white/80 shadow-[0_24px_56px_rgba(12,35,88,0.24)]"
                >
                  {/* Full-Bleed Scenic Photo Stage with Scroll-Synced Ken-Burns Breath */}
                  <div
                    className={`relative h-36 xl:h-40 w-full overflow-hidden ${
                      current.isArtwork
                        ? "bg-gradient-to-b from-[#BCE0FF] via-[#E1F2FF] to-[#FFFDF5] flex items-center justify-center p-2.5"
                        : "bg-slate-900"
                    }`}
                  >
                    <div
                      ref={cardPhotoRef}
                      className="w-full h-full flex items-center justify-center will-change-transform"
                    >
                      <Image
                        src={current.image}
                        alt={current.imageAlt}
                        width={520}
                        height={340}
                        className={
                          current.isArtwork
                            ? "h-full w-auto object-contain drop-shadow-[0_14px_20px_rgba(15,35,80,0.26)]"
                            : "w-full h-full object-cover"
                        }
                      />
                    </div>
                    {/* Soft sunlit mist feather blending the photo seamlessly into the bright glass body */}
                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-white/85 via-white/30 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="font-heading px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#0F2458]/82 text-[#FFE047] border border-white/30 backdrop-blur-md shadow-sm">
                        {current.act} • {current.step} / 05
                      </span>
                    </div>
                  </div>

                  {/* Crisp, Refined Sunlit Glass Typography */}
                  <div className="px-5 pt-3.5 pb-4 xl:px-6 xl:pb-5">
                    <h3 className="font-heading text-xl xl:text-[22px] font-bold text-[#0F1D3A] leading-snug tracking-tight">
                      {current.title}
                    </h3>
                    <p className="mt-1.5 font-sans text-[13.5px] xl:text-[14.5px] font-medium text-slate-700 leading-relaxed">
                      {current.summary}
                    </p>
                    <div className="mt-3.5 pt-2.5 border-t border-sky-900/10 flex items-center justify-between gap-2">
                      <span className="font-heading text-xs xl:text-[13px] font-bold text-[#1D56C4]">
                        {current.highlight}
                      </span>
                      <span className="font-heading text-[11px] font-semibold text-amber-700/85">
                        Scroll to travel
                      </span>
                    </div>
                  </div>
                </article>

                {/* Thin luminous progress bar directly beneath the glass card */}
                <div className="mt-2.5 h-1.5 w-full rounded-full bg-white/40 backdrop-blur-xs overflow-hidden shadow-xs">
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
          MOBILE LIVING CLASH BANNER + VERTICAL STORY TRAIL (Zero Pinning, 60fps!)
         ===================================================================== */}
      <div className="lg:hidden">
        <div className="relative overflow-hidden rounded-t-[36px] px-5 pt-14 pb-12 text-center">
          <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
            <Image
              src={cocAssets.worldMeadow}
              alt=""
              fill
              unoptimized
              sizes="100vw"
              className="object-cover object-center brightness-[1.04] saturate-[1.1]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0A2256]/50 via-[#0A2256]/32 to-[#FAF7F0]" />
          </div>

          <div className="relative z-10 max-w-md mx-auto">
            <div className="flex justify-center mb-3">
              <Image
                src={cocAssets.phoenix}
                alt="Clash Phoenix"
                width={170}
                height={115}
                className="w-32 h-auto object-contain drop-shadow-[0_12px_20px_rgba(8,20,48,0.42)]"
              />
            </div>
            <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#FFE047] mb-1.5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">
              The Clan Capital of Innovation
            </p>
            <h2 className="font-display text-4xl text-white coc-stroke-hero">
              The HackMol <span className="text-[#FFE047]">Journey</span>
            </h2>
            <p className="mt-2.5 text-[15px] font-sans font-medium text-white/95 leading-relaxed drop-shadow-[0_2px_6px_rgba(8,22,56,0.7)]">
              From our first GDGC NIT Jalandhar sprint to 7 iconic editions,
              leading straight into HackMol 8.0.
            </p>
          </div>
        </div>

        <div className="max-w-2xl mx-auto px-4 sm:px-6 pb-6 -mt-4 relative z-10">
          <ScrollRevealGrid className="space-y-5">
            {journeyMilestones.map((m) => (
              <article
                key={m.step}
                className="rounded-3xl overflow-hidden bg-white/95 border border-sky-200/80 shadow-[0_12px_32px_rgba(15,23,42,0.08)]"
              >
                <div
                  className={`relative h-48 w-full overflow-hidden ${
                    m.isArtwork
                      ? "bg-gradient-to-b from-[#BCE0FF] via-[#E1F2FF] to-[#FFFDF5] flex items-center justify-center p-4"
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
                        ? "h-full w-auto object-contain drop-shadow-[0_12px_18px_rgba(15,35,80,0.26)]"
                        : "w-full h-full object-cover"
                    }
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-white/90 via-white/30 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute top-3 left-3 font-heading px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#0F2458]/82 text-[#FFE047] border border-white/30 backdrop-blur-md">
                    {m.act} • {m.step} / 05
                  </span>
                </div>
                <div className="px-5 pt-3.5 pb-5">
                  <h3 className="font-heading text-xl font-bold text-[#0F1D3A] tracking-tight">
                    {m.title}
                  </h3>
                  <p className="mt-1.5 font-sans text-[14.5px] text-slate-700 leading-relaxed">
                    {m.summary}
                  </p>
                  <p className="mt-3 pt-2.5 border-t border-slate-100 font-heading text-xs font-bold text-[#1D56C4]">
                    {m.highlight}
                  </p>
                </div>
              </article>
            ))}
          </ScrollRevealGrid>
        </div>
      </div>

      {/* =====================================================================
          4 LEGACY STATS CARDS PAYOFF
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

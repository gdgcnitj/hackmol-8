"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { HiClock, HiUsers, HiTrophy, HiMapPin } from "react-icons/hi2";
import { aboutContent, stats } from "@/data/about";
import { cocAssets } from "@/data/assets";
import type { StatItem } from "@/types";
import SectionHeading from "@/components/ui/SectionHeading";
import { ResourceIcon } from "@/components/ui/ClashCrest";
import ScrollRevealGrid from "@/components/ui/ScrollRevealGrid";

gsap.registerPlugin(ScrollTrigger);

const highlightIcons = [HiClock, HiUsers, HiTrophy, HiMapPin];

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
  { border: string; number: string; hoverGlow: string }
> = {
  gold: {
    border: "border-amber-200 hover:border-amber-400",
    number: "text-[#D97706]",
    hoverGlow: "hover:shadow-[0_14px_30px_rgba(217,119,6,0.14)]",
  },
  elixir: {
    border: "border-fuchsia-200 hover:border-fuchsia-400",
    number: "text-[#A21CAF]",
    hoverGlow: "hover:shadow-[0_14px_30px_rgba(162,28,175,0.12)]",
  },
  gem: {
    border: "border-emerald-200 hover:border-emerald-400",
    number: "text-[#15803D]",
    hoverGlow: "hover:shadow-[0_14px_30px_rgba(21,128,61,0.12)]",
  },
  sky: {
    border: "border-sky-200 hover:border-sky-400",
    number: "text-[#1D63D8]",
    hoverGlow: "hover:shadow-[0_14px_30px_rgba(29,99,216,0.12)]",
  },
};

function StatCard({ stat, animate }: { stat: StatItem; animate: boolean }) {
  const count = useCountUp(stat.end, 1350, animate);
  const accent = statAccentMap[stat.accent];

  return (
    <div
      className={`group rounded-2xl p-5 sm:p-6 bg-white border ${accent.border} ${accent.hoverGlow} shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition-all duration-250 hover:-translate-y-1`}
    >
      <div className="mb-3 inline-block transition-transform duration-250 group-hover:scale-110">
        <ResourceIcon type={stat.accent} className="w-8 h-8" />
      </div>
      <p className="font-display text-3xl sm:text-4xl text-[#111C33] tabular-nums tracking-wide">
        {count.toLocaleString()}
        <span className={accent.number}>{stat.suffix}</span>
      </p>
      <p className="font-heading mt-1 text-sm font-semibold text-slate-600">
        {stat.label}
      </p>
    </div>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const contentGridRef = useRef<HTMLDivElement>(null);
  const townHallCardRef = useRef<HTMLDivElement>(null);
  const townHallSkyRef = useRef<HTMLDivElement>(null);
  const townHallImgRef = useRef<HTMLDivElement>(null);
  const [animateStats, setAnimateStats] = useState(false);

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

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const mm = gsap.matchMedia();

      // DESKTOP: Choreographed Town Hall entrance + 2-layer sky parallax + cascading story reveal
      mm.add("(min-width: 1024px)", () => {
        if (contentGridRef.current) {
          const introTl = gsap.timeline({
            scrollTrigger: {
              trigger: contentGridRef.current,
              start: "top 88%",
              once: true,
            },
          });

          if (townHallCardRef.current) {
            introTl.from(
              townHallCardRef.current,
              {
                y: 26,
                scale: 0.96,
                opacity: 0,
                duration: 0.6,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
              0
            );
          }

          if (townHallImgRef.current) {
            introTl.from(
              townHallImgRef.current,
              {
                y: 18,
                scale: 0.9,
                opacity: 0,
                duration: 0.65,
                ease: "back.out(1.3)",
                clearProps: "opacity",
              },
              0.1
            );
          }

          introTl
            .from(
              ".about-copy-stagger",
              {
                x: 20,
                opacity: 0,
                duration: 0.52,
                stagger: 0.08,
                ease: "power2.out",
                clearProps: "transform,opacity",
              },
              0.12
            )
            .from(
              ".about-highlight-chip",
              {
                y: 14,
                opacity: 0,
                duration: 0.45,
                stagger: 0.06,
                ease: "power2.out",
                clearProps: "transform,opacity",
              },
              0.28
            );
        }

        // Smooth continuous 2-layer depth inside the Town Hall card as you scroll past
        if (townHallImgRef.current && townHallCardRef.current) {
          gsap.fromTo(
            townHallImgRef.current,
            { y: 12 },
            {
              y: -16,
              ease: "none",
              scrollTrigger: {
                trigger: townHallCardRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.45,
              },
            }
          );
        }

        if (townHallSkyRef.current && townHallCardRef.current) {
          gsap.fromTo(
            townHallSkyRef.current,
            { yPercent: -8, scale: 1 },
            {
              yPercent: 10,
              scale: 1.08,
              ease: "none",
              scrollTrigger: {
                trigger: townHallCardRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.45,
              },
            }
          );
        }
      });

      // MOBILE: Clean, crisp single-pass entrance
      mm.add("(max-width: 1023px)", () => {
        if (townHallCardRef.current) {
          gsap.from(townHallCardRef.current, {
            scale: 0.96,
            y: 16,
            opacity: 0,
            duration: 0.5,
            ease: "back.out(1.18)",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: townHallCardRef.current,
              start: "top 92%",
              once: true,
            },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative z-20 -mt-10 sm:-mt-14 rounded-t-[36px] sm:rounded-t-[56px] border-t-2 border-white/90 pt-16 sm:pt-24 pb-20 sm:pb-28 bg-gradient-to-b from-[#EEF6FF] via-[#FFFDF8] to-[#FAF7F0] shadow-[0_-16px_44px_rgba(14,45,105,0.14)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="The Clan Capital of Innovation"
          title="About"
          highlight="HackMol 8.0"
          description={aboutContent.description}
          theme="light"
        />

        {/* Two-column Cheerful Editorial Layout */}
        <div
          ref={contentGridRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16"
        >
          {/* Left Town Hall Card — Vibrant Sunlit Sky Backdrop with 2-Layer Micro-Parallax */}
          <div className="lg:col-span-5">
            <div
              ref={townHallCardRef}
              className="group relative rounded-3xl overflow-hidden border border-sky-200/80 p-7 sm:p-8 shadow-[0_20px_50px_rgba(29,99,216,0.12)]"
              style={{
                background:
                  "linear-gradient(155deg, #D9EEFF 0%, #C6E3FF 50%, #EAF5FF 100%)",
              }}
            >
              {/* Soft sunlit sky aura that drifts gently on scroll */}
              <div
                ref={townHallSkyRef}
                className="pointer-events-none absolute -inset-8 will-change-transform"
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(circle at 50% 34%, rgba(255, 245, 198, 0.78) 0%, rgba(255, 255, 255, 0.35) 38%, transparent 70%)",
                }}
              />

              {/* Subtle grass-meadow ground glow beneath Town Hall */}
              <div
                className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-20 w-56 h-10 rounded-[100%] bg-emerald-600/20 blur-md"
                aria-hidden="true"
              />

              <div
                ref={townHallImgRef}
                className="relative z-10 flex items-center justify-center py-3 will-change-transform"
              >
                <Image
                  src={cocAssets.townHall}
                  alt="HackMol 8.0 Town Hall"
                  width={360}
                  height={360}
                  className="w-60 sm:w-72 h-auto object-contain drop-shadow-[0_20px_28px_rgba(15,35,80,0.28)] transition-transform duration-350 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="relative z-10 mt-4 pt-4 border-t border-sky-900/10 flex items-center justify-between text-sm font-heading font-semibold text-[#173061]">
                <span>NIT Jalandhar • Alongside Utkansh</span>
                <span className="text-[#D97706]">8th Edition</span>
              </div>
            </div>
          </div>

          {/* Right Story & Interactive Highlight Grid */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="about-copy-stagger font-display text-3xl sm:text-4xl leading-tight text-[#111C33]">
              {aboutContent.subtitle}{" "}
              <span className="text-[#1D63D8]">
                {aboutContent.subtitleHighlight}
              </span>
            </h3>

            <div className="space-y-4 text-slate-600 text-base leading-relaxed">
              {aboutContent.paragraphs.map((text, idx) => (
                <p key={idx} className="about-copy-stagger">
                  {text}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {aboutContent.highlights.map((item, idx) => {
                const Icon = highlightIcons[idx] ?? HiClock;
                return (
                  <div
                    key={item.label}
                    className="about-highlight-chip group rounded-xl bg-white border border-slate-200/90 hover:border-sky-300 px-4 py-3.5 shadow-[0_4px_14px_rgba(15,23,42,0.04)] hover:shadow-[0_10px_24px_rgba(29,99,216,0.1)] transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <div className="flex items-center gap-1.5 text-[#1D63D8] mb-1">
                      <Icon className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:scale-110" />
                      <p className="font-heading text-xs font-semibold text-slate-500">
                        {item.label}
                      </p>
                    </div>
                    <p className="font-display text-base text-[#111C33]">
                      {item.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 4 Legacy Stats Cards with Subtle Scroll-Reveal Choreography */}
        <div ref={statsRef}>
          <ScrollRevealGrid className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((stat) => (
              <StatCard key={stat.label} stat={stat} animate={animateStats} />
            ))}
          </ScrollRevealGrid>
        </div>
      </div>
    </section>
  );
}

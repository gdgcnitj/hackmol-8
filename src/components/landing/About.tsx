"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { aboutContent, stats } from "@/data/about";
import { cocAssets } from "@/data/assets";
import type { StatItem } from "@/types";
import SectionHeading from "@/components/ui/SectionHeading";
import { ResourceIcon } from "@/components/ui/ClashCrest";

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

const statAccentMap: Record<StatItem["accent"], { border: string; number: string }> = {
  gold: { border: "border-amber-200 hover:border-amber-400", number: "text-[#D97706]" },
  elixir: { border: "border-fuchsia-200 hover:border-fuchsia-400", number: "text-[#A21CAF]" },
  gem: { border: "border-emerald-200 hover:border-emerald-400", number: "text-[#15803D]" },
  sky: { border: "border-sky-200 hover:border-sky-400", number: "text-[#1D63D8]" },
};

function StatCard({ stat, animate }: { stat: StatItem; animate: boolean }) {
  const count = useCountUp(stat.end, 1350, animate);
  const accent = statAccentMap[stat.accent];

  return (
    <div
      className={`rounded-2xl p-5 sm:p-6 bg-white border ${accent.border} shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition-all duration-250 hover:-translate-y-1`}
    >
      <div className="mb-3">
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
  const statsRef = useRef<HTMLDivElement>(null);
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
      { threshold: 0.25 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#FAF7F0] via-[#FFFDF8] to-[#F4F8FF] overflow-hidden"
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16">
          {/* Left Town Hall Card — Vibrant Sky & Cloud Backdrop */}
          <div className="lg:col-span-5">
            <div
              className="relative rounded-3xl overflow-hidden border border-sky-200/80 p-7 sm:p-8 shadow-[0_20px_50px_rgba(29,99,216,0.12)]"
              style={{
                background:
                  "linear-gradient(155deg, #E2F1FF 0%, #CBE5FF 48%, #EAF5FF 100%)",
              }}
            >
              <div className="flex items-center justify-center py-3">
                <Image
                  src={cocAssets.townHall}
                  alt="HackMol 8.0 Town Hall"
                  width={360}
                  height={360}
                  className="w-60 sm:w-72 h-auto object-contain drop-shadow-[0_20px_28px_rgba(15,35,80,0.28)]"
                />
              </div>

              <div className="mt-4 pt-4 border-t border-sky-900/10 flex items-center justify-between text-sm font-heading font-semibold text-[#173061]">
                <span>NIT Jalandhar • Alongside Utkansh</span>
                <span className="text-[#D97706]">8th Edition</span>
              </div>
            </div>
          </div>

          {/* Right Story & Highlight Grid */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-display text-3xl sm:text-4xl leading-tight text-[#111C33]">
              {aboutContent.subtitle}{" "}
              <span className="text-[#1D63D8]">
                {aboutContent.subtitleHighlight}
              </span>
            </h3>

            <div className="space-y-4 text-slate-600 text-base leading-relaxed">
              {aboutContent.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {aboutContent.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl bg-white border border-slate-200/90 px-4 py-3.5 shadow-[0_4px_14px_rgba(15,23,42,0.04)]"
                >
                  <p className="font-heading text-xs font-semibold text-slate-500">
                    {item.label}
                  </p>
                  <p className="font-display text-base text-[#111C33] mt-0.5">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4 Legacy Stats Cards */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} animate={animateStats} />
          ))}
        </div>
      </div>
    </section>
  );
}

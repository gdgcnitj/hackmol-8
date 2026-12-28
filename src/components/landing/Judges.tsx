"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";
import { judgesData, mentorsData } from "@/data/judges";
import { cocAssets } from "@/data/assets";
import type { JudgePlaceholder } from "@/types";
import SectionHeading from "@/components/ui/SectionHeading";

gsap.registerPlugin(ScrollTrigger);

const charMap: Record<JudgePlaceholder["characterKey"], string> = {
  king: cocAssets.barbarianKing,
  queen: cocAssets.archerQueen,
  warden: cocAssets.wizard,
  pekka: cocAssets.pekka,
};

const cardThemes: Record<
  JudgePlaceholder["accent"],
  { header: string; border: string; tag: string }
> = {
  crimson: {
    header: "from-[#C8342A] via-[#9C231D] to-[#681613]",
    border: "border-rose-400/50",
    tag: "bg-rose-950/60 text-rose-100",
  },
  emerald: {
    header: "from-[#1F8A4C] via-[#176C3B] to-[#0E4A28]",
    border: "border-emerald-400/50",
    tag: "bg-emerald-950/60 text-emerald-100",
  },
  elixir: {
    header: "from-[#7E31B8] via-[#5E218C] to-[#3E135E]",
    border: "border-fuchsia-400/50",
    tag: "bg-purple-950/60 text-fuchsia-100",
  },
  cobalt: {
    header: "from-[#1F64D4] via-[#174BA3] to-[#0F3370]",
    border: "border-sky-400/50",
    tag: "bg-blue-950/60 text-sky-100",
  },
};

function ProfileCarouselGrid({
  items,
  label,
}: {
  items: JudgePlaceholder[];
  label: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const gridScopeRef = useRef<HTMLDivElement>(null);
  const startX = useRef(0);
  const startTime = useRef(0);
  const currentX = useRef(0);
  const containerW = useRef(320);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".roster-card-reveal", {
        y: 18,
        opacity: 0,
        duration: 0.5,
        stagger: 0.065,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: gridScopeRef.current,
          start: "top 94%",
          once: true,
        },
      });
    },
    { scope: gridScopeRef }
  );

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const onTouchStart = useCallback((e: React.TouchEvent) => {
    const t = e.touches[0];
    startX.current = t.clientX;
    currentX.current = t.clientX;
    startTime.current = Date.now();
    containerW.current = (e.currentTarget as HTMLElement).offsetWidth || 320;
    setIsDragging(true);
    setDragOffset(0);
  }, []);

  const onTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (!isDragging) return;
      const t = e.touches[0];
      currentX.current = t.clientX;
      let delta = t.clientX - startX.current;
      const atStart = activeIndex === 0 && delta > 0;
      const atEnd = activeIndex === items.length - 1 && delta < 0;
      if (atStart || atEnd) delta *= 0.3;
      setDragOffset(delta);
    },
    [isDragging, activeIndex, items.length]
  );

  const onTouchEnd = useCallback(() => {
    if (!isDragging) return;
    setIsDragging(false);
    const delta = currentX.current - startX.current;
    const elapsed = Math.max(Date.now() - startTime.current, 1);
    const velocity = Math.abs(delta) / elapsed;

    if (
      Math.abs(delta) > containerW.current * 0.24 ||
      (velocity > 0.4 && Math.abs(delta) > 20)
    ) {
      if (delta < 0 && activeIndex < items.length - 1) {
        setActiveIndex((p) => p + 1);
      } else if (delta > 0 && activeIndex > 0) {
        setActiveIndex((p) => p - 1);
      }
    }
    setDragOffset(0);
  }, [isDragging, activeIndex, items.length]);

  const trackStyle: React.CSSProperties = isMobile
    ? {
        transform: `translateX(calc(${-(activeIndex * 100)}% + ${dragOffset}px))`,
        transition: isDragging
          ? "none"
          : "transform 0.42s cubic-bezier(0.32, 0.72, 0, 1)",
      }
    : {};

  return (
    <div ref={gridScopeRef}>
      <div
        className="overflow-hidden lg:overflow-visible"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div className="flex lg:grid lg:grid-cols-4 lg:gap-6" style={trackStyle}>
          {items.map((person) => {
            const theme = cardThemes[person.accent];
            return (
              <div
                key={person.id}
                className="roster-card-reveal w-full shrink-0 px-2 lg:px-0"
              >
                <article
                  className={`group h-full rounded-3xl overflow-hidden bg-[#102559] border-2 ${theme.border} flex flex-col justify-between transition-transform duration-250 hover:-translate-y-1.5 shadow-[0_16px_40px_rgba(6,12,28,0.4)]`}
                >
                  <div
                    className={`bg-gradient-to-b ${theme.header} px-5 pt-5 pb-6 flex flex-col items-center`}
                  >
                    <span
                      className={`font-heading px-3 py-1 rounded-lg text-xs font-bold ${theme.tag} mb-3`}
                    >
                      {person.status}
                    </span>

                    <div className="relative h-44 w-full flex items-center justify-center">
                      {/* Soft radial rim-glow behind the silhouette so it reads cleanly & cheerfully */}
                      <div
                        className="pointer-events-none absolute inset-x-6 inset-y-2 rounded-full opacity-75 group-hover:opacity-100 transition-opacity duration-300"
                        style={{
                          background:
                            "radial-gradient(circle, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.08) 46%, transparent 72%)",
                        }}
                        aria-hidden="true"
                      />
                      <Image
                        src={charMap[person.characterKey]}
                        alt={person.codename}
                        width={220}
                        height={220}
                        className="relative z-10 h-full w-auto object-contain brightness-[0.58] contrast-115 group-hover:brightness-[0.82] transition-all duration-300 drop-shadow-[0_12px_18px_rgba(0,0,0,0.48)]"
                      />
                    </div>
                  </div>

                  <div className="p-5 text-center bg-gradient-to-b from-[#15429E] to-[#0E2C6E]">
                    <h3 className="font-display text-xl text-white coc-stroke-dark">
                      {person.codename}
                    </h3>
                    <p className="font-heading text-xs font-semibold text-[#FFE047] mt-1">
                      {person.domain}
                    </p>
                    <p className="text-xs text-sky-100/80 mt-0.5">
                      {person.role}
                    </p>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile Carousel Controls: Prev/Next tap buttons + Pagination Dots */}
      <div className="flex lg:hidden items-center justify-center gap-3.5 mt-6">
        <button
          type="button"
          onClick={() => setActiveIndex((p) => Math.max(0, p - 1))}
          disabled={activeIndex === 0}
          aria-label={`Previous ${label}`}
          className="w-9 h-9 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center transition-all hover:bg-white/20 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
        >
          <HiChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View ${label} card ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex
                  ? "w-8 bg-[#FFE047]"
                  : "w-2.5 bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setActiveIndex((p) => Math.min(items.length - 1, p + 1))}
          disabled={activeIndex === items.length - 1}
          aria-label={`Next ${label}`}
          className="w-9 h-9 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center transition-all hover:bg-white/20 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
        >
          <HiChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

export default function Judges() {
  return (
    <>
      {/* JUDGES SECTION — 4 Dedicated Cards */}
      <section
        id="judges"
        className="relative py-20 sm:py-24 overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 0%, #382A20 0%, #231C17 48%, #1A1512 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="The Council of Chiefs"
            title="Meet Our"
            highlight="Judges"
            description="Industry leaders, founders, and senior engineers evaluating HackMol 8.0 builds. Lineup revealing soon."
            theme="dark"
          />

          <ProfileCarouselGrid items={judgesData} label="judge" />
        </div>
      </section>

      {/* MENTORS SECTION: 4 Dedicated Cards */}
      <section
        id="mentors"
        className="relative py-20 sm:py-24 border-t border-sky-200/15 overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 0%, #1F3B75 0%, #162B57 48%, #101F40 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Builders' Guides"
            title="Meet Our"
            highlight="Mentors"
            description="Hands-on engineers, designers, and past winners guiding your clan throughout the 30-hour build sprint."
            theme="dark"
          />

          <ProfileCarouselGrid items={mentorsData} label="mentor" />
        </div>
      </section>
    </>
  );
}

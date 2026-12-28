"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { timelineEvents } from "@/data/timeline";
import { cocAssets } from "@/data/assets";
import SectionHeading from "@/components/ui/SectionHeading";

gsap.registerPlugin(ScrollTrigger);

export default function Timeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);
  const wardenBarRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [railBounds, setRailBounds] = useState({ top: 42, height: 0 });

  // Compute exact pixel-perfect start/stop of the continuous rail from badge 01 center to badge 06 center
  useEffect(() => {
    const listEl = listRef.current;
    if (!listEl) return;

    const updateBounds = () => {
      const badges = listEl.querySelectorAll<HTMLElement>(".timeline-node-badge");
      if (badges.length < 2) return;
      const first = badges[0];
      const last = badges[badges.length - 1];
      const listRect = listEl.getBoundingClientRect();
      const firstRect = first.getBoundingClientRect();
      const lastRect = last.getBoundingClientRect();

      const top = firstRect.top - listRect.top + firstRect.height / 2;
      const bottom = lastRect.top - listRect.top + lastRect.height / 2;
      setRailBounds({ top, height: Math.max(0, bottom - top) });
    };

    updateBounds();
    const ro = new ResizeObserver(updateBounds);
    ro.observe(listEl);
    return () => ro.disconnect();
  }, []);

  // Subtle once-only entrance + continuous scrubbed progress rail (zero jumping!)
  useGSAP(
    () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (!reduced) {
        const rows = gsap.utils.toArray<HTMLElement>(".timeline-step-row");
        rows.forEach((row) => {
          gsap.from(row, {
            y: 16,
            opacity: 0,
            duration: 0.48,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: row,
              start: "top 92%",
              once: true,
            },
          });
        });
      }

      if (!listRef.current) return;

      const total = timelineEvents.length;

      ScrollTrigger.create({
        trigger: listRef.current,
        start: "top 60%",
        end: "bottom 56%",
        scrub: reduced ? false : 0.35,
        onUpdate: (self) => {
          const p = self.progress;

          // Continuously grow the vertical rail along the exact center axis
          if (railFillRef.current) {
            gsap.set(railFillRef.current, { scaleY: p });
          }

          // Continuously glide the Grand Warden progress bar (no 16% jumps)
          if (wardenBarRef.current) {
            const minFill = 1 / total;
            gsap.set(wardenBarRef.current, {
              scaleX: minFill + p * (1 - minFill),
            });
          }

          // Smoothly map continuous progress to the active stage
          const nextIdx = Math.min(
            total - 1,
            Math.max(0, Math.round(p * (total - 1)))
          );
          setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
        },
      });
    },
    { scope: sectionRef }
  );

  const currentStage = timelineEvents[activeIndex] ?? timelineEvents[0];

  return (
    <section
      ref={sectionRef}
      id="timeline"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#E8F3FF] via-[#EFF7FF] to-[#E6F2FF] overflow-x-clip border-t border-sky-200/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Clan War Roadmap"
          title="Hackathon"
          highlight="Timeline"
          description="Follow every milestone from Devfolio registration opening to the 30-hour build marathon at NIT Jalandhar."
          theme="light"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Free-Standing Sticky Grand Warden — holding the Tome & Glowing Staff */}
          <div className="hidden lg:flex lg:col-span-4 sticky top-28 flex-col items-center">
            <div className="relative flex flex-col items-center justify-center">
              {/* Subtle warm lantern aura aligned directly on Grand Warden's golden staff crystal */}
              <div
                className="warden-staff-glow pointer-events-none absolute top-[1%] right-[1%] w-32 h-32 rounded-full z-20"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255, 244, 179, 0.72) 0%, rgba(255, 212, 59, 0.34) 36%, rgba(245, 158, 11, 0.1) 60%, transparent 74%)",
                  mixBlendMode: "screen",
                }}
                aria-hidden="true"
              />
              {/* Soft outer warm halo behind the staff tip */}
              <div
                className="warden-staff-glow pointer-events-none absolute -top-2 -right-2 w-40 h-40 rounded-full z-0"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255, 218, 92, 0.32) 0%, transparent 70%)",
                }}
                aria-hidden="true"
              />
              {/* Soft grounded shadow directly beneath his feet */}
              <div
                className="pointer-events-none absolute bottom-1 w-48 h-7 rounded-[100%] bg-sky-950/15 blur-md"
                aria-hidden="true"
              />
              <Image
                src={cocAssets.grandWarden}
                alt="Grand Warden guiding the HackMol 8.0 Timeline"
                width={420}
                height={520}
                className="relative z-10 w-[290px] xl:w-[325px] h-auto object-contain drop-shadow-[0_22px_28px_rgba(15,35,80,0.2)]"
              />
            </div>

            {/* Minimal clean Stage Progress Bar — continuously scrubbed */}
            <div className="mt-5 w-full max-w-[260px]">
              <div className="flex items-center justify-between text-xs font-heading font-bold mb-1.5">
                <span className="text-[#1D63D8] tabular-nums">
                  Stage {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(timelineEvents.length).padStart(2, "0")}
                </span>
                <span className="text-slate-600 truncate max-w-[165px]">
                  {currentStage.title}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-white/90 border border-sky-200/80 overflow-hidden shadow-inner">
                <div
                  ref={wardenBarRef}
                  className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#2572EC] via-[#3B82F6] to-[#F59E0B] will-change-transform"
                  style={{
                    transform: `scaleX(${1 / timelineEvents.length})`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Right Mathematically Centered Continuous Clash Stepper Rail */}
          <div ref={listRef} className="relative lg:col-span-8 flex flex-col">
            {/* Continuous base & scrubbed fill rail centered at x = 22px (0.0px offset!) */}
            {railBounds.height > 0 && (
              <div
                className="pointer-events-none absolute left-[21px] w-[2px] z-0 rounded-full overflow-hidden bg-sky-200/90"
                style={{
                  top: `${railBounds.top}px`,
                  height: `${railBounds.height}px`,
                }}
                aria-hidden="true"
              >
                <div
                  ref={railFillRef}
                  className="w-full h-full origin-top rounded-full bg-gradient-to-b from-[#1D63D8] via-[#2B7BF5] to-[#F59E0B] will-change-transform"
                  style={{ transform: "scaleY(0)" }}
                />
              </div>
            )}

            {timelineEvents.map((event, idx) => {
              const isNext = event.status === "next";
              const isEvent = event.status === "event";
              const isCurrent = idx === activeIndex;
              const isFilled = idx <= activeIndex;
              const isLast = idx === timelineEvents.length - 1;
              const stepNum = String(idx + 1).padStart(2, "0");

              return (
                <div
                  key={event.phase}
                  data-stage-index={idx}
                  className="timeline-step-row grid grid-cols-[44px_1fr] gap-4 sm:gap-5 items-start"
                >
                  {/* Column 1: Centered Node with Layered Smooth Cross-Fade (zero scale jump!) */}
                  <div className="flex flex-col items-center pt-5">
                    <div className="timeline-node-badge relative z-10 w-11 h-11 rounded-2xl shrink-0">
                      {/* Soft outer golden glow ring — fades smoothly on active stage */}
                      <span
                        className={`pointer-events-none absolute -inset-[3px] rounded-[18px] border-2 border-[#FFD428] shadow-[0_0_16px_rgba(255,212,40,0.42)] transition-opacity duration-500 ease-out ${
                          isCurrent ? "opacity-100" : "opacity-0"
                        }`}
                        aria-hidden="true"
                      />

                      {/* Base unreached crest */}
                      <span className="absolute inset-0 rounded-2xl bg-white border-2 border-sky-200 text-slate-500 shadow-sm flex items-center justify-center font-display text-sm tracking-wide">
                        {stepNum}
                      </span>

                      {/* Smoothly cross-faded active / reached royal Clash crest */}
                      <span
                        className={`absolute inset-0 rounded-2xl bg-gradient-to-b from-[#2A78F4] to-[#1751BA] border-2 text-white flex items-center justify-center font-display text-sm tracking-wide transition-all duration-500 ease-out ${
                          isCurrent
                            ? "opacity-100 border-[#FFE066] shadow-[0_6px_16px_rgba(29,99,216,0.28)]"
                            : isFilled
                              ? "opacity-100 border-white shadow-[0_4px_12px_rgba(29,99,216,0.18)]"
                              : "opacity-0 border-transparent"
                        }`}
                      >
                        {stepNum}
                      </span>
                    </div>
                  </div>

                  {/* Column 2: Clean, Calm Elevated Milestone Card */}
                  <div className={isLast ? "pb-0" : "pb-5"}>
                    <article
                      className={`rounded-2xl p-5 sm:p-6 bg-white border transition-[border-color,box-shadow] duration-500 ease-out ${
                        isCurrent
                          ? "border-[#1D63D8]/45 shadow-[0_14px_34px_rgba(29,99,216,0.12)]"
                          : "border-sky-200/80 shadow-[0_6px_20px_rgba(15,23,42,0.04)] hover:border-sky-300 hover:shadow-[0_10px_26px_rgba(29,99,216,0.08)]"
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1.5">
                        <h3 className="font-display text-xl sm:text-[22px] text-[#111C33]">
                          {event.title}
                        </h3>
                        <span
                          className={`font-heading self-start sm:self-auto px-3 py-1 rounded-lg text-xs font-bold shrink-0 ${
                            isNext
                              ? "bg-emerald-100 text-emerald-800"
                              : isEvent
                                ? "bg-amber-100 text-amber-900"
                                : "bg-sky-100 text-sky-900"
                          }`}
                        >
                          {event.date}
                        </span>
                      </div>

                      <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                        {event.description}
                      </p>
                    </article>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

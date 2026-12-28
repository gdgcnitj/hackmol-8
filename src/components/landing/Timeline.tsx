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
  const progressLineRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Desktop: scroll-scrubbed golden-blue progress bar synced with checkpoint index
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const mm = gsap.matchMedia();

      // Subtle card entrance across all viewports (once: true)
      const cards = gsap.utils.toArray<HTMLElement>(".war-milestone-card");
      cards.forEach((card) => {
        gsap.from(card, {
          y: 18,
          opacity: 0,
          duration: 0.5,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: card,
            start: "top 94%",
            once: true,
          },
        });
      });

      mm.add("(min-width: 1024px)", () => {
        if (progressLineRef.current) {
          gsap.fromTo(
            progressLineRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: ".timeline-rail-wrap",
                start: "top 72%",
                end: "bottom 65%",
                scrub: 0.35,
                onUpdate: (self) => {
                  const idx = Math.min(
                    timelineEvents.length - 1,
                    Math.floor(self.progress * timelineEvents.length)
                  );
                  setActiveIndex((prev) => (prev === idx ? prev : idx));
                },
              },
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  // Mobile: lightweight IntersectionObserver activates each checkpoint cleanly
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    if (!mq.matches) return;

    const cards = sectionRef.current?.querySelectorAll(".war-milestone-card");
    if (!cards || cards.length === 0) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(
              (entry.target as HTMLElement).dataset.stageIndex ?? 0
            );
            setActiveIndex(idx);
          }
        });
      },
      { rootMargin: "-35% 0px -35% 0px", threshold: 0.1 }
    );

    cards.forEach((c) => obs.observe(c));
    return () => obs.disconnect();
  }, []);

  const currentStage = timelineEvents[activeIndex] ?? timelineEvents[0];
  const progressPct = Math.round(((activeIndex + 1) / timelineEvents.length) * 100);

  return (
    <section
      ref={sectionRef}
      id="timeline"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#E8F3FF] via-[#EFF7FF] to-[#E6F2FF] overflow-hidden border-t border-sky-200/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Clan War Roadmap"
          title="Hackathon"
          highlight="Timeline"
          description="Follow every milestone from Devfolio registration opening to the 30-hour build marathon at NIT Jalandhar."
          theme="light"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Sticky Barbarian Visual Card with Live Scroll-Synced Stage Indicator */}
          <div className="hidden lg:flex lg:col-span-4 sticky top-24 flex-col">
            <div className="rounded-3xl p-7 text-center bg-white border border-sky-200/90 shadow-[0_18px_44px_rgba(29,99,216,0.1)]">
              <div className="flex justify-center py-2">
                <Image
                  src={cocAssets.barbarian}
                  alt="Clash Barbarian"
                  width={260}
                  height={260}
                  className="w-52 h-auto object-contain drop-shadow-[0_16px_24px_rgba(15,23,42,0.22)]"
                />
              </div>

              <h3 className="font-display text-2xl text-[#111C33] mt-3">
                Rally Your Clan
              </h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Exact March 2027 dates are finalizing. Gather your 2–4 member clan
                so you&apos;re ready the moment Devfolio opens.
              </p>

              {/* Scroll-Synced War Map Progress Meter */}
              <div className="mt-5 pt-4 border-t border-slate-100 text-left">
                <div className="flex items-center justify-between text-xs font-heading font-bold mb-1.5">
                  <span className="text-[#1D63D8]">
                    Stage {activeIndex + 1} / {timelineEvents.length}
                  </span>
                  <span className="text-slate-500 truncate max-w-[165px]">
                    {currentStage.title}
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-sky-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#1F9D55] via-[#F59E0B] to-[#1D63D8] transition-all duration-300 ease-out"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Vertical Roadmap Rail */}
          <div className="lg:col-span-8 relative timeline-rail-wrap pl-8 sm:pl-12">
            <div
              className="absolute left-3 sm:left-5 top-2 bottom-2 w-[3px] rounded-full bg-sky-200/90"
              aria-hidden="true"
            />
            <div
              ref={progressLineRef}
              className="hidden lg:block absolute left-3 sm:left-5 top-2 bottom-2 w-[3px] rounded-full bg-gradient-to-b from-[#1F9D55] via-[#F59E0B] to-[#1D63D8] origin-top will-change-transform"
              aria-hidden="true"
            />

            <div className="space-y-4">
              {timelineEvents.map((event, idx) => {
                const isNext = event.status === "next";
                const isEvent = event.status === "event";
                const isReached = idx <= activeIndex;
                const isCurrent = idx === activeIndex;

                return (
                  <article
                    key={event.phase}
                    data-stage-index={idx}
                    className={`war-milestone-card relative rounded-2xl p-5 sm:p-6 bg-white border border-l-4 transition-all duration-300 ${
                      isNext
                        ? "border-l-[#1F9D55]"
                        : isEvent
                          ? "border-l-[#F59E0B]"
                          : "border-l-[#1D63D8]"
                    } ${
                      isCurrent
                        ? "border-amber-300 shadow-[0_14px_34px_rgba(29,99,216,0.14)] translate-x-1"
                        : "border-sky-200/80 shadow-[0_8px_24px_rgba(29,99,216,0.06)] hover:-translate-y-0.5"
                    }`}
                  >
                    {/* Illuminated Checkpoint Diamond */}
                    <div
                      className={`absolute -left-[29px] sm:-left-[37px] top-6 w-5 h-5 rounded-md rotate-45 border-2 transition-all duration-300 ${
                        isCurrent
                          ? "bg-[#FFD428] border-white scale-125 shadow-[0_0_0_5px_rgba(255,212,40,0.35)]"
                          : isReached
                            ? isNext
                              ? "bg-[#1F9D55] border-white shadow-[0_0_0_3px_rgba(31,157,85,0.22)]"
                              : isEvent
                                ? "bg-[#F59E0B] border-white shadow-[0_0_0_3px_rgba(245,158,11,0.22)]"
                                : "bg-[#1D63D8] border-white shadow-[0_0_0_3px_rgba(29,99,216,0.22)]"
                            : "bg-sky-200 border-white"
                      }`}
                      aria-hidden="true"
                    />

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1.5">
                      <span
                        className={`font-heading text-xs font-bold uppercase tracking-wider transition-colors ${
                          isCurrent ? "text-[#D97706]" : "text-slate-500"
                        }`}
                      >
                        {event.phase}
                      </span>
                      <span
                        className={`font-heading self-start sm:self-auto px-3 py-0.5 rounded-lg text-xs font-bold ${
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

                    <h3 className="font-display text-xl sm:text-2xl text-[#111C33]">
                      {event.title}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                      {event.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

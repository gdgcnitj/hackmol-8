"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { HiChevronDown } from "react-icons/hi2";
import { faqData } from "@/data/faq";
import { cocAssets } from "@/data/assets";
import type { FAQCategoryKey, FAQItem } from "@/types";
import SectionHeading from "@/components/ui/SectionHeading";

gsap.registerPlugin(useGSAP);

const tabs = Object.keys(faqData) as FAQCategoryKey[];

/* Archer that pops up from a card's bottom edge, fires upward, and sinks back. */
const ARCHER_HIDDEN = { y: "100%", rotation: 0, autoAlpha: 0 };

interface FAQAccordionItemProps {
  item: FAQItem;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}

function FAQAccordionItem({
  item,
  index,
  isOpen,
  onToggle,
}: FAQAccordionItemProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const archerRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);
  const chevronRef = useRef<HTMLSpanElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const prevOpenRef = useRef<boolean | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Starts closed even for the default-open item: the archer's hit opens it.
  const [revealed, setRevealed] = useState(false);
  const answerOpen = isOpen && revealed;

  useGSAP(
    (_context, contextSafe) => {
      const card = cardRef.current;
      const archer = archerRef.current;
      const arrow = arrowRef.current;
      const chevron = chevronRef.current;
      if (!card || !archer || !arrow || !chevron || !contextSafe) return;

      const changed =
        prevOpenRef.current !== null && prevOpenRef.current !== isOpen;
      prevOpenRef.current = isOpen;

      observerRef.current?.disconnect();
      observerRef.current = null;
      timelineRef.current?.kill();

      gsap.set(archer, { ...ARCHER_HIDDEN, transformOrigin: "50% 100%" });
      gsap.set(arrow, { autoAlpha: 0, transformOrigin: "50% 50%" });
      gsap.set(chevron, { x: 0 });

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (!isOpen || reduceMotion) {
        if (changed || isOpen) {
          timelineRef.current = gsap
            .timeline()
            .call(() => setRevealed(isOpen));
        }
        return;
      }

      const playOpen = contextSafe((delay: number) => {
        // Arrow starts at the bow and flies at the chevron, both measured
        // against the closed card (the chevron's offsetParent is the card).
        const archerBox = archer.parentElement as HTMLElement;
        const archerW = archer.offsetWidth;
        const archerH = archer.offsetHeight;
        const arrowW = arrow.offsetWidth;
        const arrowH = arrow.offsetHeight;
        const arrowLeft = archerBox.offsetLeft + archerW * 0.62;
        const arrowTop = card.clientHeight - archerH * 0.78 - arrowH / 2;

        const targetX = chevron.offsetLeft - 2;
        const targetY = chevron.offsetTop + chevron.offsetHeight / 2;
        const dx = targetX - (arrowLeft + arrowW);
        const dy = targetY - (arrowTop + arrowH / 2);
        const angle = (Math.atan2(dy, dx) * 180) / Math.PI;

        timelineRef.current?.kill();
        const tl = gsap.timeline({ delay });
        timelineRef.current = tl;

        tl.call(() => setRevealed(false))
          .set(archer, { ...ARCHER_HIDDEN, autoAlpha: 1 })
          .set(arrow, {
            left: arrowLeft,
            top: arrowTop,
            x: 0,
            y: 0,
            rotation: angle,
            autoAlpha: 0,
          })
          // Pop up from behind the card's bottom edge
          .to(archer, { y: "0%", duration: 0.28, ease: "back.out(1.8)" })
          // Draw the bow
          .to(archer, {
            x: -3,
            rotation: -3,
            duration: 0.14,
            ease: "power2.out",
          })
          .addLabel("release")
          .set(arrow, { autoAlpha: 1 }, "release")
          .to(
            archer,
            { x: 0, rotation: 0, duration: 0.3, ease: "elastic.out(1, 0.5)" },
            "release"
          )
          .to(
            arrow,
            { x: dx, y: dy, duration: 0.4, ease: "power1.in" },
            "release"
          )
          // Hit: knock the chevron, open the answer, archer sinks away
          .addLabel("hit", "release+=0.4")
          .call(() => setRevealed(true), undefined, "hit")
          .fromTo(
            chevron,
            { x: 0 },
            { x: 5, duration: 0.08, yoyo: true, repeat: 1, ease: "power2.out" },
            "hit"
          )
          .to(arrow, { autoAlpha: 0, duration: 0.15 }, "hit")
          .to(
            archer,
            { y: "100%", rotation: 0, duration: 0.32, ease: "power2.in" },
            "hit+=0.08"
          )
          .set(archer, { autoAlpha: 0 });
      });

      if (changed) {
        // User clicked to open
        playOpen(0);
        return;
      }

      // Default-open item (page load / tab switch): shoot once it's in view.
      const observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          observer.disconnect();
          observerRef.current = null;
          playOpen(0.25);
        },
        { threshold: 0.6 }
      );
      observer.observe(card);
      observerRef.current = observer;

      return () => observer.disconnect();
    },
    { dependencies: [isOpen], scope: cardRef }
  );

  return (
    <div
      style={{ animationDelay: `${index * 40}ms` }}
      className="faq-item-enter"
    >
      <div
        ref={cardRef}
        className={`relative rounded-2xl border bg-white transition-[border-color,box-shadow] duration-250 ${
          isOpen
            ? "border-[#1D63D8]/50 shadow-[0_12px_30px_rgba(29,99,216,0.1)]"
            : "border-sky-200/80 hover:border-sky-300"
        }`}
      >
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          className="w-full px-5 sm:px-6 py-5 flex items-center gap-4 text-left cursor-pointer"
        >
          <span
            className={`font-heading text-sm font-bold shrink-0 ${
              isOpen ? "text-[#1D63D8]" : "text-slate-400"
            }`}
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          <span
            className={`font-heading flex-1 font-semibold text-base transition-colors ${
              isOpen ? "text-[#111C33]" : "text-slate-800"
            }`}
          >
            {item.question}
          </span>

          {/* Wrapper is the arrow's target; the icon flips once it's hit */}
          <span ref={chevronRef} className="shrink-0 inline-flex">
            <HiChevronDown
              className={`w-5 h-5 transition-transform duration-300 ${
                answerOpen ? "rotate-180" : ""
              } ${isOpen ? "text-[#1D63D8]" : "text-slate-400"}`}
            />
          </span>
        </button>

        <div
          className="faq-accordion-grid"
          data-open={answerOpen ? "true" : "false"}
        >
          <div className="overflow-hidden rounded-b-2xl">
            <div className="px-5 sm:px-6 pb-5 pt-1 pl-12 sm:pl-14 text-[15px] text-slate-600 leading-relaxed border-t border-slate-200/70">
              {item.answer}
            </div>
          </div>
        </div>

        {/* Archer clipped at the card's bottom edge so she rises and sinks through it */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-2 bottom-0 z-10 [clip-path:inset(-200px_-200px_0_-200px)]"
        >
          <div ref={archerRef} className="invisible will-change-transform">
            <Image
              src={cocAssets.archerFaq}
              alt=""
              width={150}
              height={187}
              className="block h-14 sm:h-16 w-auto max-w-none select-none"
              draggable={false}
            />
          </div>
        </div>

        <div
          ref={arrowRef}
          aria-hidden="true"
          className="invisible pointer-events-none absolute left-0 top-0 z-20 will-change-transform"
        >
          <svg viewBox="0 0 30 8" className="block w-[30px] h-2" fill="none">
            <path
              d="M4 4H25"
              stroke="#8B5A2B"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M24 1.4 30 4 24 6.6Z"
              fill="#CBD5E1"
              stroke="#475569"
              strokeWidth="0.6"
              strokeLinejoin="round"
            />
            <path d="M0 1.2 6 4 0 6.8 2.4 4Z" fill="#E11D48" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [activeTab, setActiveTab] = useState<FAQCategoryKey>("ABOUT");
  const [openIndex, setOpenIndex] = useState<number>(0);

  const tablistRef = useRef<HTMLDivElement>(null);
  const tabButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pillStyle, setPillStyle] = useState<{
    left: number;
    width: number;
    ready: boolean;
  }>({ left: 0, width: 0, ready: false });

  const updatePillPosition = useCallback(() => {
    const activeBtn = tabButtonRefs.current[activeTab];
    if (!activeBtn) return;

    setPillStyle({
      left: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth,
      ready: true,
    });
  }, [activeTab]);

  useEffect(() => {
    const rafId = requestAnimationFrame(updatePillPosition);
    window.addEventListener("resize", updatePillPosition);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updatePillPosition);
    };
  }, [updatePillPosition]);

  const handleTabChange = (tab: FAQCategoryKey) => {
    setActiveTab(tab);
    setOpenIndex(0);
  };

  return (
    <section
      id="faq"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#E9F3FF] via-[#F2F8FF] to-[#ECF5FF] border-t border-sky-200/70 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Clan Codex"
          title="Got"
          highlight="Questions?"
          description="Everything your squad needs to know before entering the HackMol 8.0 arena."
          theme="light"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Free-Standing Wizard Guide (Desktop) */}
          <div className="hidden lg:flex lg:col-span-4 sticky top-28 flex-col items-center text-center pt-4">
            <div className="relative flex flex-col items-center justify-center">
              {/* Soft arcane blue-gold halo behind Wizard */}
              <div
                className="pointer-events-none absolute inset-4 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(96, 165, 250, 0.28) 0%, rgba(255, 212, 59, 0.14) 48%, transparent 74%)",
                }}
                aria-hidden="true"
              />
              {/* Soft grounded shadow beneath Wizard's boots */}
              <div
                className="pointer-events-none absolute bottom-1 w-44 h-6 rounded-[100%] bg-sky-950/15 blur-md"
                aria-hidden="true"
              />
              <Image
                src={cocAssets.wizard}
                alt="Clash Wizard guiding the HackMol 8.0 FAQ"
                width={320}
                height={340}
                className="relative z-10 w-[255px] xl:w-[275px] h-auto object-contain drop-shadow-[0_20px_26px_rgba(15,35,80,0.2)]"
              />
            </div>

            <p className="mt-4 font-display text-lg text-[#111C33]">
              The Wizard&apos;s Codex
            </p>
            <p className="mt-1 font-heading text-xs font-semibold text-slate-600 max-w-[230px]">
              Switch categories to find quick answers for your clan.
            </p>
          </div>

          {/* Right FAQ Tabs & Accordion */}
          <div className="lg:col-span-8">
            {/* Tactile Gliding Blue Clash Pill Tab Switcher */}
            <div className="flex justify-center lg:justify-start mb-8">
              <div
                ref={tablistRef}
                role="tablist"
                aria-label="FAQ Categories"
                className="relative inline-flex items-center p-1.5 rounded-2xl bg-white border border-sky-200/90 shadow-[0_8px_24px_rgba(29,99,216,0.08)]"
              >
                {/* Sliding active Clash blue pill */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-1.5 bottom-1.5 rounded-xl bg-gradient-to-b from-[#2974F0] to-[#1956C2] border border-[#12429A] shadow-[0_3px_0_#0E347A,0_6px_16px_rgba(29,99,216,0.28)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                  style={{
                    transform: `translate3d(${pillStyle.left}px, 0, 0)`,
                    width: `${pillStyle.width}px`,
                    opacity: pillStyle.ready ? 1 : 0,
                  }}
                />

                {tabs.map((tab) => {
                  const active = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      ref={(el) => {
                        tabButtonRefs.current[tab] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleTabChange(tab)}
                      className={`relative z-10 font-heading px-5 sm:px-7 py-2.5 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-colors duration-200 cursor-pointer ${
                        active
                          ? "text-white"
                          : "text-slate-600 hover:text-[#111C33]"
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Smooth CSS Grid-Row Accordion with 12px upward staggered tab-switch entrance */}
            <div key={activeTab} role="tabpanel" className="space-y-4">
              {faqData[activeTab].map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <FAQAccordionItem
                    key={`${activeTab}-${idx}`}
                    item={item}
                    index={idx}
                    isOpen={isOpen}
                    onToggle={() => setOpenIndex(isOpen ? -1 : idx)}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

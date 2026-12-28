"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { HiChevronDown } from "react-icons/hi2";
import { faqData } from "@/data/faq";
import type { FAQCategoryKey } from "@/types";
import SectionHeading from "@/components/ui/SectionHeading";

const tabs = Object.keys(faqData) as FAQCategoryKey[];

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
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#E9F3FF] via-[#F2F8FF] to-[#ECF5FF] border-t border-sky-200/70 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <SectionHeading
          kicker="Clan Codex"
          title="Got"
          highlight="Questions?"
          description="Everything your squad needs to know before entering the HackMol 8.0 arena."
          theme="light"
        />

        {/* Tactile Gliding Blue Clash Pill Tab Switcher */}
        <div className="flex justify-center mb-10">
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
        <div key={activeTab} role="tabpanel" className="space-y-3">
          {faqData[activeTab].map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={`${activeTab}-${idx}`}
                style={{ animationDelay: `${idx * 40}ms` }}
                className={`faq-item-enter rounded-2xl border transition-all duration-250 overflow-hidden bg-white ${
                  isOpen
                    ? "border-[#1D63D8]/50 shadow-[0_12px_30px_rgba(29,99,216,0.1)]"
                    : "border-sky-200/80 hover:border-sky-300"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-5 flex items-center gap-4 text-left cursor-pointer"
                >
                  <span
                    className={`font-heading text-sm font-bold shrink-0 ${
                      isOpen ? "text-[#1D63D8]" : "text-slate-400"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>

                  <span
                    className={`font-heading flex-1 font-semibold text-base transition-colors ${
                      isOpen ? "text-[#111C33]" : "text-slate-800"
                    }`}
                  >
                    {item.question}
                  </span>

                  <HiChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-[#1D63D8]" : "text-slate-400"
                    }`}
                  />
                </button>

                <div
                  className="faq-accordion-grid"
                  data-open={isOpen ? "true" : "false"}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 sm:px-6 pb-5 pt-1 pl-12 sm:pl-14 text-[15px] text-slate-600 leading-relaxed border-t border-slate-200/70">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

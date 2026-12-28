"use client";

import { useState } from "react";
import { HiChevronDown } from "react-icons/hi2";
import { faqData } from "@/data/faq";
import type { FAQCategoryKey } from "@/types";
import SectionHeading from "@/components/ui/SectionHeading";

const tabs = Object.keys(faqData) as FAQCategoryKey[];

export default function FAQ() {
  const [activeTab, setActiveTab] = useState<FAQCategoryKey>("ABOUT");
  const [openIndex, setOpenIndex] = useState<number>(0);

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

        {/* Crisp Tab Selector */}
        <div
          role="tablist"
          aria-label="FAQ Categories"
          className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleTabChange(tab)}
                className={`font-heading px-6 py-2.5 rounded-xl text-sm font-bold tracking-wide transition-all duration-200 cursor-pointer border-2 ${
                  active
                    ? "bg-[#1D63D8] text-white border-[#1447A0] shadow-[0_4px_0_#10377C]"
                    : "bg-[#F4F8FF] text-slate-700 border-slate-200 hover:border-sky-300 hover:text-[#111C33]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Smooth CSS Grid-Row Accordion */}
        <div role="tabpanel" className="space-y-3">
          {faqData[activeTab].map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={`${activeTab}-${idx}`}
                className={`rounded-2xl border transition-all duration-250 overflow-hidden bg-white ${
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

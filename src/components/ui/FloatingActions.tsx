"use client";

import { useEffect, useState } from "react";
import { HiArrowUp } from "react-icons/hi2";
import { useSmoothScroll } from "@/components/SmoothScroll";
import { siteConfig } from "@/data/site";
import RegistrationModal from "./RegistrationModal";

export default function FloatingActions() {
  const [showBackTop, setShowBackTop] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [footerInView, setFooterInView] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => {
      setShowBackTop(window.scrollY > 560);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const heroEl = document.getElementById("hero");
    const footerEl = document.querySelector("footer");

    let heroObs: IntersectionObserver | null = null;
    if (heroEl) {
      heroObs = new IntersectionObserver(
        ([entry]) => {
          setPastHero(!entry.isIntersecting);
        },
        { threshold: 0.08 }
      );
      heroObs.observe(heroEl);
    }

    let footerObs: IntersectionObserver | null = null;
    if (footerEl) {
      footerObs = new IntersectionObserver(
        ([entry]) => {
          setFooterInView(entry.isIntersecting);
        },
        { threshold: 0.04 }
      );
      footerObs.observe(footerEl);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      heroObs?.disconnect();
      footerObs?.disconnect();
    };
  }, []);

  const showMobileCta = pastHero && !footerInView;

  const handleRegister = () => {
    if (siteConfig.registrationOpen && siteConfig.devfolioUrl) {
      window.open(siteConfig.devfolioUrl, "_blank", "noopener,noreferrer");
    } else {
      setModalOpen(true);
    }
  };

  return (
    <>
      {/* Desktop Back to Top */}
      <button
        onClick={() => scrollTo(0, 0)}
        aria-label="Back to top"
        className={`hidden md:flex fixed bottom-6 right-6 z-50 w-11 h-11 rounded-xl items-center justify-center border-2 border-[#592b00] bg-gradient-to-b from-[#ffd84a] via-[#f59e0b] to-[#d97706] text-white shadow-[0_4px_0_#7a3b00,0_10px_24px_rgba(15,23,42,0.28)] transition-all duration-300 cursor-pointer hover:brightness-105 active:translate-y-0.5 ${
          showBackTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <HiArrowUp className="w-5 h-5 stroke-[2.6]" />
      </button>

      {/* Mobile Floating Register CTA — appears only after Hero, hides cleanly at Footer */}
      <div
        className={`md:hidden fixed bottom-4 inset-x-4 z-50 flex justify-center transition-all duration-300 ease-out ${
          showMobileCta
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-6 pointer-events-none"
        }`}
      >
        <button
          onClick={handleRegister}
          className="coc-btn coc-btn-gold w-full max-w-xs py-3 px-6 text-sm"
        >
          <span className="coc-btn-sheen" aria-hidden="true" />
          <span className="relative z-10">
            {siteConfig.registrationOpen
              ? "Register on Devfolio"
              : "Registrations Opening Soon"}
          </span>
        </button>
      </div>

      <RegistrationModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}

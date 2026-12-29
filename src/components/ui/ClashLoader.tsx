"use client";

import { useEffect, useState } from "react";
import { cocAssets } from "@/data/assets";

export default function ClashLoader() {
  const [phase, setPhase] = useState<"drawing" | "exiting" | "done">("drawing");

  useEffect(() => {
    // Respect reduced motion immediately
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const raf = requestAnimationFrame(() => setPhase("done"));
      return () => cancelAnimationFrame(raf);
    }

    let minElapsed = false;
    let imgReady = false;
    let exitTimer: number | null = null;
    let doneTimer: number | null = null;

    const triggerExit = () => {
      if (doneTimer !== null) return;
      setPhase("exiting");
      doneTimer = window.setTimeout(() => {
        setPhase("done");
      }, 820);
    };

    const tryExit = () => {
      if (minElapsed && imgReady) {
        triggerExit();
      }
    };

    // Preload the Hero master painting so the reveal is 100% crisp
    const heroImg = new window.Image();
    heroImg.src = cocAssets.heroBg;
    if (heroImg.complete) {
      imgReady = true;
    } else {
      heroImg.onload = () => {
        imgReady = true;
        tryExit();
      };
      heroImg.onerror = () => {
        imgReady = true;
        tryExit();
      };
    }

    // Crisp 1.05s emblem draw + fill, then smooth zoom-through exit
    exitTimer = window.setTimeout(() => {
      minElapsed = true;
      tryExit();
    }, 1050);

    // Safety cap so slow networks never stall past 1.65s
    const safetyTimer = window.setTimeout(() => {
      triggerExit();
    }, 1650);

    return () => {
      if (exitTimer !== null) clearTimeout(exitTimer);
      if (doneTimer !== null) clearTimeout(doneTimer);
      clearTimeout(safetyTimer);
    };
  }, []);

  if (phase === "done") return null;

  const isExiting = phase === "exiting";

  return (
    <div
      role="progressbar"
      aria-label="Loading HackMol 8.0"
      aria-busy={!isExiting}
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden select-none ${
        isExiting ? "pointer-events-none" : ""
      }`}
      style={{
        background:
          "radial-gradient(ellipse 85% 75% at 50% 48%, #1F59CC 0%, #133688 52%, #0A1D4D 100%)",
        transform: isExiting ? "scale(2.55)" : "scale(1)",
        opacity: isExiting ? 0 : 1,
        transformOrigin: "50% 50%",
        transition: isExiting
          ? "transform 0.78s cubic-bezier(0.7, 0, 0.84, 0), opacity 0.46s cubic-bezier(0.4, 0, 1, 1) 0.28s"
          : "none",
        willChange: "transform, opacity",
      }}
    >
      {/* Soft warm sky glow behind the crest */}
      <div
        className="pointer-events-none absolute w-80 h-80 rounded-full blur-3xl loader-halo"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 224, 71, 0.34) 0%, rgba(96, 165, 250, 0.16) 50%, transparent 74%)",
        }}
        aria-hidden="true"
      />

      {/* Centered Animated HackMol 8.0 Clan Shield Crest */}
      <div className="relative z-10 flex flex-col items-center">
        <svg
          viewBox="0 0 110 124"
          fill="none"
          className="w-28 h-32 sm:w-32 sm:h-36 drop-shadow-[0_18px_36px_rgba(7,16,44,0.5)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="loaderShieldGold"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#FFF08A" />
              <stop offset="48%" stopColor="#FFD428" />
              <stop offset="100%" stopColor="#E68A00" />
            </linearGradient>
            <linearGradient
              id="loaderShieldInner"
              x1="50%"
              y1="0%"
              x2="50%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#1E52BA" />
              <stop offset="100%" stopColor="#0D2154" />
            </linearGradient>
          </defs>

          {/* Shield Fill fades smoothly in as the golden stroke completes */}
          <path
            d="M55 6L101 23V61C101 89 79 109 55 118C31 109 9 89 9 61V23L55 6Z"
            fill="url(#loaderShieldInner)"
            className="loader-shield-fill"
          />

          {/* Outer Golden Shield Border — draws via stroke-dashoffset */}
          <path
            d="M55 6L101 23V61C101 89 79 109 55 118C31 109 9 89 9 61V23L55 6Z"
            stroke="url(#loaderShieldGold)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="loader-shield-stroke"
          />

          {/* Inner Shield Highlight Line */}
          <path
            d="M55 15L92 29V60C92 82 74 99 55 107C36 99 18 82 18 60V29L55 15Z"
            stroke="#FFE97D"
            strokeOpacity="0.45"
            strokeWidth="1.8"
            className="loader-shield-fill"
          />

          {/* Bold Clash "H" Crest */}
          <path
            d="M36 39H48V56H62V39H74V85H62V67H48V85H36V39Z"
            fill="url(#loaderShieldGold)"
            stroke="#592B00"
            strokeWidth="2.5"
            strokeLinejoin="round"
            className="loader-h-emblem"
          />

          {/* Top Crown Gem */}
          <path
            d="M55 18L61 25L55 32L49 25L55 18Z"
            fill="#60D4FF"
            stroke="#0F2859"
            strokeWidth="1.8"
            className="loader-h-emblem"
          />
        </svg>

        <div className="loader-wordmark mt-4 text-center">
          <p className="font-display text-2xl sm:text-3xl tracking-wider text-white coc-stroke-dark">
            HackMol <span className="text-[#FFE047]">8.0</span>
          </p>
          <p className="font-heading mt-1 text-xs font-bold uppercase tracking-[0.26em] text-sky-200/90">
            Build • Raid • Conquer
          </p>
        </div>
      </div>
    </div>
  );
}

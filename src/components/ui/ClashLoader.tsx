"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { cocAssets } from "@/data/assets";

export default function ClashLoader() {
  const [phase, setPhase] = useState<"revealing" | "diving" | "done">(
    "revealing"
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const raf = requestAnimationFrame(() => setPhase("done"));
      return () => cancelAnimationFrame(raf);
    }

    let minElapsed = false;
    let imgReady = false;
    let diveTimer: number | null = null;
    let doneTimer: number | null = null;

    const triggerDive = () => {
      if (doneTimer !== null) return;
      setPhase("diving");
      doneTimer = window.setTimeout(() => {
        setPhase("done");
      }, 860);
    };

    const tryDive = () => {
      if (minElapsed && imgReady) {
        triggerDive();
      }
    };

    // Preload the Hero master Clan Capital sky painting so the dive-through is seamless
    const heroImg = new window.Image();
    heroImg.src = cocAssets.heroBg;
    if (heroImg.complete) {
      imgReady = true;
    } else {
      heroImg.onload = () => {
        imgReady = true;
        tryDive();
      };
      heroImg.onerror = () => {
        imgReady = true;
        tryDive();
      };
    }

    // Crisp 1.15s ceremonial Phoenix wing-bloom, then continuous zoom-dive into Hero
    diveTimer = window.setTimeout(() => {
      minElapsed = true;
      tryDive();
    }, 1150);

    // Safety cap so slow connections never stall
    const safetyTimer = window.setTimeout(() => {
      triggerDive();
    }, 1750);

    return () => {
      if (diveTimer !== null) clearTimeout(diveTimer);
      if (doneTimer !== null) clearTimeout(doneTimer);
      clearTimeout(safetyTimer);
    };
  }, []);

  if (phase === "done") return null;

  const isDiving = phase === "diving";

  return (
    <div
      role="progressbar"
      aria-label="Loading HackMol 8.0"
      aria-busy={!isDiving}
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden select-none ${
        isDiving ? "pointer-events-none" : ""
      }`}
      style={{
        // Matches the exact sunlit azure Clan Capital sky of hero-bg.webp (zero jarring dark flash!)
        background:
          "radial-gradient(ellipse 88% 78% at 50% 48%, #4BA3FA 0%, #2472E0 48%, #113D9B 100%)",
        transform: isDiving ? "scale(2.85)" : "scale(1)",
        opacity: isDiving ? 0 : 1,
        transformOrigin: "50% 50%",
        transition: isDiving
          ? "transform 0.82s cubic-bezier(0.7, 0, 0.84, 0), opacity 0.52s cubic-bezier(0.4, 0, 1, 1) 0.26s"
          : "none",
        willChange: "transform, opacity",
      }}
    >
      {/* Soft warm sunlit portal aura behind the Phoenix wings */}
      <div
        className="pointer-events-none absolute w-[420px] h-[420px] rounded-full blur-3xl loader-halo"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 245, 194, 0.52) 0%, rgba(255, 214, 79, 0.22) 42%, transparent 72%)",
        }}
        aria-hidden="true"
      />

      {/* Center Editorial Emblem Stage */}
      <div className="relative z-10 flex flex-col items-center justify-center">
        <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center">
          {/* Hairline Golden Orbital Ring drawing smoothly around the Phoenix */}
          <svg
            viewBox="0 0 240 240"
            fill="none"
            className="pointer-events-none absolute inset-0 w-full h-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="loaderRingGold"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#FFF7CC" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#FFE047" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <circle
              cx="120"
              cy="120"
              r="108"
              stroke="url(#loaderRingGold)"
              strokeWidth="1.25"
              className="loader-ring-draw"
            />
            <circle
              cx="120"
              cy="120"
              r="98"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="0.75"
              strokeDasharray="3 8"
              className="loader-fade-soft"
            />
          </svg>

          {/* Official Spread-Wings Clash Phoenix — Feathered Radial Light-Bloom Reveal */}
          <div className="loader-phoenix-bloom relative z-10 w-44 h-44 sm:w-48 sm:h-48 flex items-center justify-center">
            <Image
              src={cocAssets.phoenixCrest}
              alt=""
              width={320}
              height={320}
              priority
              className="w-full h-full object-contain drop-shadow-[0_18px_32px_rgba(12,35,92,0.34)]"
            />
          </div>
        </div>

        {/* Whisper-clean ultra-tracked editorial wordmark */}
        <p className="loader-wordmark mt-3 font-heading text-xs sm:text-[13px] font-semibold uppercase tracking-[0.42em] text-white/90 pl-[0.42em] drop-shadow-[0_2px_8px_rgba(10,30,78,0.45)]">
          HackMol 8.0
        </p>
      </div>
    </div>
  );
}

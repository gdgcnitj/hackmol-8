"use client";

import { useEffect, useState } from "react";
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
      }, 780);
    };

    const tryDive = () => {
      if (minElapsed && imgReady) {
        triggerDive();
      }
    };

    // Preload the Hero master sky painting so the continuous dive is seamless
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

    // Crisp 0.95s shield draw & glint, then continuous glide straight into Hero
    diveTimer = window.setTimeout(() => {
      minElapsed = true;
      tryDive();
    }, 950);

    // Safety cap
    const safetyTimer = window.setTimeout(() => {
      triggerDive();
    }, 1550);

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
        // Matches the exact sunlit azure Clan Capital sky of hero-bg.webp
        background:
          "radial-gradient(ellipse 88% 78% at 50% 48%, #4BA3FA 0%, #2472E0 48%, #113D9B 100%)",
        transform: isDiving ? "scale(2.35)" : "scale(1)",
        opacity: isDiving ? 0 : 1,
        transformOrigin: "50% 50%",
        transition: isDiving
          ? "transform 0.74s cubic-bezier(0.65, 0, 0.35, 1), opacity 0.48s cubic-bezier(0.4, 0, 1, 1) 0.22s"
          : "none",
        willChange: "transform, opacity",
      }}
    >
      {/* Soft warm sunlit glow behind the Shield */}
      <div
        className="pointer-events-none absolute w-80 h-80 rounded-full blur-3xl loader-halo"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 244, 186, 0.45) 0%, rgba(255, 212, 59, 0.18) 46%, transparent 74%)",
        }}
        aria-hidden="true"
      />

      {/* Sleek Centered HackMol Shield + HackMol 8.0 Text Only */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative overflow-hidden rounded-2xl p-1">
          <svg
            viewBox="0 0 110 124"
            fill="none"
            className="w-24 h-28 sm:w-28 sm:h-32 drop-shadow-[0_16px_30px_rgba(10,30,80,0.34)]"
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
                <stop offset="0%" stopColor="#FFF4A3" />
                <stop offset="50%" stopColor="#FFD428" />
                <stop offset="100%" stopColor="#E68A00" />
              </linearGradient>
              <linearGradient
                id="loaderShieldInner"
                x1="50%"
                y1="0%"
                x2="50%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#1E58C8" />
                <stop offset="100%" stopColor="#0E255E" />
              </linearGradient>
              <clipPath id="loaderShieldClip">
                <path d="M55 6L101 23V61C101 89 79 109 55 118C31 109 9 89 9 61V23L55 6Z" />
              </clipPath>
            </defs>

            {/* Shield Inner Fill */}
            <path
              d="M55 6L101 23V61C101 89 79 109 55 118C31 109 9 89 9 61V23L55 6Z"
              fill="url(#loaderShieldInner)"
              className="loader-shield-fill"
            />

            {/* Crisp Golden Shield Border drawing smoothly */}
            <path
              d="M55 6L101 23V61C101 89 79 109 55 118C31 109 9 89 9 61V23L55 6Z"
              stroke="url(#loaderShieldGold)"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="loader-shield-stroke"
            />

            {/* Subtle Inner Bevel Line */}
            <path
              d="M55 15L92 29V60C92 82 74 99 55 107C36 99 18 82 18 60V29L55 15Z"
              stroke="#FFF099"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              className="loader-shield-fill"
            />

            {/* Bold Golden "H" Crest */}
            <path
              d="M36 39H48V56H62V39H74V85H62V67H48V85H36V39Z"
              fill="url(#loaderShieldGold)"
              stroke="#592B00"
              strokeWidth="2.2"
              strokeLinejoin="round"
              className="loader-h-emblem"
            />

            {/* Top Sky-Blue Crown Diamond */}
            <path
              d="M55 18L61 25L55 32L49 25L55 18Z"
              fill="#7CE0FF"
              stroke="#0F2859"
              strokeWidth="1.6"
              className="loader-h-emblem"
            />

            {/* Clean Diagonal Sunlight Glint sweeping across the shield */}
            <g clipPath="url(#loaderShieldClip)">
              <rect
                x="-60"
                y="0"
                width="36"
                height="140"
                fill="rgba(255,255,255,0.45)"
                transform="skewX(-22)"
                className="loader-shield-glint"
              />
            </g>
          </svg>
        </div>

        <p className="loader-wordmark mt-3.5 font-display text-3xl sm:text-4xl tracking-wide text-white coc-stroke-hero">
          HackMol <span className="text-[#FFE047]">8.0</span>
        </p>
      </div>
    </div>
  );
}

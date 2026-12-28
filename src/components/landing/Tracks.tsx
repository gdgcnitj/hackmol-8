"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  FaLeaf,
  FaTractor,
  FaHeartbeat,
  FaBrain,
  FaGraduationCap,
  FaShieldAlt,
  FaNetworkWired,
} from "react-icons/fa";
import { SiBlockchaindotcom } from "react-icons/si";
import { HiTrophy, HiUsers, HiSparkles } from "react-icons/hi2";
import { innovationAreas, tracksData } from "@/data/tracks";
import { cocAssets } from "@/data/assets";
import type { TrackData } from "@/types";
import SectionHeading from "@/components/ui/SectionHeading";
import { HexCrest } from "@/components/ui/ClashCrest";
import ScrollRevealGrid from "@/components/ui/ScrollRevealGrid";

gsap.registerPlugin(ScrollTrigger);

const iconMap: Record<string, React.ReactNode> = {
  FaLeaf: <FaLeaf />,
  SiBlockchaindotcom: <SiBlockchaindotcom />,
  FaTractor: <FaTractor />,
  FaHeartbeat: <FaHeartbeat />,
  FaBrain: <FaBrain />,
  FaGraduationCap: <FaGraduationCap />,
  FaShieldAlt: <FaShieldAlt />,
  FaNetworkWired: <FaNetworkWired />,
};

const characterAssetMap: Record<TrackData["characterKey"], string> = {
  builder: cocAssets.builder,
  pekka: cocAssets.pekka,
  queen: cocAssets.archerQueen,
};

const themeStyles: Record<
  TrackData["theme"],
  {
    headerBg: string;
    border: string;
    badgeBg: string;
    crestAccent: "gold" | "emerald" | "elixir";
  }
> = {
  emerald: {
    headerBg: "from-[#1A8A4A] via-[#136B39] to-[#0D4928]",
    border: "border-emerald-400/50",
    badgeBg: "bg-emerald-950/55 text-emerald-100 border-emerald-300/40",
    crestAccent: "emerald",
  },
  gold: {
    headerBg: "from-[#D94336] via-[#B83226] to-[#7D1D17]",
    border: "border-[#FFD43B]/80",
    badgeBg: "bg-amber-950/60 text-[#FFE047] border-amber-300/50",
    crestAccent: "gold",
  },
  elixir: {
    headerBg: "from-[#8F3AC9] via-[#6B21A8] to-[#471472]",
    border: "border-fuchsia-400/50",
    badgeBg: "bg-purple-950/55 text-fuchsia-100 border-fuchsia-300/40",
    crestAccent: "elixir",
  },
};

function TrackCard({ track, index }: { track: TrackData; index: number }) {
  const styles = themeStyles[track.theme];
  const slotClass =
    index === 0
      ? "track-card-left"
      : index === 1
        ? "track-card-center"
        : "track-card-right";

  return (
    <article
      className={`track-card ${slotClass} group relative rounded-3xl overflow-hidden bg-[#16223D] border-2 ${styles.border} flex flex-col justify-between shadow-[0_18px_46px_rgba(6,12,28,0.45)] transition-transform duration-300 ease-out active:scale-[0.98] lg:active:scale-100 lg:hover:-translate-y-2 ${
        track.featured ? "lg:-translate-y-4 z-10" : ""
      }`}
    >
      {/* Desktop one-shot diagonal metallic glint sweep on hover */}
      <div className="hidden lg:block track-card-sheen" aria-hidden="true" />

      {/* Top Vibrant Hero Header Stage */}
      <div
        className={`relative bg-gradient-to-b ${styles.headerBg} px-6 pt-6 pb-8`}
      >
        <div className="flex items-center justify-between gap-3 mb-4">
          <HexCrest accent={styles.crestAccent}>
            {track.featured ? (
              <HiTrophy className="w-5 h-5 text-[#FFE047]" />
            ) : track.theme === "emerald" ? (
              <HiSparkles className="w-5 h-5 text-emerald-300" />
            ) : (
              <HiUsers className="w-5 h-5 text-fuchsia-200" />
            )}
          </HexCrest>

          <span
            className={`font-heading px-3 py-1 rounded-lg text-xs font-bold border ${styles.badgeBg}`}
          >
            {track.categoryLabel}
          </span>
        </div>

        {/* Character Standing on Isometric Grass Pedestal (lifts 8px cleanly on desktop hover) */}
        <div className="relative h-52 sm:h-56 flex items-center justify-center">
          <div
            className="absolute bottom-1 w-48 h-10 rounded-[100%] bg-gradient-to-b from-[#6CC24A] via-[#3F8C28] to-[#265617] border-2 border-[#1A3B0F]/60 shadow-[0_10px_22px_rgba(0,0,0,0.4)] transition-transform duration-300 lg:group-hover:scale-95"
            aria-hidden="true"
          />
          <Image
            src={characterAssetMap[track.characterKey]}
            alt={track.name}
            width={280}
            height={280}
            className="relative z-10 h-full w-auto object-contain drop-shadow-[0_14px_22px_rgba(0,0,0,0.5)] transition-transform duration-300 ease-out lg:group-hover:-translate-y-2 lg:group-hover:scale-[1.04]"
          />
        </div>
      </div>

      {/* Bottom Royal Blue Info Panel */}
      <div className="flex-1 flex flex-col justify-between p-6 bg-gradient-to-b from-[#1545A6] to-[#0E2F76] text-white">
        <div className="text-center">
          <h3 className="font-display text-2xl sm:text-[26px] text-white coc-stroke-dark">
            {track.name}
          </h3>
          <p className="mt-2.5 text-sm text-sky-100/90 leading-relaxed">
            {track.description}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-white/15 grid grid-cols-2 gap-2.5 text-center">
          <div className="rounded-xl bg-[#091D4A]/60 border border-white/15 py-2.5 px-2.5">
            <p className="font-heading text-[11px] font-semibold text-sky-200/80">
              Rewards
            </p>
            <p className="font-display text-base text-[#FFE047] mt-0.5">
              {track.prize}
            </p>
          </div>
          <div className="rounded-xl bg-[#091D4A]/60 border border-white/15 py-2.5 px-2.5">
            <p className="font-heading text-[11px] font-semibold text-sky-200/80">
              Eligibility
            </p>
            <p className="font-display text-base text-white mt-0.5">
              {track.eligibility}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Tracks() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const mm = gsap.matchMedia();

      // DESKTOP: Dribbble Hero Roster Fan-Out (center first, side cards glide outward)
      mm.add("(min-width: 1024px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".tracks-grid-trigger",
            start: "top 82%",
            once: true,
          },
        });

        tl.from(".track-card-center", {
          y: 26,
          scale: 0.96,
          opacity: 0,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "transform,opacity",
        })
          .from(
            ".track-card-left",
            {
              x: 24,
              y: 18,
              opacity: 0,
              duration: 0.55,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            "-=0.35"
          )
          .from(
            ".track-card-right",
            {
              x: -24,
              y: 18,
              opacity: 0,
              duration: 0.55,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            "<"
          );
      });

      // MOBILE: Clean staggered vertical fade-up
      mm.add("(max-width: 1023px)", () => {
        gsap.from(".track-card", {
          y: 18,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".tracks-grid-trigger",
            start: "top 86%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="tracks"
      className="relative py-20 sm:py-28 overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 80% 50% at 50% 0%, #3A2C22 0%, #241D18 45%, #1A1512 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          kicker="Choose Your Battleground"
          title="Hackathon"
          highlight="Tracks"
          description="Three arenas forged for every builder. Pick your track and lead your squad to victory."
          theme="dark"
        />

        {/* 3 Hero Track Cards */}
        <div className="tracks-grid-trigger grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8 items-stretch lg:pt-4">
          {tracksData.map((track, idx) => (
            <TrackCard key={track.id} track={track} index={idx} />
          ))}
        </div>

        {/* 8 Areas of Innovation */}
        <div className="mt-20">
          <div className="text-center mb-8">
            <h3 className="font-display text-2xl sm:text-3xl text-white coc-stroke-dark">
              Areas of <span className="text-[#FFE047]">Innovation</span>
            </h3>
            <p className="text-sm sm:text-base text-slate-300 mt-1.5">
              Build solutions across open-ended themes including (but not limited to):
            </p>
          </div>

          <ScrollRevealGrid
            stagger={0.04}
            yOffset={14}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5"
          >
            {innovationAreas.map((area) => (
              <div
                key={area.name}
                className="group flex items-center gap-3.5 px-4 py-3.5 rounded-2xl bg-white/[0.07] border border-white/15 hover:border-[#FFE047]/60 hover:bg-white/[0.11] transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FFE047]/15 border border-[#FFE047]/35 flex items-center justify-center text-[#FFE047] text-lg shrink-0">
                  {iconMap[area.iconName]}
                </div>
                <span className="font-heading text-sm sm:text-[15px] font-semibold text-white">
                  {area.name}
                </span>
              </div>
            ))}
          </ScrollRevealGrid>
        </div>
      </div>
    </section>
  );
}

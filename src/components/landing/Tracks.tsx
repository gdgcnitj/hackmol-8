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
import { innovationAreas, tracksData } from "@/data/tracks";
import { cocAssets } from "@/data/assets";
import type { TrackData } from "@/types";
import SectionHeading from "@/components/ui/SectionHeading";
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
    hoverShadow: string;
    badge: string;
    accentLine: string;
    aura: string;
    prizeText: string;
  }
> = {
  emerald: {
    headerBg: "from-[#1E8E4E] via-[#156E3B] to-[#0E4A28]",
    border: "border-emerald-400/40 hover:border-emerald-300/85",
    hoverShadow: "hover:shadow-[0_24px_56px_rgba(31,157,85,0.28)]",
    badge: "bg-emerald-950/55 text-emerald-100 border-emerald-300/40",
    accentLine: "from-emerald-400/80 via-emerald-300 to-emerald-400/80",
    aura: "radial-gradient(circle, rgba(110,231,183,0.34) 0%, transparent 68%)",
    prizeText: "text-emerald-300",
  },
  gold: {
    headerBg: "from-[#DA4738] via-[#B83226] to-[#7D1D17]",
    border: "border-[#FFD43B]/65 hover:border-[#FFE566]",
    hoverShadow: "hover:shadow-[0_26px_60px_rgba(255,212,59,0.26)]",
    badge: "bg-amber-950/60 text-[#FFE047] border-amber-300/50",
    accentLine: "from-amber-400/80 via-[#FFE047] to-amber-400/80",
    aura: "radial-gradient(circle, rgba(255,224,71,0.36) 0%, transparent 68%)",
    prizeText: "text-[#FFE047]",
  },
  elixir: {
    headerBg: "from-[#8F3AC9] via-[#6B21A8] to-[#471472]",
    border: "border-fuchsia-400/40 hover:border-fuchsia-300/85",
    hoverShadow: "hover:shadow-[0_24px_56px_rgba(192,38,211,0.28)]",
    badge: "bg-purple-950/55 text-fuchsia-100 border-fuchsia-300/40",
    accentLine: "from-fuchsia-400/80 via-fuchsia-300 to-fuchsia-400/80",
    aura: "radial-gradient(circle, rgba(232,121,249,0.34) 0%, transparent 68%)",
    prizeText: "text-fuchsia-300",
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
      className={`track-card ${slotClass} group relative rounded-3xl overflow-hidden bg-[#141C2F] border-2 ${styles.border} ${styles.hoverShadow} flex flex-col justify-between shadow-[0_18px_46px_rgba(6,12,28,0.45)] transition-all duration-300 ease-out active:scale-[0.98] lg:active:scale-100 lg:hover:-translate-y-2 ${
        track.featured ? "lg:-translate-y-4 z-10" : ""
      }`}
    >
      {/* Top Vibrant Hero Character Stage */}
      <div
        className={`relative bg-gradient-to-b ${styles.headerBg} px-6 pt-5 pb-7 overflow-hidden`}
      >
        {/* Clean centered track tag */}
        <div className="relative z-10 flex justify-center mb-3">
          <span
            className={`font-heading px-3.5 py-1 rounded-full text-xs font-bold tracking-wide border backdrop-blur-xs ${styles.badge}`}
          >
            {track.categoryLabel}
          </span>
        </div>

        {/* Soft themed aura behind the Hero character (brightens smoothly on hover — zero harsh slash!) */}
        <div
          className="pointer-events-none absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full opacity-55 transition-all duration-350 ease-out lg:group-hover:opacity-100 lg:group-hover:scale-110"
          style={{ background: styles.aura }}
          aria-hidden="true"
        />

        {/* Character Standing on Isometric Grass Pedestal */}
        <div className="relative h-52 sm:h-56 flex items-center justify-center">
          <div
            className="absolute bottom-1 w-48 h-10 rounded-[100%] bg-gradient-to-b from-[#6CC24A] via-[#3F8C28] to-[#265617] border-2 border-[#1A3B0F]/60 shadow-[0_10px_22px_rgba(0,0,0,0.42)] transition-transform duration-300 lg:group-hover:scale-95"
            aria-hidden="true"
          />
          <Image
            src={characterAssetMap[track.characterKey]}
            alt={track.name}
            width={280}
            height={280}
            className="relative z-10 h-full w-auto object-contain drop-shadow-[0_14px_22px_rgba(0,0,0,0.48)] transition-transform duration-300 ease-out lg:group-hover:-translate-y-2.5 lg:group-hover:scale-[1.05]"
          />
        </div>
      </div>

      {/* Crisp thin accent separator line */}
      <div
        className={`h-[2px] w-full bg-gradient-to-r ${styles.accentLine} opacity-75`}
        aria-hidden="true"
      />

      {/* Refined Deep Slate Info Panel — cleaner hierarchy & higher readability */}
      <div className="flex-1 flex flex-col justify-between p-6 bg-gradient-to-b from-[#1A243D] to-[#11182A] text-white">
        <div className="text-center">
          <h3 className="font-display text-2xl sm:text-[26px] text-white coc-stroke-dark">
            {track.name}
          </h3>
          <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
            {track.description}
          </p>
        </div>

        {/* Clean 3-Stat Spec Row — single-line aligned across all 3 cards */}
        <div className="mt-6 pt-4 border-t border-white/10 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl bg-white/[0.04] border border-white/8 py-2.5 px-1.5 flex flex-col justify-center">
            <p className="font-heading text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              {track.featured ? "Prize Pool" : "Prize"}
            </p>
            <p className={`font-display text-sm sm:text-[15px] whitespace-nowrap ${styles.prizeText} mt-0.5`}>
              {track.prize}
            </p>
          </div>
          <div className="rounded-xl bg-white/[0.04] border border-white/8 py-2.5 px-1.5 flex flex-col justify-center">
            <p className="font-heading text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Clan Size
            </p>
            <p className="font-display text-sm sm:text-[15px] whitespace-nowrap text-white mt-0.5">
              {track.teamSize}
            </p>
          </div>
          <div className="rounded-xl bg-white/[0.04] border border-white/8 py-2.5 px-1.5 flex flex-col justify-center">
            <p className="font-heading text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Entry
            </p>
            <p className="font-display text-xs sm:text-[13px] whitespace-nowrap text-white mt-0.5">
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

      // DESKTOP: Wider, more expressive Hero Roster Fan-Out from center to outer slots
      mm.add("(min-width: 1024px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".tracks-grid-trigger",
            start: "top 86%",
            once: true,
          },
        });

        tl.from(".track-card-center", {
          y: 28,
          scale: 0.95,
          opacity: 0,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "transform,opacity",
        })
          .from(
            ".track-card-left",
            {
              x: 110,
              y: 18,
              scale: 0.94,
              opacity: 0,
              duration: 0.72,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            "-=0.35"
          )
          .from(
            ".track-card-right",
            {
              x: -110,
              y: 18,
              scale: 0.94,
              opacity: 0,
              duration: 0.72,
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
            start: "top 92%",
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
      className="relative py-20 sm:py-28 overflow-x-clip"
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
            <p className="text-sm sm:text-base text-stone-300 mt-1.5">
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
                className="group flex items-center gap-3.5 px-4 py-3.5 rounded-2xl bg-white/[0.06] border border-white/12 hover:border-[#FFE047]/65 hover:bg-white/[0.11] transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FFE047]/15 border border-[#FFE047]/35 flex items-center justify-center text-[#FFE047] text-lg shrink-0 transition-transform duration-200 group-hover:scale-110">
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

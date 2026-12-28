import React from "react";
import Image from "next/image";
import { cocAssets } from "@/data/assets";

export function HackMolShieldLogo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hmGoldRim" x1="0" y1="0" x2="80" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF099" />
          <stop offset="35%" stopColor="#F5B700" />
          <stop offset="75%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#92400E" />
        </linearGradient>
        <linearGradient id="hmShieldCore" x1="40" y1="10" x2="40" y2="78" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E3A8A" />
          <stop offset="55%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#070B14" />
        </linearGradient>
        <linearGradient id="hmBlade" x1="20" y1="20" x2="60" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE57F" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      {/* Outer metallic shield */}
      <path
        d="M40 3L73 14.5V43.5C73 63.8 58.6 77.5 40 85C21.4 77.5 7 63.8 7 43.5V14.5L40 3Z"
        fill="url(#hmGoldRim)"
        stroke="#271705"
        strokeWidth="3"
      />
      {/* Inner obsidian navy shield */}
      <path
        d="M40 10.5L66 19.6V43C66 59.5 54.4 70.9 40 77.3C25.6 70.9 14 59.5 14 43V19.6L40 10.5Z"
        fill="url(#hmShieldCore)"
        stroke="#FCD34D"
        strokeWidth="1.5"
        strokeOpacity="0.65"
      />
      {/* Top highlight sheen */}
      <path
        d="M40 12L64 20.5V34C54 29 46 27 40 27C34 27 26 29 16 34V20.5L40 12Z"
        fill="white"
        fillOpacity="0.09"
      />
      {/* Stylized H8 / Crossed Swords Emblem */}
      <path
        d="M27 27V56M53 27V56M27 41.5H53"
        stroke="url(#hmBlade)"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Crown gem at top */}
      <polygon
        points="40,16 46,23 40,30 34,23"
        fill="#38BDF8"
        stroke="#E0F2FE"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export function ResourceIcon({
  type,
  className = "w-5 h-5",
}: {
  type: "gold" | "elixir" | "gem" | "sky" | "trophy";
  className?: string;
}) {
  const imageMap: Partial<Record<typeof type, { src: string; alt: string }>> = {
    gold: { src: cocAssets.goldCoin, alt: "Gold" },
    elixir: { src: cocAssets.elixir, alt: "Elixir" },
    gem: { src: cocAssets.gem, alt: "Gem" },
    trophy: { src: cocAssets.trophy, alt: "Trophy" },
  };

  const asset = imageMap[type];
  if (asset) {
    return (
      <Image
        src={asset.src}
        alt={asset.alt}
        width={48}
        height={48}
        className={`${className} object-contain drop-shadow-[0_3px_8px_rgba(0,0,0,0.5)]`}
      />
    );
  }

  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
      <polygon
        points="16,3 20,11 29,12.2 22.4,18.4 24,27.5 16,23.2 8,27.5 9.6,18.4 3,12.2 12,11"
        fill="#38BDF8"
        stroke="#0C4A6E"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HexCrest({
  accent = "gold",
  children,
}: {
  accent?: "gold" | "emerald" | "elixir" | "crimson" | "cobalt";
  children: React.ReactNode;
}) {
  const palette = {
    gold: "from-amber-300 via-amber-500 to-amber-700 shadow-amber-500/35",
    emerald: "from-emerald-300 via-emerald-500 to-emerald-700 shadow-emerald-500/35",
    elixir: "from-fuchsia-300 via-fuchsia-500 to-purple-800 shadow-fuchsia-500/35",
    crimson: "from-rose-400 via-red-600 to-red-900 shadow-red-500/35",
    cobalt: "from-sky-300 via-blue-500 to-indigo-800 shadow-blue-500/35",
  }[accent];

  return (
    <div
      className={`relative inline-flex items-center justify-center w-12 h-12 rounded-xl rotate-45 bg-gradient-to-br ${palette} p-[2px] shadow-lg`}
    >
      <div className="w-full h-full rounded-[10px] bg-[#0B0F19]/90 flex items-center justify-center">
        <div className="-rotate-45 flex items-center justify-center text-white">
          {children}
        </div>
      </div>
    </div>
  );
}

"use client";

import { siteConfig } from "@/data/site";
import { FiArrowUpRight, FiMapPin } from "react-icons/fi";

export default function FooterMap() {
  return (
    <a
      href={siteConfig.venue.mapUrl}
      target="_blank"
      rel="noopener noreferrer"
      title="Open NIT Jalandhar in Google Maps"
      className="group relative block w-full h-40 rounded-2xl overflow-hidden border border-white/15 bg-gradient-to-br from-[#142342] via-[#101C36] to-[#0B1326] shadow-lg transition-all duration-250 hover:border-[#FFE047]/60"
    >
      {/* Crisp stylized campus map grid & roads (zero cross-origin iframe lag/artifacts) */}
      <svg
        viewBox="0 0 420 170"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full opacity-45 group-hover:opacity-60 transition-opacity"
        aria-hidden="true"
      >
        <path
          d="M0 42H420M0 95H420M0 142H420M75 0V170M165 0V170M265 0V170M355 0V170"
          stroke="#60A5FA"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <path
          d="M-10 135 C 90 112, 165 78, 255 68 S 360 40, 430 22"
          stroke="#38BDF8"
          strokeOpacity="0.55"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M95 -10 C 125 45, 165 92, 235 175"
          stroke="#FACC15"
          strokeOpacity="0.35"
          strokeWidth="2.5"
          strokeDasharray="6 6"
        />
        <circle cx="212" cy="74" r="34" fill="#38BDF8" fillOpacity="0.14" />
        <circle cx="212" cy="74" r="18" fill="#FACC15" fillOpacity="0.22" />
      </svg>

      {/* Center Location Pin & Venue Details */}
      <div className="relative z-10 h-full flex flex-col justify-between p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-black/45 border border-white/10 text-xs font-heading font-semibold text-sky-100">
            <FiMapPin className="w-3.5 h-3.5 text-[#FFE047]" />
            31.3959° N, 75.5333° E
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFE047] text-[#1d1002] text-xs font-heading font-bold shadow-sm group-hover:scale-105 transition-transform">
            Open Maps <FiArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>

        <div>
          <p className="font-heading text-sm font-bold text-white leading-snug">
            Dr. B R Ambedkar NIT Jalandhar
          </p>
          <p className="text-xs text-slate-300 mt-0.5">
            G.T. Road, Byepass • Jalandhar, Punjab 144008
          </p>
        </div>
      </div>
    </a>
  );
}

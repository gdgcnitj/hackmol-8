"use client";

import { useEffect } from "react";
import { HiXMark } from "react-icons/hi2";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { siteConfig } from "@/data/site";
import ClashButton from "./ClashButton";
import { HackMolShieldLogo } from "./ClashCrest";

interface RegistrationModalProps {
  open: boolean;
  onClose: () => void;
}

export default function RegistrationModal({
  open,
  onClose,
}: RegistrationModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-[#081226]/75 backdrop-blur-md animate-[fadeIn_0.2s_ease]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="reg-modal-title"
    >
      <div
        className="relative w-full max-w-md rounded-3xl border-2 border-[#253A63] bg-white p-7 sm:p-8 shadow-[0_24px_70px_rgba(8,18,40,0.45)] text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <HiXMark className="w-5 h-5" />
        </button>

        <div className="flex justify-center mb-4">
          <HackMolShieldLogo className="w-16 h-16 drop-shadow-[0_6px_16px_rgba(245,158,11,0.3)]" />
        </div>

        <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#1D63D8] mb-1.5">
          Devfolio Portal Opening Soon
        </p>

        <h3
          id="reg-modal-title"
          className="font-display text-2xl sm:text-3xl text-[#111C33] mb-2"
        >
          Prepare Your Clan
        </h3>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
          Registrations for <strong className="text-[#111C33]">{siteConfig.name}</strong>{" "}
          (March 2027, NIT Jalandhar) will go live on Devfolio shortly. Assemble your
          squad of <strong className="text-[#111C33]">2–4 builders</strong> and follow
          GDGC NITJ for the launch drop.
        </p>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <a
            href="https://www.instagram.com/gdgcnitj"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-sm font-semibold text-slate-800 transition-colors"
          >
            <FaInstagram className="text-pink-600 w-4 h-4" />
            Instagram
          </a>
          <a
            href="https://www.linkedin.com/company/dscnitj"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-sm font-semibold text-slate-800 transition-colors"
          >
            <FaLinkedinIn className="text-blue-600 w-4 h-4" />
            LinkedIn
          </a>
        </div>

        <ClashButton variant="gold" size="md" onClick={onClose} className="w-full">
          Got It, Chief!
        </ClashButton>
      </div>
    </div>
  );
}

import Link from "next/link";
import Image from "next/image";
import { FaInstagram, FaLinkedinIn, FaGithub, FaGlobe } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import type { IconType } from "react-icons";
import {
  archiveLinks,
  communityLinks,
  resourceLinks,
  socialLinks,
} from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { contacts } from "@/data/contact";
import { cocAssets } from "@/data/assets";
import { HackMolShieldLogo } from "@/components/ui/ClashCrest";
import FooterMap from "./FooterMap";

const iconMap: Record<string, IconType> = {
  FaGithub,
  FaGlobe,
  FaInstagram,
  FaXTwitter,
  FaLinkedinIn,
};

export default function Footer() {
  return (
    <div className="relative bg-[#FAF7F0] pt-14 sm:pt-20">
      {/* Clean Contact Card above the Footer */}
      <section
        id="contact"
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 mb-20 lg:mb-28"
      >
        <div className="relative rounded-3xl p-6 sm:p-8 bg-white border border-slate-200 shadow-[0_14px_38px_rgba(15,23,42,0.07)] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#1D63D8] mb-1">
              Clan Support Desk
            </p>
            <h3 className="font-display text-2xl sm:text-3xl text-[#111C33]">
              Have a Question or Sponsorship Query?
            </h3>
            <p className="text-sm sm:text-base text-slate-600 mt-1">
              Connect with the HackMol 8.0 organising leads directly.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {contacts.map((person) => (
              <a
                key={person.name}
                href={person.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#F4F8FF] hover:bg-blue-50 border border-slate-200 hover:border-[#1D63D8]/50 transition-all duration-200"
              >
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#FFE259] to-[#F59E0B] text-[#451A03] flex items-center justify-center font-display text-sm">
                  {person.initials}
                </div>
                <div className="text-left">
                  <p className="font-heading text-sm font-bold text-[#111C33] group-hover:text-[#1D63D8] transition-colors">
                    {person.name}
                  </p>
                  <p className="text-xs text-slate-600 flex items-center gap-1.5">
                    <FaLinkedinIn className="text-[#1D63D8] w-3 h-3" />
                    {person.role}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Clean, Minimal Warm Charcoal Footer with Barbarian King (Left) & Archer Queen (Right) */}
      <footer className="relative bg-[#171310] text-stone-200 rounded-t-[32px] border-t border-amber-300/20">
        {/* Flanking Clash Royalty perched cleanly on top-left and top-right corners (desktop) */}
        <div
          className="hidden lg:block absolute -top-[116px] left-10 xl:left-16 pointer-events-none select-none z-20"
          aria-hidden="true"
        >
          <Image
            src={cocAssets.barbarianKing}
            alt=""
            width={180}
            height={180}
            className="w-[144px] h-[144px] object-contain object-bottom drop-shadow-[0_14px_22px_rgba(0,0,0,0.34)]"
          />
        </div>

        <div
          className="hidden lg:block absolute -top-[116px] right-10 xl:right-16 pointer-events-none select-none z-20"
          aria-hidden="true"
        >
          <Image
            src={cocAssets.archerQueen}
            alt=""
            width={180}
            height={180}
            className="w-[144px] h-[144px] object-contain object-bottom drop-shadow-[0_14px_22px_rgba(0,0,0,0.34)]"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 md:pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/10">
            {/* Col 1: Brand + Venue Map */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3">
                <HackMolShieldLogo className="w-11 h-12" />
                <div>
                  <p className="font-display text-2xl text-white">
                    HackMol <span className="text-[#FFE047]">8.0</span>
                  </p>
                  <p className="font-heading text-xs font-medium text-stone-400">
                    {siteConfig.tagline} • Organised by{" "}
                    <a
                      href="https://gdgc.hackmol.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-stone-200 hover:text-[#FFE047] underline decoration-amber-300/40 underline-offset-2 transition-colors"
                    >
                      {siteConfig.organiser}
                    </a>
                  </p>
                </div>
              </div>

              <FooterMap />

              <p className="font-heading text-sm text-stone-300">
                <span className="text-[#FFE047] font-semibold">
                  March 2027 (Dates TBD)
                </span>{" "}
                • {siteConfig.venue.shortName}
              </p>
            </div>

            {/* Col 2: Resources & Archives */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-8">
              <div>
                <h4 className="font-heading text-sm font-bold text-[#FFE047] mb-4">
                  Resources
                </h4>
                <ul className="space-y-2.5 text-sm text-stone-300">
                  {resourceLinks.map((link) => {
                    const isInternal = link.href.startsWith("/");
                    return (
                      <li key={link.label}>
                        {isInternal ? (
                          <Link
                            href={link.href}
                            className="hover:text-[#FFE047] transition-colors"
                          >
                            {link.label}
                          </Link>
                        ) : (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#FFE047] transition-colors"
                          >
                            {link.label}
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div>
                <h4 className="font-heading text-sm font-bold text-[#FFE047] mb-4">
                  Archives
                </h4>
                <ul className="space-y-2.5 text-sm text-stone-300">
                  {archiveLinks.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#FFE047] transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Col 3: Community & Socials */}
            <div className="lg:col-span-3 space-y-6">
              <div>
                <h4 className="font-heading text-sm font-bold text-[#FFE047] mb-4">
                  Community
                </h4>
                <ul className="space-y-2.5 text-sm text-stone-300">
                  {communityLinks.map((item) => {
                    const Icon = iconMap[item.icon] ?? FaGlobe;
                    return (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2.5 hover:text-[#FFE047] transition-colors"
                        >
                          <Icon className="w-4 h-4 text-stone-400" />
                          {item.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div>
                <h4 className="font-heading text-sm font-bold text-[#FFE047] mb-3">
                  Follow Us
                </h4>
                <div className="flex items-center gap-2.5">
                  {socialLinks.map((item) => {
                    const Icon = iconMap[item.icon] ?? FaInstagram;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.label}
                        className="w-10 h-10 rounded-xl bg-white/[0.06] hover:bg-[#FFE047]/20 border border-white/10 hover:border-[#FFE047]/50 flex items-center justify-center text-stone-200 hover:text-[#FFE047] transition-all"
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 text-center sm:text-left text-xs text-stone-400">
            <p>
              © {new Date().getFullYear()}{" "}
              <a
                href="https://gdgc.hackmol.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-300 hover:text-[#FFE047] underline decoration-amber-300/40 underline-offset-2 transition-colors"
              >
                GDG on Campus, NIT Jalandhar
              </a>
              . All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

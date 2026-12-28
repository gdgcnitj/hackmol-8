"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { HiArrowRight, HiChevronDown } from "react-icons/hi2";
import { siteConfig } from "@/data/site";
import { cocAssets } from "@/data/assets";
import { useSmoothScroll } from "@/components/SmoothScroll";
import ClashButton from "@/components/ui/ClashButton";
import { ResourceIcon } from "@/components/ui/ClashCrest";
import RegistrationModal from "@/components/ui/RegistrationModal";

gsap.registerPlugin(ScrollTrigger);

const hudStats = [
  { label: "Prize Vault", value: "₹1,10,000+", icon: "gold" as const },
  { label: "Build Marathon", value: "30 Hours", icon: "elixir" as const },
  { label: "Tracks", value: "3 Arenas", icon: "gem" as const },
  { label: "Clan Size", value: "2 – 4 Devs", icon: "sky" as const },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const mm = gsap.matchMedia();

      // Crisp entrance on initial load
      gsap.from(".hero-enter", {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });

      // DESKTOP: Single-layer optical dolly-zoom centered on the Floating Sky Fortress (50% 56%)!
      // Mathematically ZERO ghosting or double-image artifacts: as you scroll down, the Hot Air Balloon
      // (top-left), Green Baby Dragon (bottom-left), Blue Super Minion (right), and side clouds all
      // glide smoothly outward off-screen while the central Sky Fortress stays locked & draws closer!
      mm.add("(min-width: 1024px)", () => {
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });

        if (bgLayerRef.current) {
          scrollTl.to(
            bgLayerRef.current,
            {
              scale: 1.32,
              yPercent: 9,
              ease: "none",
            },
            0
          );
        }

        if (contentRef.current) {
          scrollTl.to(
            contentRef.current,
            { y: -44, opacity: 0.15, ease: "none" },
            0
          );
        }

        if (hudRef.current) {
          scrollTl.to(
            hudRef.current,
            { y: 20, opacity: 0.2, ease: "none" },
            0
          );
        }
      });

      // MOBILE: Lightweight, silky GPU-only optical dolly-zoom (scale 1 -> 1.18, zero scroll-pinning)
      mm.add("(max-width: 1023px)", () => {
        const mobileTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.4,
          },
        });

        if (bgLayerRef.current) {
          mobileTl.to(
            bgLayerRef.current,
            {
              scale: 1.18,
              yPercent: 6,
              ease: "none",
            },
            0
          );
        }

        if (contentRef.current) {
          mobileTl.to(
            contentRef.current,
            {
              y: -26,
              opacity: 0.28,
              ease: "none",
            },
            0
          );
        }

        if (hudRef.current) {
          mobileTl.to(
            hudRef.current,
            {
              y: 12,
              opacity: 0.35,
              ease: "none",
            },
            0
          );
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const handleRegister = () => {
    if (siteConfig.registrationOpen && siteConfig.devfolioUrl) {
      window.open(siteConfig.devfolioUrl, "_blank", "noopener,noreferrer");
    } else {
      setModalOpen(true);
    }
  };

  return (
    <>
      <section
        ref={sectionRef}
        id="hero"
        className="relative min-h-[100svh] w-full overflow-hidden flex items-center justify-center pt-28 pb-24 sm:pb-28"
        style={{
          background:
            "linear-gradient(180deg, #1F6FE3 0%, #4BA3F6 46%, #9FD2F7 85%, #EEF6FF 100%)",
        }}
      >
        {/* Single Razor-Sharp 2400px Master Painting — Optical Center Dolly-Zoom (50% 56%) */}
        <div
          ref={bgLayerRef}
          className="absolute inset-0 z-0 will-change-transform"
          style={{ transformOrigin: "50% 56%" }}
          aria-hidden="true"
        >
          <Image
            src={cocAssets.heroBg}
            alt=""
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover object-center brightness-[1.05] saturate-[1.08]"
          />
        </div>

        {/* Light, Clean Readability Veil — protects top Navbar & center white headline contrast */}
        <div
          className="absolute inset-0 z-[2] pointer-events-none"
          aria-hidden="true"
        >
          <div className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-[#0A2256]/38 via-[#0A2256]/14 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0B2A63]/12 to-[#0B204A]/24" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_58%_46%_at_50%_46%,rgba(8,24,58,0.38)_0%,transparent_100%)]" />
        </div>

        {/* Clean Centered Dribbble-Style Hero Stack */}
        <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center">
          <div
            ref={contentRef}
            className="flex flex-col items-center will-change-transform"
          >
            <h1 className="hero-enter font-display tracking-wide text-5xl sm:text-7xl md:text-[84px] leading-[1.02] text-white coc-stroke-hero">
              HackMol <span className="text-[#FFE047]">8.0</span>
            </h1>

            <p className="hero-enter mt-3 font-display tracking-[0.06em] text-2xl sm:text-3xl md:text-4xl text-white coc-stroke-hero">
              {siteConfig.tagline}
            </p>

            <p className="hero-enter font-heading mt-4 text-sm sm:text-base font-semibold text-white/95 tracking-wide drop-shadow-[0_2px_10px_rgba(8,22,56,0.6)]">
              NIT Jalandhar&apos;s Flagship 30-Hour Offline Hackathon &nbsp;•&nbsp; March 2027 (Dates TBD)
            </p>

            <div className="hero-enter mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
              <ClashButton
                variant="gold"
                size="lg"
                onClick={handleRegister}
                className="w-full sm:w-auto min-w-[235px]"
              >
                {siteConfig.registrationOpen
                  ? "Register on Devfolio"
                  : "Registrations Opening Soon"}
              </ClashButton>

              <ClashButton
                variant="light"
                size="lg"
                onClick={() => scrollTo("#tracks", -88)}
                className="w-full sm:w-auto min-w-[180px]"
              >
                Explore Tracks
                <HiArrowRight className="w-4 h-4" />
              </ClashButton>
            </div>
          </div>

          {/* 4 Translucent HUD Resource Cards */}
          <div
            ref={hudRef}
            className="hero-enter mt-14 sm:mt-22 grid grid-cols-2 lg:grid-cols-4 gap-3 w-full max-w-3xl will-change-transform"
          >
            {hudStats.map((item) => (
              <div
                key={item.label}
                className="group coc-hud-pill justify-center sm:justify-start transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="transition-transform duration-200 group-hover:scale-110 shrink-0">
                  <ResourceIcon type={item.icon} className="w-6 h-6" />
                </div>
                <div className="text-left leading-tight">
                  <p className="font-display text-sm sm:text-base text-white tracking-wide">
                    {item.value}
                  </p>
                  <p className="font-heading text-[11px] font-medium text-sky-100/85">
                    {item.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Clean, restrained scroll cue leading into the sunlit About horizon */}
        <button
          type="button"
          onClick={() => scrollTo("#about", -64)}
          aria-label="Scroll to About HackMol 8.0"
          className="hidden sm:flex absolute bottom-16 left-1/2 -translate-x-1/2 z-20 items-center justify-center w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 text-white backdrop-blur-xs transition-all duration-200 hover:translate-y-0.5 cursor-pointer"
        >
          <HiChevronDown className="w-5 h-5" />
        </button>
      </section>

      <RegistrationModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}

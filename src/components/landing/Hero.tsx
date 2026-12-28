"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { HiArrowRight } from "react-icons/hi2";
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

  const [modalOpen, setModalOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) return;

      // Clean, swift entrance — crisp and natural, zero bounce/gimmick
      gsap.from(".hero-enter", {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });

      // Subtle cinematic sky depth parallax on scroll
      if (bgLayerRef.current) {
        gsap.to(bgLayerRef.current, {
          yPercent: 12,
          scale: 1.05,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.4,
          },
        });
      }

      if (contentRef.current) {
        gsap.to(contentRef.current, {
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.4,
          },
        });
      }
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
        className="relative min-h-[96svh] w-full overflow-hidden flex items-center justify-center pt-28 pb-12"
        style={{
          background:
            "linear-gradient(180deg, #2578E8 0%, #50A8F8 52%, #8CD0FF 100%)",
        }}
      >
        {/* Full Bright Sunlit Clan Capital Sky Key Art (just like Dribbble!) */}
        <div
          ref={bgLayerRef}
          className="absolute inset-0 z-0 will-change-transform"
          aria-hidden="true"
        >
          <Image
            src={cocAssets.heroBg}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center brightness-[1.05] saturate-[1.08]"
          />
          {/* Very light, clean readability veil — preserves bright sunny blue sky! */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0E3170]/25 via-[#0B2A63]/18 to-[#0B204A]/45" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_48%_at_50%_46%,rgba(8,24,58,0.42)_0%,transparent_100%)]" />
        </div>

        {/* Clean Centered Dribbble-Style Hero Stack */}
        <div
          ref={contentRef}
          className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center will-change-transform"
        >
          {/* Mega Stroked Clash Headline — bright pure white + crisp sunny gold */}
          <h1 className="hero-enter font-display tracking-wide text-5xl sm:text-7xl md:text-[84px] leading-[1.02] text-white coc-stroke-hero">
            HackMol <span className="text-[#FFE047]">8.0</span>
          </h1>

          {/* Iconic Tagline */}
          <p className="hero-enter mt-3 font-display tracking-[0.06em] text-2xl sm:text-3xl md:text-4xl text-white coc-stroke-hero">
            {siteConfig.tagline}
          </p>

          {/* Clean Event Line — typography only, zero AI pill slop */}
          <p className="hero-enter font-heading mt-4 text-sm sm:text-base font-semibold text-white/95 tracking-wide drop-shadow-[0_2px_10px_rgba(8,22,56,0.6)]">
            NIT Jalandhar&apos;s Flagship 30-Hour Offline Hackathon &nbsp;•&nbsp; March 2027 (Dates TBD)
          </p>

          {/* Glossy Sunny Gold Primary CTA + Crisp Secondary Button */}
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
              onClick={() => scrollTo("#tracks", -76)}
              className="w-full sm:w-auto min-w-[180px]"
            >
              Explore Tracks
              <HiArrowRight className="w-4 h-4" />
            </ClashButton>
          </div>

          {/* Crisp Behance-Style Translucent HUD Resource Bar */}
          <div className="hero-enter mt-16 sm:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-3 w-full max-w-3xl">
            {hudStats.map((item) => (
              <div
                key={item.label}
                className="coc-hud-pill justify-center sm:justify-start"
              >
                <ResourceIcon type={item.icon} className="w-6 h-6 shrink-0" />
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

        {/* Clean Sunlit Horizon Blend into Warm Ivory About Section */}
        <div
          className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-[#FAF7F0] via-[#FAF7F0]/65 to-transparent pointer-events-none z-10"
          aria-hidden="true"
        />
      </section>

      <RegistrationModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}

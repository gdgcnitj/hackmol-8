"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { HiLockClosed } from "react-icons/hi2";
import { timelineEvents } from "@/data/timeline";
import { cocAssets } from "@/data/assets";
import SectionHeading from "@/components/ui/SectionHeading";

gsap.registerPlugin(ScrollTrigger);

/**
 * Pixel measurements of each Fankit chest (natural size, the horizontal extent
 * of the chest base, and the top / bottom of the opaque chest body). They let a
 * closed chest and its open twin share the same base width and floor line even
 * though the source images use different canvas padding.
 */
type ChestArt = {
  src: string;
  w: number;
  h: number;
  baseL: number;
  baseR: number;
  top: number;
  bottom: number;
};

type ChestTier = {
  /** Chest base width as a fraction of the stage width. */
  scale: number;
  /** Optional size boost for the open chest so the burst reads bigger. */
  openScale?: number;
  closed: ChestArt;
  open: ChestArt;
  glow: string;
  /** Tint of the sparks and embers that burst out on opening. */
  spark: string;
};

type TimelineChest = "common" | "rare" | "treasure" | "legendary";

/**
 * Chest smashed open for each milestone, in timeline order: common chests up to
 * Registrations Close, then rare (Shortlisted Clans), treasure (Kickoff) and
 * legendary (Final Demos & Judging). Extra milestones reuse the last chest.
 */
const CHEST_ORDER: TimelineChest[] = ["common", "common", "common", "rare", "treasure", "legendary"];

const CHEST_TIERS: Record<TimelineChest, ChestTier> = {
  common: {
    scale: 0.62,
    closed: { src: cocAssets.commonChest, w: 1906, h: 1039, baseL: 617, baseR: 1322, top: 271, bottom: 928 },
    open: { src: cocAssets.commonChestOpen, w: 968, h: 811, baseL: 154, baseR: 820, top: 25, bottom: 760 },
    glow: "rgba(251, 191, 36, 0.5)",
    spark: "#FFC93C",
  },
  rare: {
    scale: 0.65,
    closed: { src: cocAssets.rareChest, w: 1906, h: 1039, baseL: 492, baseR: 1483, top: 164, bottom: 953 },
    open: { src: cocAssets.rareChestOpen, w: 966, h: 826, baseL: 126, baseR: 879, top: 25, bottom: 780 },
    glow: "rgba(56, 189, 248, 0.55)",
    spark: "#7DD3FC",
  },
  treasure: {
    scale: 0.68,
    closed: { src: cocAssets.treasureChest, w: 1906, h: 1039, baseL: 404, baseR: 1585, top: 34, bottom: 959 },
    open: { src: cocAssets.treasureChestOpen, w: 1317, h: 1194, baseL: 165, baseR: 1171, top: 6, bottom: 1147 },
    glow: "rgba(236, 72, 153, 0.48)",
    spark: "#FF8AC8",
  },
  legendary: {
    scale: 0.56,
    openScale: 0.63,
    closed: { src: cocAssets.legendaryChest, w: 1254, h: 1254, baseL: 228, baseR: 1024, top: 326, bottom: 999 },
    open: { src: cocAssets.legendaryChestOpen, w: 1008, h: 844, baseL: 146, baseR: 881, top: 26, bottom: 797 },
    glow: "rgba(168, 85, 247, 0.55)",
    spark: "#D08CFF",
  },
};

/** Chest floor line, as a fraction of the (square) stage height from the top. */
const FLOOR = 0.92;
/** Stage widths in px: mobile / sm+. Keep in sync with `w-24 sm:w-36`. */
const STAGE_PX = { base: 96, sm: 144 };

/** Warhammer art: natural size and the handle end it swings around. */
const HAMMER = { w: 1229, h: 1280, pivotX: 470, pivotY: 1215, width: 0.5 };
/** Rotation (deg) where the hammer face lands flat on the chest lid. */
const STRIKE_ROTATION = -104;
/** Offset of the hammer face from the pivot at STRIKE_ROTATION (scales with hammer width). */
const STRIKE_FACE = { dx: -0.5163 * HAMMER.width, dy: 0.3342 * HAMMER.width };

function chestStyle(art: ChestArt, scale: number) {
  const k = scale / (art.baseR - art.baseL);
  const widthFrac = art.w * k;
  const style: CSSProperties = {
    position: "absolute",
    maxWidth: "none",
    height: "auto",
    width: `${widthFrac * 100}%`,
    left: `${(0.5 - ((art.baseL + art.baseR) / 2) * k) * 100}%`,
    bottom: `${(1 - FLOOR - (art.h - art.bottom) * k) * 100}%`,
  };
  const sizes = `(min-width: 640px) ${Math.ceil(widthFrac * STAGE_PX.sm)}px, ${Math.ceil(widthFrac * STAGE_PX.base)}px`;
  return { style, sizes };
}

/** Top of the closed chest lid, as a fraction of stage height. */
function lidTop(tier: ChestTier) {
  const { closed, scale } = tier;
  return FLOOR - ((closed.bottom - closed.top) * scale) / (closed.baseR - closed.baseL);
}

function hammerStyle(tier: ChestTier): CSSProperties {
  const k = HAMMER.width / HAMMER.w;
  // Place the pivot so that at STRIKE_ROTATION the face hits the lid centre.
  const pivotX = 0.5 - STRIKE_FACE.dx;
  const pivotY = lidTop(tier) - STRIKE_FACE.dy;
  return {
    position: "absolute",
    maxWidth: "none",
    height: "auto",
    width: `${HAMMER.width * 100}%`,
    left: `${(pivotX - HAMMER.pivotX * k) * 100}%`,
    top: `${(pivotY - HAMMER.pivotY * k) * 100}%`,
  };
}

/** Burst particles per chest: four-point glints mixed with round sparks. */
const SPARKS = Array.from({ length: 16 }, (_, i) => (i % 3 === 0 ? "star" : "dot"));
/** Slow ashes that keep drifting up out of an opened chest. */
const EMBER_COUNT = 6;

const HAMMER_ORIGIN = `${(HAMMER.pivotX / HAMMER.w) * 100}% ${(HAMMER.pivotY / HAMMER.h) * 100}%`;
const HAMMER_SIZES = `(min-width: 640px) ${Math.ceil(HAMMER.width * STAGE_PX.sm)}px, ${Math.ceil(HAMMER.width * STAGE_PX.base)}px`;

export default function Timeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);
  const [railBounds, setRailBounds] = useState({ top: 48, height: 0 });

  // Rail runs from the centre of the first chest stage to the centre of the last one
  useEffect(() => {
    const listEl = listRef.current;
    if (!listEl) return;

    const updateBounds = () => {
      const stages = listEl.querySelectorAll<HTMLElement>(".timeline-chest-stage");
      if (stages.length < 2) return;
      const listRect = listEl.getBoundingClientRect();
      const firstRect = stages[0].getBoundingClientRect();
      const lastRect = stages[stages.length - 1].getBoundingClientRect();

      const top = firstRect.top - listRect.top + firstRect.height / 2;
      const bottom = lastRect.top - listRect.top + lastRect.height / 2;
      setRailBounds({ top, height: Math.max(0, bottom - top) });
    };

    updateBounds();
    const ro = new ResizeObserver(updateBounds);
    ro.observe(listEl);
    return () => ro.disconnect();
  }, []);

  useGSAP(
    () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const rows = gsap.utils.toArray<HTMLElement>(".timeline-step-row");

      rows.forEach((row) => {
        const q = gsap.utils.selector(row);
        const hammer = q(".chest-hammer");
        const closed = q(".chest-closed");
        const open = q(".chest-open");
        const body = q(".chest-body");
        const flash = q(".chest-flash");
        const glow = q(".chest-glow");
        const sparks = q(".chest-spark");
        const embers = q(".chest-ember");
        const teaser = q(".chest-teaser");
        const message = q(".chest-message");
        const number = q(".chest-number");
        const messageBody = q(".chest-message-body");

        const stage = q(".timeline-chest-stage")[0] as HTMLElement;
        const size = stage.offsetWidth;
        const rand = gsap.utils.random;

        // Starting state: closed chest + title-only teaser, nothing revealed yet
        gsap.set(closed, { opacity: 1 });
        gsap.set(open, { opacity: 0, scale: 0.92, transformOrigin: "50% 100%" });
        gsap.set(body, { transformOrigin: `50% ${FLOOR * 100}%` });
        gsap.set(glow, { opacity: 0, scale: 0.6 });
        gsap.set(flash, { opacity: 0, scale: 0.3 });
        gsap.set([...sparks, ...embers], { xPercent: -50, yPercent: -50, opacity: 0, scale: 0 });
        gsap.set(message, { opacity: 0, x: -10, transformOrigin: "0% 50%" });
        gsap.set(number, { scale: 0, rotation: -24 });
        gsap.set(messageBody, { opacity: 0, y: 6 });

        // Plays once per page load, in real time, when the chest scrolls into view.
        // Nothing ever reverses it, so an opened chest stays open while scrolling
        // up or down; only a page refresh resets it to closed.
        const tl = gsap.timeline({ paused: true });
        ScrollTrigger.create({
          trigger: stage,
          start: "top 72%",
          once: true,
          onEnter: () => tl.play(),
        });

        if (reduced) {
          // Reduced motion: no hammer swing or particles, just a soft closed -> open cross-fade.
          tl.to(closed, { opacity: 0, duration: 0.4 })
            .to(open, { opacity: 1, scale: 1, duration: 0.4 }, "<")
            .to(glow, { opacity: 1, scale: 1, duration: 0.4 }, "<")
            .to(teaser, { opacity: 0, duration: 0.3 }, "<")
            .to(message, { opacity: 1, x: 0, duration: 0.4 }, "<")
            .to(number, { scale: 1, rotation: 0, duration: 0.3 }, "<")
            .to(messageBody, { opacity: 1, y: 0, duration: 0.3 }, "<");
          return;
        }

        gsap.set(hammer, {
          opacity: 0,
          xPercent: 26,
          yPercent: -26,
          rotation: 22,
          transformOrigin: HAMMER_ORIGIN,
        });

        // 1. Hammer drifts in above the closed chest
        tl.to(hammer, { opacity: 1, duration: 0.4, ease: "power1.out" })
          .to(hammer, { xPercent: 0, yPercent: 0, rotation: -8, duration: 0.8, ease: "power3.out" }, 0)
          // 2. Wind-up: eases back
          .to(hammer, { rotation: 10, duration: 0.42, ease: "power2.inOut" })
          // 3. Smash down onto the lid
          .to(hammer, { rotation: STRIKE_ROTATION, duration: 0.22, ease: "power3.in" })
          .addLabel("hit")
          // 4. Impact: gentle squash and settle while the lid crossfades open under the flash
          .to(body, { scaleY: 0.95, scaleX: 1.035, duration: 0.09, ease: "power2.out" }, "hit")
          .to(body, { scaleY: 1, scaleX: 1, duration: 0.6, ease: "back.out(2)" }, "hit+=0.09")
          .to(closed, { opacity: 0, duration: 0.18, ease: "power1.inOut" }, "hit")
          .to(open, { opacity: 1, duration: 0.18, ease: "power1.inOut" }, "hit")
          .to(open, { scale: 1, duration: 0.8, ease: "power3.out" }, "hit")
          .set(flash, { opacity: 1 }, "hit")
          .to(flash, { opacity: 0, scale: 1.7, duration: 0.6, ease: "power2.out" }, "hit")
          .to(glow, { opacity: 1, scale: 1, duration: 1, ease: "power2.out" }, "hit")
          // 5. Hammer lifts off and fades away
          .to(hammer, { rotation: -55, xPercent: 14, yPercent: -22, duration: 0.7, ease: "power2.out" }, "hit+=0.04")
          .to(hammer, { opacity: 0, duration: 0.5, ease: "power1.inOut" }, "hit+=0.2")
          // 6. Teaser gives way to the chat message; the number pops in after the hit
          .to(teaser, { opacity: 0, duration: 0.3, ease: "power1.out" }, "hit+=0.05")
          .to(message, { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" }, "hit+=0.2")
          .to(number, { scale: 1, rotation: 0, duration: 0.6, ease: "back.out(1.7)" }, "hit+=0.35")
          .to(messageBody, { opacity: 1, y: 0, duration: 0.55, stagger: 0.12, ease: "power2.out" }, "hit+=0.42");

        const hit = tl.labels.hit;

        // 7. Spark burst: shiny bits fly up out of the chest, arc over and fade
        sparks.forEach((spark) => {
          const angle = (rand(-165, -15) * Math.PI) / 180;
          const dist = rand(0.32, 0.72) * size;
          const dx = Math.cos(angle) * dist;
          const rise = Math.sin(angle) * dist;
          const fall = rand(0.1, 0.28) * size;
          const d = rand(0.8, 1.25);
          const t0 = hit + rand(0, 0.1);

          tl.set(spark, { opacity: 1, scale: rand(0.8, 1.35) }, t0)
            .to(spark, { x: dx, rotation: rand(-200, 200), duration: d, ease: "power2.out" }, t0)
            .to(spark, { y: rise, duration: d * 0.5, ease: "power2.out" }, t0)
            .to(spark, { y: rise + fall, duration: d * 0.5, ease: "power1.in" }, t0 + d * 0.5)
            .to(spark, { opacity: 0, scale: 0.2, duration: d * 0.45, ease: "power1.in" }, t0 + d * 0.55);
        });

        // 8. Lingering embers: slow twinkling ashes rising from the open chest,
        //    plus a soft breathing glow. Runs only while the chest is on screen.
        const ambient = gsap.timeline({ paused: true });
        embers.forEach((ember) => {
          const d = rand(1.8, 2.6);
          const loop = gsap.timeline({ repeat: -1, repeatRefresh: true, repeatDelay: rand(0.1, 0.6) });
          loop
            .fromTo(
              ember,
              { x: () => rand(-0.2, 0.2) * size, y: 0, scale: () => rand(0.6, 1.2) },
              {
                x: () => rand(-0.26, 0.26) * size,
                y: () => -rand(0.24, 0.42) * size,
                duration: d,
                ease: "sine.out",
              }
            )
            .to(ember, { keyframes: { opacity: [0, 1, 0.45, 1, 0] }, duration: d, ease: "none" }, 0);
          ambient.add(loop, rand(0, 1.6));
        });
        ambient.to(glow, { opacity: 0.7, scale: 0.94, duration: 1.8, ease: "sine.inOut", yoyo: true, repeat: -1 }, 0);

        let opened = false;
        let visible = true;
        tl.call(
          () => {
            opened = true;
            if (visible) ambient.play();
          },
          [],
          hit + 0.9
        );
        ScrollTrigger.create({
          trigger: stage,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => {
            visible = self.isActive;
            if (!opened) return;
            if (visible) ambient.play();
            else ambient.pause();
          },
        });
      });

      if (!listRef.current) return;

      ScrollTrigger.create({
        trigger: listRef.current,
        start: "top 60%",
        end: "bottom 56%",
        scrub: reduced ? false : 0.35,
        onUpdate: (self) => {
          if (railFillRef.current) {
            gsap.set(railFillRef.current, { scaleY: self.progress });
          }
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="timeline"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#E8F3FF] via-[#EFF7FF] to-[#E6F2FF] overflow-x-clip border-t border-sky-200/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mobile Heading (scrolls naturally above cards) */}
        <div className="lg:hidden">
          <SectionHeading
            kicker="Clan War Roadmap"
            title="Hackathon"
            highlight="Timeline"
            description="Follow every milestone from Devfolio registration opening to the 30-hour build marathon at NIT Jalandhar."
            theme="light"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Column (Desktop): Timeline Header + Proportioned Grand Warden */}
          <div className="hidden lg:flex lg:col-span-5 sticky top-24 flex-col items-start">
            <div className="mb-6">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#1D63D8] mb-2">
                Clan War Roadmap
              </p>
              <h2 className="font-display text-4xl xl:text-[46px] text-[#111C33] leading-[1.06]">
                Hackathon{" "}
                <span className="text-[#D97706]">Timeline</span>
              </h2>
              <p className="mt-3 text-[15px] text-slate-600 leading-relaxed max-w-sm">
                Follow every milestone from Devfolio registration opening to the
                30-hour build marathon at NIT Jalandhar.
              </p>
            </div>

            <div className="relative self-center lg:self-start lg:ml-6 flex flex-col items-center justify-center">
              {/* Subtle warm lantern aura aligned directly on Grand Warden's golden staff crystal */}
              <div
                className="warden-staff-glow pointer-events-none absolute top-[1%] right-[1%] w-28 h-28 rounded-full z-20"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255, 244, 179, 0.72) 0%, rgba(255, 212, 59, 0.34) 36%, rgba(245, 158, 11, 0.1) 60%, transparent 74%)",
                  mixBlendMode: "screen",
                }}
                aria-hidden="true"
              />
              {/* Soft outer warm halo behind the staff tip */}
              <div
                className="warden-staff-glow pointer-events-none absolute -top-2 -right-2 w-36 h-36 rounded-full z-0"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255, 218, 92, 0.32) 0%, transparent 70%)",
                }}
                aria-hidden="true"
              />
              {/* Soft grounded shadow directly beneath his feet */}
              <div
                className="pointer-events-none absolute bottom-1 w-40 h-6 rounded-[100%] bg-sky-950/15 blur-md"
                aria-hidden="true"
              />
              <Image
                src={cocAssets.grandWarden}
                alt="Grand Warden guiding the HackMol 8.0 Timeline"
                width={380}
                height={470}
                className="relative z-10 w-[235px] xl:w-[265px] h-auto object-contain drop-shadow-[0_20px_26px_rgba(15,35,80,0.2)]"
              />
            </div>
          </div>

          {/* Right column: chest per milestone, smashed open by the warhammer on scroll */}
          <div ref={listRef} className="relative lg:col-span-7 flex flex-col">
            {/* Continuous base & scrubbed fill rail through the chest centres */}
            {railBounds.height > 0 && (
              <div
                className="pointer-events-none absolute left-[47px] sm:left-[71px] w-[2px] z-0 rounded-full overflow-hidden bg-sky-200/90"
                style={{
                  top: `${railBounds.top}px`,
                  height: `${railBounds.height}px`,
                }}
                aria-hidden="true"
              >
                <div
                  ref={railFillRef}
                  className="w-full h-full origin-top rounded-full bg-gradient-to-b from-[#1D63D8] via-[#2B7BF5] to-[#F59E0B] will-change-transform"
                  style={{ transform: "scaleY(0)" }}
                />
              </div>
            )}

            {timelineEvents.map((event, idx) => {
              const isNext = event.status === "next";
              const isEvent = event.status === "event";
              const isLast = idx === timelineEvents.length - 1;
              const stepNum = String(idx + 1).padStart(2, "0");
              const tier = CHEST_TIERS[CHEST_ORDER[Math.min(idx, CHEST_ORDER.length - 1)]];
              const closedArt = chestStyle(tier.closed, tier.scale);
              const openArt = chestStyle(tier.open, tier.openScale ?? tier.scale);
              const top = lidTop(tier);

              return (
                <div
                  key={event.phase}
                  data-stage-index={idx}
                  className={`timeline-step-row grid grid-cols-[96px_1fr] sm:grid-cols-[144px_1fr] gap-3 sm:gap-5 items-center ${
                    isLast ? "pb-0" : "pb-6 sm:pb-8"
                  }`}
                >
                  {/* Column 1: chest stage */}
                  <div
                    className="timeline-chest-stage relative z-10 w-24 sm:w-36 aspect-square"
                    aria-hidden="true"
                  >
                    {/* Tier-coloured aura once the chest is open */}
                    <div
                      className="chest-glow pointer-events-none absolute -inset-[12%] rounded-full opacity-0"
                      style={{
                        background: `radial-gradient(circle at 50% 58%, ${tier.glow} 0%, transparent 62%)`,
                      }}
                    />

                    <div className="chest-body absolute inset-0">
                      <Image
                        src={tier.closed.src}
                        alt=""
                        width={tier.closed.w}
                        height={tier.closed.h}
                        sizes={closedArt.sizes}
                        className="chest-closed"
                        style={closedArt.style}
                      />
                      <Image
                        src={tier.open.src}
                        alt=""
                        width={tier.open.w}
                        height={tier.open.h}
                        sizes={openArt.sizes}
                        className="chest-open opacity-0"
                        style={openArt.style}
                      />
                    </div>

                    {/* Impact flash on the lid */}
                    <div
                      className="chest-flash pointer-events-none absolute w-[70%] aspect-square rounded-full opacity-0"
                      style={{
                        left: "15%",
                        top: `${(top - 0.35) * 100}%`,
                        background:
                          "radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(255,236,153,0.7) 32%, transparent 68%)",
                      }}
                    />

                    {/* Sparks and embers, all starting from the chest mouth */}
                    <div
                      className="pointer-events-none absolute z-20 w-0 h-0"
                      style={{ left: "50%", top: `${(top + 0.12) * 100}%` }}
                    >
                      {SPARKS.map((kind, i) => (
                        <span
                          key={`s${i}`}
                          className={`chest-spark absolute left-0 top-0 opacity-0 ${
                            kind === "star" ? "w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" : "w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full"
                          }`}
                          style={
                            kind === "star"
                              ? {
                                  background: `radial-gradient(circle, #fff 0%, ${tier.spark} 70%)`,
                                  clipPath:
                                    "polygon(50% 0%, 61% 39%, 100% 50%, 61% 61%, 50% 100%, 39% 61%, 0% 50%, 39% 39%)",
                                  filter: `drop-shadow(0 0 3px ${tier.spark})`,
                                }
                              : {
                                  background: "#fff",
                                  boxShadow: `0 0 6px 2px ${tier.spark}`,
                                }
                          }
                        />
                      ))}
                      {Array.from({ length: EMBER_COUNT }, (_, i) => (
                        <span
                          key={`e${i}`}
                          className="chest-ember absolute left-0 top-0 w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full opacity-0"
                          style={{
                            background: "#FFF8E1",
                            boxShadow: `0 0 5px 2px ${tier.spark}`,
                          }}
                        />
                      ))}
                    </div>

                    <Image
                      src={cocAssets.warhammer}
                      alt=""
                      width={HAMMER.w}
                      height={HAMMER.h}
                      sizes={HAMMER_SIZES}
                      className="chest-hammer pointer-events-none z-30 opacity-0 drop-shadow-[0_10px_14px_rgba(15,35,80,0.25)]"
                      style={hammerStyle(tier)}
                    />
                  </div>

                  {/* Column 2: title-only teaser, replaced by the chat message after the hit */}
                  <div className="grid items-center">
                    <div className="chest-teaser col-start-1 row-start-1 justify-self-start inline-flex items-center gap-2 rounded-xl border-2 border-dashed border-sky-300 bg-white/70 px-4 py-2.5 font-display text-base sm:text-lg text-[#111C33]">
                      <HiLockClosed className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                      {event.title}
                    </div>

                    <article className="chest-message opacity-0 relative col-start-1 row-start-1 rounded-2xl p-4 sm:p-5 bg-white border border-sky-200/80 shadow-[0_10px_28px_rgba(29,99,216,0.1)]">
                      {/* Chat bubble tail pointing at the chest */}
                      <span
                        className="absolute -left-[7px] top-1/2 -mt-[7px] w-3.5 h-3.5 rotate-45 bg-white border-l border-b border-sky-200/80"
                        aria-hidden="true"
                      />

                      <div className="flex items-start gap-3">
                        <span className="chest-number shrink-0 w-10 h-10 rounded-xl bg-gradient-to-b from-[#2A78F4] to-[#1751BA] border-2 border-[#FFE066] text-white flex items-center justify-center font-display text-sm tracking-wide shadow-[0_6px_16px_rgba(29,99,216,0.28)]">
                          {stepNum}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-display text-lg sm:text-[22px] leading-tight text-[#111C33]">
                            {event.title}
                          </h3>
                          <div className="chest-message-body mt-1.5 flex flex-wrap items-center gap-1.5">
                            <span
                              className={`font-heading px-2.5 py-0.5 rounded-md text-xs font-bold ${
                                isNext
                                  ? "bg-emerald-100 text-emerald-800"
                                  : isEvent
                                    ? "bg-amber-100 text-amber-900"
                                    : "bg-slate-100 text-slate-700"
                              }`}
                            >
                              {event.date}
                            </span>
                          </div>
                        </div>
                      </div>

                      <p className="chest-message-body mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                        {event.description}
                      </p>
                    </article>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

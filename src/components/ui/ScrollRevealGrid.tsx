"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealGridProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
  yOffset?: number;
  start?: string;
}

/**
 * Restrained, once-only scroll-reveal choreography for card grids:
 * y: 18px -> 0, opacity: 0 -> 1, 0.5s power2.out.
 * Never re-hides and respects prefers-reduced-motion automatically.
 */
export default function ScrollRevealGrid({
  children,
  className = "",
  stagger = 0.065,
  yOffset = 18,
  start = "top 96%",
}: ScrollRevealGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const el = containerRef.current;
      if (!el || el.children.length === 0) return;

      gsap.from(Array.from(el.children), {
        y: yOffset,
        opacity: 0,
        duration: 0.5,
        stagger,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

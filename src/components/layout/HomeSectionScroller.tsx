"use client";

import { useEffect } from "react";
import { useSmoothScroll } from "@/components/SmoothScroll";

export default function HomeSectionScroller() {
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    let rafId = 0;
    const pendingId = sessionStorage.getItem("home-scroll-target");
    const hashId = window.location.hash.replace("#", "");
    const targetId = pendingId || hashId;

    if (!targetId) return;

    let retries = 0;
    const maxRetries = 20;

    const tryScroll = () => {
      const element = document.getElementById(targetId);
      if (element) {
        scrollTo(element, -84);
        window.history.replaceState(null, "", `/#${targetId}`);
        sessionStorage.removeItem("home-scroll-target");
        return;
      }

      retries += 1;
      if (retries <= maxRetries) {
        rafId = window.requestAnimationFrame(tryScroll);
      }
    };

    rafId = window.requestAnimationFrame(tryScroll);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [scrollTo]);

  return null;
}

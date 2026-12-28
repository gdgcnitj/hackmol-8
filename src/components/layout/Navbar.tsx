"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { HiBars3, HiXMark } from "react-icons/hi2";
import { navLinks } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { useSmoothScroll } from "@/components/SmoothScroll";
import { HackMolShieldLogo } from "@/components/ui/ClashCrest";
import ClashButton from "@/components/ui/ClashButton";
import RegistrationModal from "@/components/ui/RegistrationModal";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const navContainerRef = useRef<HTMLElement>(null);
  const navLinkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [navPill, setNavPill] = useState<{
    left: number;
    width: number;
    visible: boolean;
  }>({ left: 0, width: 0, visible: false });

  const pathname = usePathname();
  const router = useRouter();
  const { scrollTo } = useSmoothScroll();

  const elevated = isScrolled || pathname !== "/";

  const activeNavHref =
    pathname !== "/"
      ? navLinks.find((l) => l.href === pathname)?.href ?? ""
      : elevated && activeSection
        ? `#${activeSection}`
        : "";

  const syncNavPill = useCallback(() => {
    const linkEl = activeNavHref ? navLinkRefs.current[activeNavHref] : null;
    if (!linkEl) {
      setNavPill((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }

    if (linkEl.offsetWidth === 0) return;

    setNavPill({
      left: linkEl.offsetLeft,
      width: linkEl.offsetWidth,
      visible: true,
    });
  }, [activeNavHref]);

  useEffect(() => {
    const rafId = requestAnimationFrame(syncNavPill);
    window.addEventListener("resize", syncNavPill);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", syncNavPill);
    };
  }, [syncNavPill]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 44);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = navLinks
      .filter((l) => l.href.startsWith("#"))
      .map((l) => l.href.slice(1));

    const visibleRatios = new Map<string, number>();
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            visibleRatios.set(id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(id);
          }

          if (visibleRatios.size > 0) {
            const best = [...visibleRatios.entries()].reduce((a, b) =>
              a[1] >= b[1] ? a : b
            );
            setActiveSection(best[0]);
          } else if (window.scrollY < 160) {
            setActiveSection("");
          }
        },
        { threshold: [0, 0.2, 0.45, 0.75], rootMargin: "-84px 0px -30% 0px" }
      );

      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [pathname]);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMobileOpen(false);
    if (!href.startsWith("#")) return;

    const isModified =
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0;
    if (isModified) return;

    const id = href.slice(1);
    event.preventDefault();
    event.currentTarget.blur();

    if (pathname === "/") {
      const el = document.getElementById(id);
      if (el) {
        scrollTo(el, -88);
        window.history.replaceState(null, "", `/#${id}`);
      }
    } else {
      sessionStorage.setItem("home-scroll-target", id);
      router.push("/");
    }
  };

  const handleRegisterClick = () => {
    setMobileOpen(false);
    if (siteConfig.registrationOpen && siteConfig.devfolioUrl) {
      window.open(siteConfig.devfolioUrl, "_blank", "noopener,noreferrer");
    } else {
      setModalOpen(true);
    }
  };

  // Transparent seamless hero mode at very top of homepage;
  // Floating frosted warm-charcoal glass bar once scrolled (or on light subpages like /resources)
  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ease-out ${
          elevated ? "px-3 sm:px-6 pt-2.5 sm:pt-3" : "px-4 sm:px-8 pt-4 sm:pt-5"
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between gap-3 transition-all duration-300 ease-out ${
            elevated
              ? "max-w-7xl rounded-2xl bg-[#1A1512]/90 backdrop-blur-xl border border-amber-300/25 px-4 sm:px-5 py-2 shadow-[0_14px_38px_rgba(12,16,28,0.28),inset_0_1px_0_rgba(255,255,255,0.08)]"
              : "max-w-7xl rounded-2xl bg-transparent border border-transparent px-1 sm:px-2 py-1"
          }`}
        >
          {/* Brand Logo */}
          <Link
            href="/"
            onClick={(e) => {
              if (pathname === "/") {
                e.preventDefault();
                scrollTo(0, 0);
              }
            }}
            className="flex items-center gap-2.5 group shrink-0"
          >
            <HackMolShieldLogo className="w-8 h-9 sm:w-9 sm:h-10 transition-transform duration-200 group-hover:scale-105 drop-shadow-[0_3px_10px_rgba(8,22,56,0.45)]" />
            <span
              className={`font-display text-lg sm:text-xl tracking-wide text-white ${
                elevated ? "" : "coc-stroke-dark"
              }`}
            >
              HackMol <span className="text-[#FFE047]">8.0</span>
            </span>
          </Link>

          {/* Desktop Navigation with Gliding Golden Active Pill */}
          <nav
            ref={navContainerRef}
            aria-label="Primary Navigation"
            className="relative hidden xl:flex items-center gap-0.5"
          >
            {/* Gliding active section pill */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 bottom-0 rounded-xl bg-white/12 shadow-[inset_0_0_0_1px_rgba(255,224,71,0.35)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
              style={{
                transform: `translate3d(${navPill.left}px, 0, 0)`,
                width: `${navPill.width}px`,
                opacity: navPill.visible ? 1 : 0,
              }}
            />

            {navLinks.map((link) => {
              const isRoute = link.href.startsWith("/");
              const id = link.href.replace("#", "");
              const targetHref = isRoute
                ? link.href
                : pathname === "/"
                  ? link.href
                  : `/${link.href}`;
              const isActive = isRoute
                ? pathname === link.href
                : pathname === "/" && elevated && activeSection === id;

              return (
                <Link
                  key={link.href}
                  ref={(el) => {
                    navLinkRefs.current[link.href] = el;
                  }}
                  href={targetHref}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`font-heading relative z-10 px-3 py-1.5 rounded-xl text-[14px] font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE047] ${
                    isActive
                      ? "text-[#FFE047]"
                      : elevated
                        ? "text-stone-200 hover:text-white hover:bg-white/[0.06]"
                        : "text-white/95 hover:text-[#FFE047] hover:bg-[#0D2352]/25 [text-shadow:0_1px_8px_rgba(7,20,52,0.75)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Compact Desktop Nav for lg (1024px - 1279px) */}
          <nav
            aria-label="Primary Navigation Compact"
            className="hidden lg:flex xl:hidden items-center gap-0.5"
          >
            {navLinks.map((link) => {
              const isRoute = link.href.startsWith("/");
              const id = link.href.replace("#", "");
              const targetHref = isRoute
                ? link.href
                : pathname === "/"
                  ? link.href
                  : `/${link.href}`;
              const isActive = isRoute
                ? pathname === link.href
                : pathname === "/" && elevated && activeSection === id;

              return (
                <Link
                  key={link.href}
                  href={targetHref}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`font-heading px-2 py-1.5 rounded-lg text-[13px] font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE047] ${
                    isActive
                      ? "text-[#FFE047] bg-white/12"
                      : elevated
                        ? "text-stone-200 hover:text-white hover:bg-white/[0.08]"
                        : "text-white/95 hover:text-[#FFE047] [text-shadow:0_1px_8px_rgba(7,20,52,0.75)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA + Mobile Menu Button */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="hidden sm:block">
              <ClashButton variant="gold" size="sm" onClick={handleRegisterClick}>
                {siteConfig.registrationOpen ? "Register Now" : "Register Soon"}
              </ClashButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className={`lg:hidden w-10 h-10 rounded-xl flex items-center justify-center text-white transition-colors cursor-pointer ${
                elevated
                  ? "bg-white/10 hover:bg-white/15 border border-white/15"
                  : "bg-[#0E2452]/40 hover:bg-[#0E2452]/60 backdrop-blur-md border border-white/25"
              }`}
            >
              {mobileOpen ? (
                <HiXMark className="w-6 h-6" />
              ) : (
                <HiBars3 className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Drawer */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-opacity duration-300 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/65 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <aside
          className={`absolute top-0 right-0 h-full w-72 max-w-[82vw] bg-[#191512] border-l border-amber-200/15 p-6 pt-24 flex flex-col justify-between shadow-2xl transition-transform duration-300 ease-out ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col gap-1 overflow-y-auto">
            {navLinks.map((link) => {
              const isRoute = link.href.startsWith("/");
              const id = link.href.replace("#", "");
              const targetHref = isRoute
                ? link.href
                : pathname === "/"
                  ? link.href
                  : `/${link.href}`;
              const isActive = isRoute
                ? pathname === link.href
                : pathname === "/" && activeSection === id;

              return (
                <Link
                  key={link.href}
                  href={targetHref}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`font-heading px-4 py-2.5 rounded-xl text-[15px] font-semibold transition-colors ${
                    isActive
                      ? "bg-white/10 text-[#FFE047]"
                      : "text-stone-200 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="pt-5 border-t border-white/10">
            <ClashButton
              variant="gold"
              size="md"
              onClick={handleRegisterClick}
              className="w-full"
            >
              {siteConfig.registrationOpen ? "Register Now" : "Register Soon"}
            </ClashButton>
            <p className="text-xs text-center text-stone-400 mt-3">
              March 2027 • NIT Jalandhar
            </p>
          </div>
        </aside>
      </div>

      <RegistrationModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}

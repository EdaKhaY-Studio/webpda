"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { buildWAUrl, WHATSAPP_MESSAGES } from "@/lib/site-config";

// Exact 4 navigation links strictly ordered: Beranda → Tentang Kami → Layanan Kami → Blog
const NAV_LINKS = [
  { label: "Beranda", href: "/" },
  { label: "Tentang Kami", href: "/tentang-kami/" },
  { label: "Layanan Kami", href: "/layanan/" },
  { label: "Blog", href: "/blog/" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Passive, lightweight single-source scroll detection (threshold 50px)
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const isScrolled = window.scrollY > 50;
          setScrolled(isScrolled);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    // Check initial scroll state
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape key handler to close mobile/tablet drawer
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
      }
    },
    [mobileOpen]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // Lock body scroll when mobile/tablet drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Automatically close menu when viewport expands to desktop (≥ 1024px)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [mobileOpen]);

  const waUrl = buildWAUrl(WHATSAPP_MESSAGES.project);

  const closeMenu = () => setMobileOpen(false);

  return (
    <>
      {/* ── 01. Morphing Navbar Container ───────────────────────────────── */}
      <header
        role="banner"
        className={`fixed left-0 right-0 z-50 w-full pointer-events-none transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          scrolled
            ? "top-2.5 sm:top-3 md:top-4"
            : "top-0"
        }`}
      >
        <div
          className={`mx-auto transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            scrolled
              ? "w-[94%] sm:w-[92%] md:w-[90%] lg:w-[88%] max-w-[1240px]"
              : "w-full max-w-[1320px] px-5 sm:px-8 md:px-10 lg:px-12"
          }`}
        >
          {/*
            Navbar Surface:
            - State A (scrollY <= 50px): Seamless full-width top header, 100% transparent background allowing the site-wide grid to flow continuously behind the navbar.
            - State B (scrollY > 50px): Morph smoothly into floating capsule (rounded-full, dark-glass, border, shadow).
            - State C (scroll back to top): Seamlessly revert to transparent full-width attached state.
            - Unified across Desktop, Tablet, and Mobile.
          */}
          <div
            className={`pointer-events-auto flex items-center justify-between mx-auto transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              scrolled
                ? "h-[68px] sm:h-[72px] lg:h-[74px] px-5 sm:px-6 md:px-7 lg:px-8 rounded-full bg-[#140D0A]/92 backdrop-blur-md border border-white/12 shadow-[0_16px_40px_rgba(0,0,0,0.7),0_0_24px_rgba(244,91,26,0.08)]"
                : "h-[68px] sm:h-[72px] lg:h-[74px] px-0 rounded-none bg-transparent border border-transparent shadow-none"
            }`}
            style={{
              fontFamily: "var(--font-nav)",
            }}
          >
            {/* Logo on Left */}
            <Link
              href="/"
              onClick={closeMenu}
              aria-label="Paham Digital Agency — Beranda"
              className="flex items-center gap-3 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F45B1A] rounded-lg group py-1"
            >
              <div className="relative flex items-center">
                <Image
                  src="/images/logo-paham-light.png"
                  alt="Paham Digital Agency"
                  width={150}
                  height={50}
                  className="h-9 sm:h-10 md:h-[40px] lg:h-[42px] w-auto object-contain transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none"
                  priority
                />
              </div>
            </Link>

            {/* Desktop Navigation Centered (≥ 1024px only) */}
            <nav
              role="navigation"
              aria-label="Navigasi Utama Desktop"
              className="hidden lg:flex items-center gap-7 xl:gap-9"
            >
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="relative text-[14px] lg:text-[15px] font-medium tracking-tight text-[#A99A90] hover:text-[#F7F1EB] transition-colors py-1 group whitespace-nowrap"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#F45B1A] transition-all duration-200 group-hover:w-full" />
                </Link>
              ))}
            </nav>

            {/* Desktop CTA on Right (≥ 1024px only) */}
            <div className="hidden lg:flex items-center">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#F45B1A] hover:bg-[#FF6A2A] text-white text-[14px] font-semibold tracking-tight px-5 sm:px-6 py-2.5 rounded-full shadow-[0_4px_16px_rgba(244,91,26,0.35)] hover:shadow-[0_6px_22px_rgba(244,91,26,0.5)] transition-all duration-200 active:scale-95 whitespace-nowrap motion-reduce:transition-none"
              >
                <span>Diskusikan Proyek</span>
                <ArrowUpRight size={16} />
              </a>
            </div>

            {/* Mobile & Tablet Hamburger Button (< 1024px) */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-dropdown-menu"
              aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              className={`lg:hidden flex flex-col items-center justify-center w-11 h-11 rounded-full border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F45B1A] motion-reduce:transition-none ${
                mobileOpen
                  ? "border-[#F45B1A]/40 bg-[#F45B1A]/10 text-[#F45B1A]"
                  : "border-white/12 bg-white/5 hover:bg-white/10 active:scale-95"
              }`}
            >
              <div className="relative w-5 h-4 flex flex-col justify-between items-center pointer-events-none">
                {/* Top Bar */}
                <span
                  className={`block h-[2px] rounded-full transition-all duration-300 transform origin-center motion-reduce:transition-none ${
                    mobileOpen
                      ? "w-5 translate-y-[7px] rotate-45 bg-[#F45B1A]"
                      : "w-5 bg-[#F7F1EB]"
                  }`}
                />
                {/* Middle Bar */}
                <span
                  className={`block h-[2px] w-5 rounded-full transition-all duration-200 motion-reduce:transition-none ${
                    mobileOpen
                      ? "opacity-0 scale-x-0 bg-[#F45B1A]"
                      : "opacity-100 bg-[#F7F1EB]"
                  }`}
                />
                {/* Bottom Bar */}
                <span
                  className={`block h-[2px] rounded-full transition-all duration-300 transform origin-center motion-reduce:transition-none ${
                    mobileOpen
                      ? "w-5 -translate-y-[7px] -rotate-45 bg-[#F45B1A]"
                      : "w-5 bg-[#F7F1EB]"
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* ── 02. Document Flow Spacer (Guarantees layout room for attached/fixed navbar on mobile & tablet) ── */}
      <div
        aria-hidden="true"
        className="w-full shrink-0 h-[68px] sm:h-[72px] md:h-[72px] lg:h-0 pointer-events-none bg-transparent"
      />

      {/* ── 03. Subtle Dimming Backdrop Overlay (< 1024px) ─────────────── */}
      <div
        aria-hidden="true"
        onClick={closeMenu}
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden transition-opacity duration-300 motion-reduce:transition-none ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* ── 04. Mobile & Tablet Drawer Panel (< 1024px) ───────────────── */}
      {/*
        Container-aligned drawer panel:
        - Uses the EXACT same outer container width and alignment as the navbar.
        - Spans from the left edge (aligned with logo) to right edge (aligned with hamburger).
        - Floats 14px below the navbar in both unscrolled and scrolled states.
      */}
      <div
        className={`fixed left-0 right-0 z-50 pointer-events-none transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          scrolled
            ? "top-[82px] sm:top-[86px] md:top-[90px]"
            : "top-[78px] sm:top-[82px] md:top-[84px]"
        }`}
      >
        <div
          className={`mx-auto transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? "w-[94%] sm:w-[92%] md:w-[90%] max-w-[1240px]"
              : "w-full max-w-[1320px] px-5 sm:px-8 md:px-10"
          }`}
        >
          <div
            id="mobile-dropdown-menu"
            role="navigation"
            aria-label="Navigasi Mobile & Tablet"
            className={`w-full rounded-[20px] sm:rounded-[24px] bg-[#140D0A]/96 bg-grid-texture backdrop-blur-xl border border-white/12 shadow-[0_24px_60px_rgba(0,0,0,0.95),0_0_35px_rgba(244,91,26,0.12)] pt-5 sm:pt-6 pb-5 sm:pb-6 px-6 sm:px-8 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] origin-top motion-reduce:transition-none pointer-events-auto ${
              mobileOpen
                ? "opacity-100 scale-100 translate-y-0"
                : "opacity-0 scale-95 -translate-y-3 pointer-events-none"
            }`}
            style={{ fontFamily: "var(--font-nav)" }}
          >
            {/* Header: NAVIGASI PAHAM DIGITAL + Menu Utama Indicator */}
            <div className="flex items-center justify-between pb-3.5 mb-2.5 border-b border-white/[0.08]">
              <span className="text-[11px] font-semibold tracking-widest uppercase text-[#A99A90]/70">
                Navigasi Paham Digital
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#F45B1A]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F45B1A] animate-pulse" />
                Menu Utama
              </span>
            </div>

            {/* Navigation Items with Clean Dividers */}
            <nav className="flex flex-col">
              {NAV_LINKS.map((item, index) => (
                <div
                  key={item.label}
                  className="border-b border-white/[0.06] last:border-b-0 transition-all duration-200"
                  style={{
                    transitionDelay: mobileOpen ? `${index * 40 + 40}ms` : "0ms",
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className="flex items-center justify-between min-h-[48px] sm:min-h-[52px] py-3 px-3.5 text-[15px] sm:text-[16px] font-medium tracking-tight text-[#F7F1EB] hover:text-[#F45B1A] hover:bg-white/[0.04] rounded-xl transition-all duration-150 active:scale-[0.99] whitespace-nowrap group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform duration-200 motion-reduce:transition-none">
                      {item.label}
                    </span>
                    <span className="text-[12px] text-[#A99A90]/50 group-hover:text-[#F45B1A] transition-colors font-mono">
                      0{index + 1}
                    </span>
                  </Link>
                </div>
              ))}
            </nav>

            {/* Bottom Primary CTA Button inside Drawer */}
            <div
              className="mt-3.5 pt-3.5 sm:mt-4 sm:pt-4 border-t border-white/10"
              style={{
                transitionDelay: mobileOpen ? "200ms" : "0ms",
              }}
            >
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="w-full flex items-center justify-center gap-2 bg-[#F45B1A] hover:bg-[#FF6A2A] text-white py-3.5 sm:py-3.5 px-6 rounded-full font-semibold text-[14px] sm:text-[15px] tracking-tight shadow-[0_6px_20px_rgba(244,91,26,0.35)] hover:shadow-[0_8px_25px_rgba(244,91,26,0.5)] transition-all active:scale-[0.98] whitespace-nowrap motion-reduce:transition-none"
              >
                <span>Diskusikan Proyek</span>
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

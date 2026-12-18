"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AccessibilityControls } from "@/components/AccessibilityControls";
import { CloseIcon, MenuIcon } from "@/components/Icons";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ORGANIZATION } from "@/data/saksham";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/programs", label: "Programs" },
  { href: "/vision", label: "Vision & Impact" },
  { href: "/get-involved", label: "Get Involved" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-white/92 backdrop-blur-xl shadow-[0_6px_24px_-12px_rgba(11,36,27,0.16)] border-b border-[var(--border-subtle)]"
          : "bg-[var(--surface)]/88 backdrop-blur-md border-b border-[var(--border-subtle)]/70"
      }`}
    >
      {/* Top tri-color accent strip inspired by SAKSHAM's orange, green, blue mark */}
      <div className="grid grid-cols-3 h-1" aria-hidden="true">
        <div className="bg-gradient-to-r from-[#d95d16] to-[#f08c2e]" />
        <div className="bg-gradient-to-r from-[#0b6e41] to-[#139058]" />
        <div className="bg-gradient-to-r from-[#026aa7] to-[#0a8fd1]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[4.5rem] items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-3.5 group min-w-0"
            onClick={() => setMobileOpen(false)}
          >
            <div className="relative h-12 w-14 shrink-0 overflow-hidden rounded-xl bg-white border border-[var(--border-subtle)] p-0.5 shadow-xs transition-transform duration-300 group-hover:scale-[1.04]">
              <Image
                src={ORGANIZATION.logos.karnataka}
                alt="SAKSHAM Karnataka official logo"
                fill
                sizes="56px"
                className="object-contain"
                priority
              />
            </div>
            <div className="min-w-0">
              <span className="block text-base sm:text-lg font-extrabold tracking-tight text-slate-950 leading-tight group-hover:text-[#0b6e41] transition-colors">
                SAKSHAM
              </span>
              <span className="block text-[11px] sm:text-xs font-medium text-slate-600 truncate">
                Karnataka · Empowerment of Specially Abled
              </span>
            </div>
          </Link>

          <nav
            className="hidden md:flex items-center gap-1 rounded-full bg-[var(--surface-muted)]/75 p-1 border border-[var(--border-subtle)]/80"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                    active
                      ? "bg-white text-[#0b6e41] shadow-[0_2px_8px_rgba(11,36,27,0.08)]"
                      : "text-slate-700 hover:text-slate-950 hover:bg-white/60"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <AccessibilityControls />
            <Link
              href="/get-involved"
              className="btn-primary-saffron inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-bold text-white"
            >
              Join Seva
            </Link>
          </div>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded-xl p-2 text-slate-800 border border-[var(--border-subtle)] bg-white hover:bg-slate-50 cursor-pointer"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {mobileOpen && (
          <div
            id="mobile-nav"
            className="md:hidden border-t border-[var(--border-subtle)] py-4 space-y-3"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      active
                        ? "bg-[#e7f6ee] text-[#0b6e41]"
                        : "text-slate-800 hover:bg-slate-100"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
            <div className="flex items-center justify-between pt-3 border-t border-[var(--border-subtle)]">
              <AccessibilityControls />
              <Link
                href="/get-involved"
                onClick={() => setMobileOpen(false)}
                className="btn-primary-saffron inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-bold text-white"
              >
                Join Seva
              </Link>
            </div>
          </div>
        )}
      </div>
      <ScrollProgress />
    </header>
  );
}

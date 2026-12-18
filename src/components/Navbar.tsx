"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AccessibilityControls } from "@/components/AccessibilityControls";
import { CloseIcon, MenuIcon } from "@/components/Icons";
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

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--surface)]/95 backdrop-blur">
      {/* Top tri-color accent strip inspired by SAKSHAM's orange, green, blue mark */}
      <div className="grid grid-cols-3 h-1.5" aria-hidden="true">
        <div className="bg-[#e86f1a]" />
        <div className="bg-[#0b6e41]" />
        <div className="bg-[#0277bd]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-3 group min-w-0"
            onClick={() => setMobileOpen(false)}
          >
            <div className="relative h-12 w-14 shrink-0 overflow-hidden rounded-lg bg-white border border-[var(--border-subtle)] p-0.5">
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
              <span className="block text-base sm:text-lg font-extrabold tracking-tight text-slate-900 leading-tight group-hover:text-[#0b6e41] transition-colors">
                SAKSHAM
              </span>
              <span className="block text-[11px] sm:text-xs font-medium text-slate-600 truncate">
                Karnataka · Empowerment of Specially Abled
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    active
                      ? "bg-[#e8f6ee] text-[#0b6e41]"
                      : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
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
              className="inline-flex items-center justify-center rounded-full bg-[#d95d16] px-4 py-2 text-sm font-bold text-white shadow-sm hover:bg-[#b84c0e] transition-colors"
            >
              Join Seva
            </Link>
          </div>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-800 border border-[var(--border-subtle)] hover:bg-slate-100 cursor-pointer"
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
                    className={`px-3 py-2.5 rounded-lg text-sm font-semibold ${
                      active
                        ? "bg-[#e8f6ee] text-[#0b6e41]"
                        : "text-slate-800 hover:bg-slate-100"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
            <div className="flex items-center justify-between pt-2 border-t border-[var(--border-subtle)]">
              <AccessibilityControls />
              <Link
                href="/get-involved"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-full bg-[#d95d16] px-4 py-2 text-sm font-bold text-white"
              >
                Join Seva
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

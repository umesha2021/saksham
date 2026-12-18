"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/Icons";
import {
  PROGRAM_CATEGORIES,
  PROGRAMS,
  type ProgramCategory,
  type SakshamProgram,
} from "@/data/saksham";

const ACCENT_STYLES: Record<
  SakshamProgram["accentColor"],
  { badge: string; border: string; bullet: string; topBar: string; cta: string }
> = {
  saffron: {
    badge: "bg-white/95 text-[#b4470b] border-[#f8cfa9]",
    border: "hover:border-[#d95d16]/70",
    bullet: "text-[#d95d16]",
    topBar: "from-[#e7691d] to-[#f5b73b]",
    cta: "text-[#b4470b] hover:text-[#8e3606]",
  },
  emerald: {
    badge: "bg-white/95 text-[#0b6e41] border-[#b7e4c7]",
    border: "hover:border-[#0b6e41]/70",
    bullet: "text-[#0b6e41]",
    topBar: "from-[#0b6e41] to-[#17a362]",
    cta: "text-[#0b6e41] hover:text-[#084f2f]",
  },
  sky: {
    badge: "bg-white/95 text-[#025a8c] border-[#bae0f7]",
    border: "hover:border-[#026aa7]/70",
    bullet: "text-[#026aa7]",
    topBar: "from-[#026aa7] to-[#1498db]",
    cta: "text-[#025a8c] hover:text-[#014266]",
  },
};

export function ProgramsExplorer({ limit }: { limit?: number }) {
  const [selectedCategory, setSelectedCategory] = useState<"all" | ProgramCategory>("all");

  const filtered =
    selectedCategory === "all"
      ? PROGRAMS
      : PROGRAMS.filter((item) => item.category === selectedCategory);

  const visiblePrograms = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div className="space-y-9">
      {/* Category Filter */}
      <div
        className="inline-flex flex-wrap items-center gap-2 rounded-2xl bg-[var(--surface-muted)]/70 p-2 border border-[var(--border-subtle)]/90"
        role="tablist"
        aria-label="Filter SAKSHAM programs by focus area"
      >
        {PROGRAM_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category.id;
          const count =
            category.id === "all"
              ? PROGRAMS.length
              : PROGRAMS.filter((item) => item.category === category.id).length;

          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(category.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-[#0b6e41] text-white shadow-[0_6px_16px_-6px_rgba(11,110,65,0.55)]"
                  : "bg-white/75 text-slate-700 hover:bg-white hover:text-[#0b6e41]"
              }`}
            >
              <span>{category.label}</span>
              <span
                className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-[var(--surface-muted)] text-slate-600"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Program Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
        {visiblePrograms.map((program) => {
          const style = ACCENT_STYLES[program.accentColor];
          return (
            <article
              key={program.slug}
              className={`card-elevated group flex flex-col overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface)] ${style.border}`}
            >
              <div className={`h-1 w-full bg-gradient-to-r ${style.topBar}`} aria-hidden="true" />

              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <Image
                  src={program.image}
                  alt={program.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <span
                  className={`absolute top-3.5 left-3.5 inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold shadow-xs backdrop-blur-md ${style.badge}`}
                >
                  {program.categoryLabel}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-slate-500">
                  {program.slideTag}
                </p>
                <h3 className="mt-1.5 text-xl font-extrabold text-slate-950 tracking-tight">
                  {program.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-slate-700">
                  {program.subtitle}
                </p>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {program.summary}
                </p>

                <ul className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                  {program.highlights.slice(0, 3).map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                    >
                      <CheckCircleIcon
                        className={`w-4 h-4 shrink-0 mt-0.5 ${style.bullet}`}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5 flex items-center justify-between">
                  <Link
                    href={`/programs/${program.slug}`}
                    className={`inline-flex items-center gap-1.5 text-sm font-bold transition-all group-hover:gap-2.5 ${style.cta}`}
                  >
                    <span>Explore {program.title}</span>
                    <ArrowRightIcon className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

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
  { badge: string; border: string; bullet: string }
> = {
  saffron: {
    badge: "bg-[#fff2e8] text-[#b84c0e] border-[#f8cfa9]",
    border: "hover:border-[#d95d16]",
    bullet: "text-[#d95d16]",
  },
  emerald: {
    badge: "bg-[#e8f6ee] text-[#0b6e41] border-[#b7e4c7]",
    border: "hover:border-[#0b6e41]",
    bullet: "text-[#0b6e41]",
  },
  sky: {
    badge: "bg-[#e8f4fc] text-[#025a8c] border-[#bae0f7]",
    border: "hover:border-[#026aa7]",
    bullet: "text-[#026aa7]",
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
    <div className="space-y-8">
      {/* Category Filter */}
      <div
        className="flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Filter SAKSHAM programs by focus area"
      >
        {PROGRAM_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all cursor-pointer ${
                isActive
                  ? "bg-[#0b6e41] text-white border-[#0b6e41] shadow-sm"
                  : "bg-[var(--surface)] text-slate-700 border-[var(--border-subtle)] hover:border-[#0b6e41] hover:text-[#0b6e41]"
              }`}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      {/* Program Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visiblePrograms.map((program) => {
          const style = ACCENT_STYLES[program.accentColor];
          return (
            <article
              key={program.slug}
              className={`group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] shadow-sm transition-all hover:shadow-md ${style.border}`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <Image
                  src={program.image}
                  alt={program.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span
                  className={`absolute top-3 left-3 inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold backdrop-blur-sm ${style.badge}`}
                >
                  {program.categoryLabel}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {program.slideTag}
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-slate-900">
                  {program.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-slate-700">
                  {program.subtitle}
                </p>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {program.summary}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-[var(--border-subtle)] pt-4">
                  {program.highlights.slice(0, 3).map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                    >
                      <CheckCircleIcon
                        className={`w-4 h-4 shrink-0 mt-0.5 ${style.bullet}`}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-2 flex items-center justify-between">
                  <Link
                    href={`/programs/${program.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0b6e41] hover:text-[#085130] group-hover:gap-2.5 transition-all"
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

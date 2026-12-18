import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";
import { ProgramsExplorer } from "@/components/ProgramsExplorer";
import { ORGANIZATION } from "@/data/saksham";

export const metadata: Metadata = {
  title: "Programs & Seva Initiatives",
  description: `Explore all empowerment programs of ${ORGANIZATION.fullName}: Vidya SAKSHAM, Jnana SAKSHAM, JEEVA Project, Aids & Appliances, CHETHANA, Krida SAKSHAM, Kala SAKSHAM, Seva Champions, Divyanga Seva Kendra, and Drishti Initiative.`,
};

export default function ProgramsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--border-subtle)] pb-8">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#d95d16]">
            {ORGANIZATION.shortName} · Programs Directory
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950">
            Empowerment Across Every Stage of Life
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Filter by education, healthcare, para-sports &amp; culture, or
            community support to discover how SAKSHAM serves Divyang individuals
            and families.
          </p>
        </div>

        <Link
          href="/get-involved"
          className="inline-flex items-center gap-2 rounded-full bg-[#0b6e41] px-5 py-3 text-sm font-bold text-white hover:bg-[#085130] transition-colors shrink-0"
        >
          <span>Request Support / Partner</span>
          <ArrowRightIcon className="w-4 h-4" />
        </Link>
      </div>

      <ProgramsExplorer />
    </div>
  );
}

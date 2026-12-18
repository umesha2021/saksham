import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CertificateModal } from "@/components/CertificateModal";
import { ArrowRightIcon, AwardIcon, CheckCircleIcon, EyeIcon } from "@/components/Icons";
import { FUTURE_PROGRAMS, NETHRA_KUMBHA, ORGANIZATION } from "@/data/saksham";

export const metadata: Metadata = {
  title: "Vision, Awards & World Record Impact",
  description:
    "Discover SAKSHAM's Nethra Kumbha Guinness & Limca World Record eye screening impact, Government of Karnataka Best NGO of 2022 recognition, and 6 Future Programs.",
};

export default function VisionPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Header */}
      <div className="max-w-3xl space-y-3 border-b border-[var(--border-subtle)] pb-8">
        <p className="text-xs font-extrabold uppercase tracking-widest text-[#026aa7]">
          Impact · Recognition · Future Roadmap
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950">
          World Record Service &amp; Future Vision
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
          From screening 5 lakh people in Nethra Kumbha to being honored as
          Karnataka&apos;s Best NGO of 2022, SAKSHAM is building lasting
          institutions across every district headquarters.
        </p>
      </div>

      {/* Nethra Kumbha Deep Dive */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#fff2e8] border border-[#f8cfa9] px-3.5 py-1 text-xs font-bold text-[#b84c0e]">
            <EyeIcon className="w-4 h-4" />
            <span>Drishti Initiative</span>
          </div>
          <h2 className="text-3xl font-extrabold text-slate-950">
            {NETHRA_KUMBHA.title} — {NETHRA_KUMBHA.subtitle}
          </h2>
          <div className="space-y-3">
            {NETHRA_KUMBHA.highlights.map((h) => (
              <div
                key={h.heading}
                className="rounded-2xl border border-[var(--border-subtle)] bg-white p-4"
              >
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0b6e41]">
                  {h.heading}
                </h3>
                <p className="mt-1 text-sm sm:text-base text-slate-700 leading-relaxed">
                  {h.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2 relative aspect-[16/10] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white shadow-sm">
            <Image
              src={NETHRA_KUMBHA.campaignImage}
              alt="SAKSHAM Drishti Initiative Netra Jatra eye camp"
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover"
            />
          </div>
          <div className="sm:col-span-2 flex items-center gap-4 rounded-2xl border border-[var(--border-subtle)] bg-white p-4">
            <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-xl bg-amber-50">
              <Image
                src={NETHRA_KUMBHA.emblem}
                alt="Netra Kumbh 2025 Prayagraj emblem"
                fill
                sizes="112px"
                className="object-contain"
              />
            </div>
            <div className="space-y-1.5">
              <p className="text-sm font-extrabold text-slate-900">
                Active Drishti Campaigns
              </p>
              <ul className="space-y-1">
                {NETHRA_KUMBHA.drishtiDrives.map((d) => (
                  <li
                    key={d}
                    className="flex items-center gap-2 text-xs sm:text-sm text-slate-700"
                  >
                    <CheckCircleIcon className="w-3.5 h-3.5 text-[#026aa7] shrink-0" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Award Section */}
      <section className="rounded-3xl bg-[#10241c] p-6 sm:p-10 text-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/20 border border-amber-300/40 px-3.5 py-1 text-xs font-bold text-amber-200">
              <AwardIcon className="w-4 h-4 text-amber-300" />
              <span>Government of Karnataka Honor</span>
            </div>
            <h2 className="text-3xl font-extrabold">
              {ORGANIZATION.award.title} — {ORGANIZATION.award.awardedTo}
            </h2>
            <p className="text-emerald-100 leading-relaxed">
              Conferred by the {ORGANIZATION.award.conferredBy} on{" "}
              {ORGANIZATION.award.occasion} ({ORGANIZATION.award.date}) at{" "}
              {ORGANIZATION.award.location}.
            </p>
          </div>
          <div className="lg:col-span-5 max-w-xs mx-auto w-full">
            <CertificateModal />
          </div>
        </div>
      </section>

      {/* 6 Future Programs */}
      <section id="future-programs" className="space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#d95d16]">
            Future Programs
          </p>
          <h2 className="text-3xl font-extrabold text-slate-950">
            Six Pillars of Upcoming Expansion
          </h2>
          <p className="text-slate-600">
            Planned infrastructure and empowerment hubs across Bengaluru and all
            district headquarters.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FUTURE_PROGRAMS.map((item) => (
            <div
              key={item.number}
              className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 space-y-3 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-2xl font-extrabold text-[#d95d16]">
                  {item.number}
                </span>
                <span className="rounded-full bg-[#e8f6ee] px-3 py-1 text-xs font-bold text-[#0b6e41]">
                  {item.focus}
                </span>
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
              <p className="pt-2 border-t border-[var(--border-subtle)] text-xs font-bold text-slate-500">
                Location: {item.location}
              </p>
            </div>
          ))}
        </div>

        <div className="pt-4">
          <Link
            href="/get-involved"
            className="inline-flex items-center gap-2 rounded-full bg-[#0b6e41] px-6 py-3 text-sm font-bold text-white hover:bg-[#085130] transition-colors"
          >
            <span>Collaborate on Future Programs</span>
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

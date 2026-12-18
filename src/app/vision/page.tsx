import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CertificateModal } from "@/components/CertificateModal";
import { ArrowRightIcon, AwardIcon, CheckCircleIcon, EyeIcon } from "@/components/Icons";
import { ScrollReveal } from "@/components/ScrollReveal";
import { FUTURE_PROGRAMS, NETHRA_KUMBHA, ORGANIZATION } from "@/data/saksham";

export const metadata: Metadata = {
  title: "Vision, Awards & World Record Impact",
  description:
    "Discover SAKSHAM's Nethra Kumbha Guinness & Limca World Record eye screening impact, Government of Karnataka Best NGO of 2022 recognition, and 6 Future Programs.",
};

export default function VisionPage() {
  return (
    <div>
      {/* Header */}
      <section className="border-b border-[var(--border-subtle)] bg-page-header">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="max-w-3xl space-y-3 animate-fade-up">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#026aa7]">
              Impact · Recognition · Future Roadmap
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950 leading-tight">
              World Record Service &amp;{" "}
              <span className="font-display italic font-semibold text-[#026aa7]">
                Future Vision
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              From screening 5 lakh people in Nethra Kumbha to being honored as
              Karnataka&apos;s Best NGO of 2022, SAKSHAM is building lasting
              institutions across every district headquarters.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-20">
        {/* Nethra Kumbha Deep Dive */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <ScrollReveal className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#fff1e6] border border-[#f8cfa9] px-4 py-1.5 text-xs font-bold text-[#b4470b]">
              <EyeIcon className="w-4 h-4" />
              <span>Drishti Initiative</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 leading-tight">
              {NETHRA_KUMBHA.title} —{" "}
              <span className="font-display italic font-semibold text-[#026aa7]">
                {NETHRA_KUMBHA.subtitle}
              </span>
            </h2>
            <div className="space-y-3">
              {NETHRA_KUMBHA.highlights.map((h) => (
                <div
                  key={h.heading}
                  className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white p-5 shadow-[var(--shadow-soft)]"
                >
                  <div
                    className="absolute left-0 top-4 bottom-4 w-1 rounded-r-full bg-[#026aa7]"
                    aria-hidden="true"
                  />
                  <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#0b6e41]">
                    {h.heading}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base text-slate-700 leading-relaxed">
                    {h.body}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4" delayMs={100}>
            <div className="group sm:col-span-2 relative aspect-[16/10] overflow-hidden rounded-3xl border border-white bg-white shadow-[var(--shadow-lift)] ring-1 ring-slate-900/5">
              <Image
                src={NETHRA_KUMBHA.campaignImage}
                alt="SAKSHAM Drishti Initiative Netra Jatra eye camp"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="sm:col-span-2 flex items-center gap-4 rounded-3xl border border-[var(--border-subtle)] bg-white p-5 shadow-[var(--shadow-soft)]">
              <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-2xl bg-amber-50 border border-amber-200/60 p-1">
                <Image
                  src={NETHRA_KUMBHA.emblem}
                  alt="Netra Kumbh 2025 Prayagraj emblem"
                  fill
                  sizes="112px"
                  className="object-contain"
                />
              </div>
              <div className="space-y-1.5">
                <p className="text-sm font-extrabold text-slate-950">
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
          </ScrollReveal>
        </section>

        {/* Award Section */}
        <ScrollReveal>
          <section className="rounded-[2rem] bg-pine-grain p-7 sm:p-11 lg:p-14 text-white shadow-[var(--shadow-lift)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/15 border border-amber-300/40 px-4 py-1.5 text-xs font-bold text-amber-200">
                  <AwardIcon className="w-4 h-4 text-amber-300" />
                  <span>Government of Karnataka Honor</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight">
                  {ORGANIZATION.award.title} — {ORGANIZATION.award.awardedTo}
                </h2>
                <p className="text-emerald-100/90 leading-relaxed text-base sm:text-lg">
                  Conferred by the {ORGANIZATION.award.conferredBy} on{" "}
                  {ORGANIZATION.award.occasion} ({ORGANIZATION.award.date}) at{" "}
                  {ORGANIZATION.award.location}.
                </p>
              </div>
              <div className="lg:col-span-5 max-w-xs mx-auto w-full">
                <div className="gold-shimmer-ring rounded-[1.65rem] p-[2.5px] shadow-2xl">
                  <div className="rounded-[1.5rem] bg-[#10291f] p-2">
                    <CertificateModal />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* 6 Future Programs */}
        <section id="future-programs" className="space-y-9">
          <ScrollReveal>
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#d95d16]">
                Future Programs
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950">
                Six Pillars of Upcoming Expansion
              </h2>
              <p className="text-slate-600">
                Planned infrastructure and empowerment hubs across Bengaluru and all
                district headquarters.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FUTURE_PROGRAMS.map((item, idx) => (
              <ScrollReveal key={item.number} delayMs={(idx % 3) * 70}>
                <div className="card-elevated h-full rounded-2xl border border-[var(--border-subtle)] bg-white p-6 space-y-3 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#fff1e6] to-[#fde2cc] font-mono text-base font-extrabold text-[#b4470b] border border-[#f8cfa9]">
                        {item.number}
                      </span>
                      <span className="rounded-full bg-[#e7f6ee] border border-[#b7e4c7] px-3 py-1 text-xs font-bold text-[#0b6e41]">
                        {item.focus}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-950">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <p className="pt-3 border-t border-[var(--border-subtle)] text-xs font-bold text-slate-500">
                    Location: <span className="text-slate-700">{item.location}</span>
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="pt-4">
            <Link
              href="/get-involved"
              className="btn-primary-emerald inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white"
            >
              <span>Collaborate on Future Programs</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

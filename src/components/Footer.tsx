import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, AwardIcon, MapPinIcon } from "@/components/Icons";
import { ORGANIZATION, PROGRAMS } from "@/data/saksham";

export function Footer() {
  return (
    <footer className="relative bg-pine-grain text-slate-100 overflow-hidden">
      {/* Subtle top tri-color accent */}
      <div className="grid grid-cols-3 h-1" aria-hidden="true">
        <div className="bg-gradient-to-r from-[#d95d16] to-[#f08c2e]" />
        <div className="bg-gradient-to-r from-[#0b6e41] to-[#17a362]" />
        <div className="bg-gradient-to-r from-[#026aa7] to-[#1498db]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative h-14 w-16 rounded-2xl bg-white p-1.5 shadow-lg overflow-hidden">
                <Image
                  src={ORGANIZATION.logos.karnataka}
                  alt="SAKSHAM Karnataka logo"
                  fill
                  sizes="64px"
                  className="object-contain"
                />
              </div>
              <div className="relative h-14 w-24 rounded-2xl bg-white p-1.5 shadow-lg overflow-hidden">
                <Image
                  src={ORGANIZATION.logos.national}
                  alt="SAKSHAM National logo"
                  fill
                  sizes="96px"
                  className="object-contain"
                />
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xl font-extrabold tracking-tight text-white">
                {ORGANIZATION.shortName}
              </p>
              <p className="text-sm text-emerald-200/90 font-medium">
                {ORGANIZATION.fullName}
              </p>
              <p className="pt-1 text-sm text-slate-300 max-w-xl leading-relaxed">
                {ORGANIZATION.tagline}. Guided by the motto{" "}
                <span className="font-display italic text-amber-300 text-base">
                  &ldquo;{ORGANIZATION.motto}&rdquo;
                </span>{" "}
                <span className="text-slate-400">({ORGANIZATION.sanskritMotto})</span>.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full bg-white/8 border border-amber-300/25 px-4 py-2 text-xs font-semibold text-amber-100 backdrop-blur-sm">
              <AwardIcon className="w-4 h-4 text-amber-300 shrink-0" />
              <span>
                {ORGANIZATION.award.title} — {ORGANIZATION.award.conferredBy}
              </span>
            </div>
          </div>

          {/* Core Programs */}
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-amber-300 mb-4">
              Core Programs
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {PROGRAMS.slice(0, 6).map((program) => (
                <li key={program.slug}>
                  <Link
                    href={`/programs/${program.slug}`}
                    className="hover:text-white transition-colors inline-flex items-center gap-1.5 group"
                  >
                    <span className="h-1 w-1 rounded-full bg-emerald-400/70 group-hover:bg-amber-300 transition-colors" />
                    <span className="group-hover:translate-x-0.5 transition-transform">
                      {program.title}
                    </span>
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/programs"
                  className="inline-flex items-center gap-1.5 font-bold text-amber-300 hover:text-amber-200 transition-colors"
                >
                  <span>View all 10 programs</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect & Vision */}
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-amber-300 mb-4">
              Explore &amp; Connect
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/vision" className="hover:text-white transition-colors">
                  Nethra Kumbha World Record
                </Link>
              </li>
              <li>
                <Link
                  href="/vision#future-programs"
                  className="hover:text-white transition-colors"
                >
                  Future Programs Roadmap
                </Link>
              </li>
              <li>
                <Link
                  href="/programs/divyanga-seva-kendra"
                  className="hover:text-white transition-colors"
                >
                  Divyanga Seva Kendra
                </Link>
              </li>
              <li>
                <Link
                  href="/get-involved"
                  className="hover:text-white transition-colors"
                >
                  Join Seva Champions / CSR
                </Link>
              </li>
            </ul>

            <div className="mt-6 rounded-2xl bg-white/[0.06] border border-white/10 p-4 text-xs text-slate-300 space-y-1.5 backdrop-blur-sm">
              <p className="font-bold text-white flex items-center gap-1.5">
                <MapPinIcon className="w-3.5 h-3.5 text-amber-300" />
                Karnataka Presence
              </p>
              <p className="leading-relaxed text-slate-300/90">
                {ORGANIZATION.award.location}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 {ORGANIZATION.fullName}. All rights reserved.</p>
          <p className="text-emerald-200/70">
            Dedicated to an inclusive, barrier-free society for every Divyang.
          </p>
        </div>
      </div>
    </footer>
  );
}

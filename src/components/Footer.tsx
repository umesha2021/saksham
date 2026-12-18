import Image from "next/image";
import Link from "next/link";
import { AwardIcon, MapPinIcon } from "@/components/Icons";
import { ORGANIZATION, PROGRAMS } from "@/data/saksham";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[#10241c] text-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative h-14 w-16 rounded-xl bg-white p-1 overflow-hidden">
                <Image
                  src={ORGANIZATION.logos.karnataka}
                  alt="SAKSHAM Karnataka logo"
                  fill
                  sizes="64px"
                  className="object-contain"
                />
              </div>
              <div className="relative h-14 w-22 rounded-xl bg-white p-1 overflow-hidden">
                <Image
                  src={ORGANIZATION.logos.national}
                  alt="SAKSHAM National logo"
                  fill
                  sizes="88px"
                  className="object-contain"
                />
              </div>
            </div>

            <div>
              <p className="text-lg font-extrabold text-white">
                {ORGANIZATION.shortName}
              </p>
              <p className="text-sm text-emerald-200 font-medium">
                {ORGANIZATION.fullName}
              </p>
              <p className="mt-2 text-sm text-slate-300 max-w-xl leading-relaxed">
                {ORGANIZATION.tagline}. Guided by the motto{" "}
                <span className="font-semibold text-amber-300">
                  &ldquo;{ORGANIZATION.motto}&rdquo;
                </span>{" "}
                ({ORGANIZATION.sanskritMotto}).
              </p>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-900/70 border border-emerald-700/60 px-3.5 py-1.5 text-xs font-semibold text-emerald-100">
              <AwardIcon className="w-4 h-4 text-amber-300" />
              <span>
                {ORGANIZATION.award.title} — {ORGANIZATION.award.conferredBy}
              </span>
            </div>
          </div>

          {/* Core Programs */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-amber-300 mb-4">
              Core Programs
            </h2>
            <ul className="space-y-2 text-sm text-slate-300">
              {PROGRAMS.slice(0, 6).map((program) => (
                <li key={program.slug}>
                  <Link
                    href={`/programs/${program.slug}`}
                    className="hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    {program.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/programs"
                  className="font-semibold text-amber-300 hover:text-amber-200"
                >
                  View all 10 programs →
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect & Vision */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-amber-300 mb-4">
              Explore &amp; Connect
            </h2>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <Link href="/vision" className="hover:text-white hover:underline underline-offset-4">
                  Nethra Kumbha World Record
                </Link>
              </li>
              <li>
                <Link href="/vision#future-programs" className="hover:text-white hover:underline underline-offset-4">
                  Future Programs Roadmap
                </Link>
              </li>
              <li>
                <Link href="/programs/divyanga-seva-kendra" className="hover:text-white hover:underline underline-offset-4">
                  Divyanga Seva Kendra
                </Link>
              </li>
              <li>
                <Link href="/get-involved" className="hover:text-white hover:underline underline-offset-4">
                  Join Seva Champions / CSR
                </Link>
              </li>
            </ul>

            <div className="mt-6 rounded-xl bg-white/5 border border-white/10 p-3.5 text-xs text-slate-300 space-y-1">
              <p className="font-semibold text-white flex items-center gap-1.5">
                <MapPinIcon className="w-3.5 h-3.5 text-amber-300" />
                Karnataka Presence
              </p>
              <p>{ORGANIZATION.award.location}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © 2026 {ORGANIZATION.fullName}. All rights reserved.
          </p>
          <p>
            Dedicated to an inclusive, barrier-free society for every Divyang.
          </p>
        </div>
      </div>
    </footer>
  );
}

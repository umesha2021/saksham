import Image from "next/image";
import Link from "next/link";
import { CertificateModal } from "@/components/CertificateModal";
import {
  ArrowRightIcon,
  AwardIcon,
  CheckCircleIcon,
  EyeIcon,
  HeartHandIcon,
} from "@/components/Icons";
import { ProgramsExplorer } from "@/components/ProgramsExplorer";
import {
  FUTURE_PROGRAMS,
  IMPACT_STATS,
  NETHRA_KUMBHA,
  ORGANIZATION,
} from "@/data/saksham";

const SEVA_PILLARS = [
  {
    title: "Youth Volunteerism",
    detail:
      "Mobilizing students and young professionals across Karnataka to stand alongside Divyang peers.",
  },
  {
    title: "Social Leadership",
    detail:
      "Building empathetic community organizers trained to lead camps, events, and local outreach.",
  },
  {
    title: "Community Service",
    detail:
      "Hands-on support across health camps, blood drives, kit distribution, and Seva Kendras.",
  },
  {
    title: "Disability Awareness Programs",
    detail:
      "Public walks, eye-donation fortnights, and inclusive community dialogues for dignity and respect.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-gradient-to-br from-[#faf8f4] via-[#fff7ef] to-[#eef8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#b7e4c7] bg-[#e8f6ee] px-4 py-1.5 text-xs sm:text-sm font-bold text-[#0b6e41]">
                <AwardIcon className="w-4 h-4 text-[#d95d16]" />
                <span>Best NGO of 2022 · Conferred by Government of Karnataka</span>
              </div>

              <div className="space-y-3">
                <p className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#d95d16]">
                  {ORGANIZATION.fullName}
                </p>
                <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-slate-950 leading-[1.1]">
                  Empowering Every{" "}
                  <span className="text-[#0b6e41]">Divyang</span> with Dignity,
                  Skill &amp; Opportunity
                </h1>
                <p className="text-lg sm:text-xl text-slate-700 leading-relaxed max-w-2xl">
                  {ORGANIZATION.tagline}. Serving across education, healthcare,
                  assistive mobility, para-sports, culture, and world-record
                  vision care.
                </p>
              </div>

              <blockquote className="rounded-2xl border-l-4 border-[#d95d16] bg-white/90 px-5 py-4 shadow-sm max-w-xl">
                <p className="text-base sm:text-lg font-bold text-slate-900 italic">
                  &ldquo;{ORGANIZATION.motto}&rdquo;
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-600">
                  {ORGANIZATION.sanskritMotto} — {ORGANIZATION.sanskritMottoMeaning}
                </p>
              </blockquote>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/programs"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0b6e41] px-6 py-3.5 text-sm sm:text-base font-bold text-white shadow-sm hover:bg-[#085130] transition-colors"
                >
                  <span>Explore All Programs</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
                <Link
                  href="/get-involved"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#d95d16] bg-white px-6 py-3 text-sm sm:text-base font-bold text-[#b84c0e] hover:bg-[#fff2e8] transition-colors"
                >
                  <HeartHandIcon className="w-4 h-4" />
                  <span>Join Seva Champions</span>
                </Link>
              </div>
            </div>

            {/* Hero Visual Mosaic using real PPTX photos */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-3.5">
                <div className="col-span-2 relative aspect-[16/10] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white shadow-md">
                  <Image
                    src="/images/saksham/vidya-saksham.png"
                    alt="Vidya SAKSHAM scholarship recipients with SAKSHAM Karnataka leaders"
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                      Vidya SAKSHAM
                    </p>
                    <p className="text-sm font-bold text-white">
                      Supporting Divyang students in higher education
                    </p>
                  </div>
                </div>

                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white shadow-sm">
                  <Image
                    src="/images/saksham/krida-saksham.png"
                    alt="Krida SAKSHAM state chess tournament for Divyang players"
                    fill
                    sizes="(max-width: 1024px) 50vw, 240px"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-2.5">
                    <p className="text-xs font-bold text-white">Krida SAKSHAM</p>
                  </div>
                </div>

                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white shadow-sm">
                  <Image
                    src="/images/saksham/aids-appliances.png"
                    alt="SAKSHAM wheelchair and assistive appliance distribution"
                    fill
                    sizes="(max-width: 1024px) 50vw, 240px"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-2.5">
                    <p className="text-xs font-bold text-white">Aids &amp; Mobility</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT STATS BANNER */}
      <section
        aria-label="Impact highlights"
        className="bg-[#0f2920] text-white border-b border-emerald-900"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {IMPACT_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-white/5 border border-white/10 p-5"
              >
                <p className="text-2xl sm:text-3xl font-extrabold text-amber-300">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-bold text-white">{stat.label}</p>
                <p className="mt-1 text-xs text-emerald-100/80 leading-relaxed">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CORE PROGRAMS EXPLORER */}
      <section id="programs" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#d95d16]">
              Holistic Empowerment
            </p>
            <h2 className="mt-1.5 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
              Our Programs &amp; Seva Initiatives
            </h2>
            <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
              From school kits and Braille books to higher-education scholarships,
              medical aid, para-sports, cultural festivals, and one-stop service
              centers.
            </p>
          </div>
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#0b6e41] hover:underline underline-offset-4 shrink-0"
          >
            <span>Open Full Programs Directory</span>
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>

        <ProgramsExplorer />
      </section>

      {/* NETHRA KUMBHA & DRISHTI INITIATIVE */}
      <section className="border-y border-[var(--border-subtle)] bg-gradient-to-br from-[#fff9f2] via-white to-[#edf7fc]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#fff2e8] border border-[#f8cfa9] px-3.5 py-1 text-xs font-bold text-[#b84c0e]">
                <EyeIcon className="w-4 h-4" />
                <span>Drishti Initiative · Breaking World Records</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
                {NETHRA_KUMBHA.title}:{" "}
                <span className="text-[#026aa7]">
                  Guinness &amp; Limca World Records
                </span>
              </h2>

              <div className="space-y-4">
                {NETHRA_KUMBHA.highlights.map((item) => (
                  <div
                    key={item.heading}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-white p-4 sm:p-5 shadow-xs"
                  >
                    <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#0b6e41]">
                      {item.heading}
                    </h3>
                    <p className="mt-1 text-sm sm:text-base text-slate-700 leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                  Drishti Campaign Pillars
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {NETHRA_KUMBHA.drishtiDrives.map((drive) => (
                    <div
                      key={drive}
                      className="flex items-start gap-2 text-sm font-medium text-slate-800"
                    >
                      <CheckCircleIcon className="w-4 h-4 text-[#026aa7] shrink-0 mt-0.5" />
                      <span>{drive}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white shadow-md">
                <Image
                  src={NETHRA_KUMBHA.campaignImage}
                  alt="SAKSHAM Netra Jatra free eye testing and spectacle distribution camp"
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center gap-4 rounded-2xl border border-[var(--border-subtle)] bg-white p-4 shadow-sm">
                <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-amber-50">
                  <Image
                    src={NETHRA_KUMBHA.emblem}
                    alt="Netra Kumbh emblem: Pashyem Sharadah Shatam"
                    fill
                    sizes="96px"
                    className="object-contain"
                  />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-slate-900">
                    &ldquo;|| Pashyem Sharadah Shatam ||&rdquo;
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600">
                    Supported by SAKSHAM Karnataka Dakshin Pranth with 25
                    deputed volunteers alongside Netra Jatra and rural eye camps.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BEST NGO OF 2022 AWARD SPOTLIGHT */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="rounded-3xl bg-gradient-to-br from-[#10241c] via-[#133528] to-[#0a3142] p-6 sm:p-10 lg:p-12 text-white shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/20 border border-amber-300/40 px-4 py-1.5 text-xs font-bold text-amber-200">
                <AwardIcon className="w-4 h-4 text-amber-300" />
                <span>State Recognition</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                {ORGANIZATION.award.title}
              </h2>
              <p className="text-base sm:text-lg text-emerald-100 leading-relaxed">
                Awarded to{" "}
                <span className="font-bold text-white">
                  {ORGANIZATION.award.awardedTo}
                </span>{" "}
                and conferred by the{" "}
                <span className="font-bold text-amber-300">
                  {ORGANIZATION.award.conferredBy}
                </span>{" "}
                in recognition of dedicated service and special achievements in
                the empowerment of persons with disabilities.
              </p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl bg-white/10 border border-white/15 p-4">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-emerald-200">
                    Occasion
                  </dt>
                  <dd className="mt-1 text-base font-bold text-white">
                    {ORGANIZATION.award.occasion}
                  </dd>
                </div>
                <div className="rounded-2xl bg-white/10 border border-white/15 p-4">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-emerald-200">
                    Date
                  </dt>
                  <dd className="mt-1 text-base font-bold text-white">
                    {ORGANIZATION.award.date}
                  </dd>
                </div>
                <div className="sm:col-span-2 rounded-2xl bg-white/10 border border-white/15 p-4">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-emerald-200">
                    Citation Details
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-emerald-50">
                    {ORGANIZATION.award.location}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-5 max-w-sm mx-auto w-full">
              <CertificateModal />
            </div>
          </div>
        </div>
      </section>

      {/* SEVA CHAMPIONS */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--surface-muted)]/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white shadow-md">
                <Image
                  src="/images/saksham/seva-champions.png"
                  alt="SAKSHAM Seva Champions awareness walk and rally"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-widest text-[#0b6e41]">
                  Community Movement
                </p>
                <h2 className="mt-1.5 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
                  Seva Champions
                </h2>
                <p className="mt-2 text-base text-slate-700 leading-relaxed">
                  Ordinary citizens and youth stepping forward to build an
                  accessible, compassionate society across four core pillars:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SEVA_PILLARS.map((pillar, idx) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-white p-5 shadow-xs"
                  >
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#e8f6ee] text-xs font-extrabold text-[#0b6e41]">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-3 text-base font-extrabold text-slate-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FUTURE PROGRAMS ROADMAP */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#026aa7]">
            Roadmap Ahead
          </p>
          <h2 className="mt-1.5 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
            Future Programs &amp; Vision
          </h2>
          <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
            Six landmark initiatives expanding SAKSHAM&apos;s footprint across
            Bengaluru and every district headquarters in Karnataka.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FUTURE_PROGRAMS.map((item) => (
            <div
              key={item.number}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6 shadow-xs hover:border-[#026aa7] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-2xl font-extrabold text-[#d95d16]">
                    {item.number}
                  </span>
                  <span className="rounded-full bg-[#e8f4fc] px-3 py-1 text-xs font-bold text-[#025a8c]">
                    {item.focus}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
              <p className="mt-4 pt-3 border-t border-[var(--border-subtle)] text-xs font-bold text-slate-500">
                Target Region: {item.location}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-[#f8cfa9] bg-gradient-to-r from-[#fff2e8] via-[#faf8f4] to-[#e8f6ee] p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-extrabold text-slate-950">
              Partner with SAKSHAM or Visit a Divyanga Seva Kendra
            </h3>
            <p className="mt-2 text-sm sm:text-base text-slate-700 leading-relaxed">
              Whether you are a Divyang student seeking support, a CSR partner, or
              a youth ready to join Seva Champions, we are here to connect.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/get-involved"
              className="inline-flex items-center gap-2 rounded-full bg-[#d95d16] px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#b84c0e] transition-colors"
            >
              <span>Get Involved</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
            <Link
              href="/vision"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-white px-6 py-3 text-sm font-bold text-slate-800 hover:border-slate-400 transition-colors"
            >
              <span>Read Full Vision</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

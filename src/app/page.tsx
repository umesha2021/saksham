import Image from "next/image";
import Link from "next/link";
import { AnimatedStat } from "@/components/AnimatedStat";
import { CertificateModal } from "@/components/CertificateModal";
import {
  ArrowRightIcon,
  AwardIcon,
  CheckCircleIcon,
  EyeIcon,
  HeartHandIcon,
} from "@/components/Icons";
import { ImpactGallery } from "@/components/ImpactGallery";
import { ProgramsExplorer } from "@/components/ProgramsExplorer";
import { ScrollReveal } from "@/components/ScrollReveal";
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
    accent: "from-[#d95d16] to-[#f08c2e]",
  },
  {
    title: "Social Leadership",
    detail:
      "Building empathetic community organizers trained to lead camps, events, and local outreach.",
    accent: "from-[#0b6e41] to-[#17a362]",
  },
  {
    title: "Community Service",
    detail:
      "Hands-on support across health camps, blood drives, kit distribution, and Seva Kendras.",
    accent: "from-[#026aa7] to-[#1498db]",
  },
  {
    title: "Disability Awareness Programs",
    detail:
      "Public walks, eye-donation fortnights, and inclusive community dialogues for dignity and respect.",
    accent: "from-[#b4470b] to-[#d95d16]",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-hero-mesh">
        {/* Subtle dot grid texture */}
        <div
          className="pointer-events-none absolute inset-0 bg-dot-subtle opacity-60 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_40%,black,transparent)]"
          aria-hidden="true"
        />

        {/* Delicate heritage mandala watermark */}
        <svg
          className="pointer-events-none absolute -right-40 -top-28 h-[560px] w-[560px] text-[#d95d16]/[0.06] animate-slow-spin"
          viewBox="0 0 200 200"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="100" cy="100" r="94" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 4" />
          <circle cx="100" cy="100" r="76" stroke="currentColor" strokeWidth="0.6" />
          <circle cx="100" cy="100" r="56" stroke="currentColor" strokeWidth="0.6" />
          {Array.from({ length: 12 }).map((_, i) => (
            <ellipse
              key={i}
              cx="100"
              cy="34"
              rx="10"
              ry="24"
              stroke="currentColor"
              strokeWidth="0.7"
              transform={`rotate(${i * 30} 100 100)`}
            />
          ))}
        </svg>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-18 sm:pb-24 lg:pt-20 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="animate-fade-up inline-flex flex-wrap items-center gap-2 rounded-full border border-[#b7e4c7] bg-white/85 backdrop-blur-sm px-4 py-1.5 text-xs sm:text-sm font-bold text-[#0b6e41] shadow-xs">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#fff1e6]">
                  <AwardIcon className="w-3.5 h-3.5 text-[#d95d16]" />
                </span>
                <span>Best NGO of 2022 · Government of Karnataka</span>
              </div>

              <div className="space-y-4 animate-fade-up-1">
                <p className="text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#b84c0e]">
                  {ORGANIZATION.fullName}
                </p>
                <h1 className="text-4xl sm:text-5xl lg:text-[3.65rem] font-extrabold tracking-tight text-slate-950 leading-[1.06]">
                  Empowering Every{" "}
                  <span className="relative inline-block font-display italic font-semibold text-[#0b6e41] pr-1">
                    Divyang
                    <svg
                      className="absolute -bottom-1.5 left-0 w-full h-3 text-[#f08c2e]"
                      viewBox="0 0 220 12"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M2 9.5C58 2.5 142 1.5 218 8.5"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>{" "}
                  with Dignity, Skill &amp; Opportunity
                </h1>
                <p className="text-lg sm:text-xl text-slate-700 leading-relaxed max-w-2xl">
                  {ORGANIZATION.tagline}. Serving across education, healthcare,
                  assistive mobility, para-sports, culture, and world-record
                  vision care.
                </p>
              </div>

              <blockquote className="animate-fade-up-2 relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white/85 backdrop-blur-sm px-6 py-4 shadow-[var(--shadow-soft)] max-w-xl">
                <div
                  className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-[#e86f1a] via-[#f5b73b] to-[#0b6e41]"
                  aria-hidden="true"
                />
                <p className="font-display italic text-lg sm:text-xl font-medium text-slate-900">
                  &ldquo;{ORGANIZATION.motto}&rdquo;
                </p>
                <p className="mt-1.5 text-xs font-semibold text-slate-600">
                  {ORGANIZATION.sanskritMotto} — {ORGANIZATION.sanskritMottoMeaning}
                </p>
              </blockquote>

              <div className="animate-fade-up-3 flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/programs"
                  className="btn-primary-emerald inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm sm:text-base font-bold text-white"
                >
                  <span>Explore All Programs</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
                <Link
                  href="/get-involved"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#d95d16]/75 bg-white/90 px-7 py-3.5 text-sm sm:text-base font-bold text-[#b4470b] shadow-xs hover:bg-[#fff1e6] hover:border-[#d95d16] transition-all"
                >
                  <HeartHandIcon className="w-4 h-4" />
                  <span>Join Seva Champions</span>
                </Link>
              </div>
            </div>

            {/* Hero Visual Mosaic using real photos */}
            <div className="lg:col-span-5 relative animate-fade-up-2">
              {/* Soft decorative backing aura */}
              <div
                className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-[#f7b374]/30 via-[#109459]/20 to-[#0284c7]/25 blur-2xl animate-subtle-glow"
                aria-hidden="true"
              />

              <div className="relative grid grid-cols-2 gap-3.5 sm:gap-4">
                <div className="group col-span-2 relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/80 bg-white shadow-[var(--shadow-lift)] ring-1 ring-slate-900/5">
                  <Image
                    src="/images/saksham/vidya-saksham.png"
                    alt="Vidya SAKSHAM scholarship recipients with SAKSHAM Karnataka leaders"
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    priority
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5">
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-300">
                      Vidya SAKSHAM
                    </p>
                    <p className="mt-0.5 text-sm sm:text-base font-bold text-white">
                      Supporting Divyang students in higher education
                    </p>
                  </div>
                </div>

                <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/80 bg-white shadow-[var(--shadow-soft)] ring-1 ring-slate-900/5">
                  <Image
                    src="/images/saksham/krida-saksham.png"
                    alt="Krida SAKSHAM state chess tournament for Divyang players"
                    fill
                    sizes="(max-width: 1024px) 50vw, 240px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                    <p className="text-xs font-bold text-white">Krida SAKSHAM</p>
                  </div>
                </div>

                <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/80 bg-white shadow-[var(--shadow-soft)] ring-1 ring-slate-900/5">
                  <Image
                    src="/images/saksham/aids-appliances.png"
                    alt="SAKSHAM wheelchair and assistive appliance distribution"
                    fill
                    sizes="(max-width: 1024px) 50vw, 240px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                    <p className="text-xs font-bold text-white">Aids &amp; Mobility</p>
                  </div>
                </div>

                {/* Floating world record chip */}
                <div className="hidden sm:flex animate-gentle-float absolute -top-5 -right-3 items-center gap-2 rounded-2xl bg-white/95 backdrop-blur-md border border-[var(--border-subtle)] px-3.5 py-2 shadow-[var(--shadow-lift)]">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#e8f4fc] text-[#026aa7]">
                    <EyeIcon className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-extrabold text-slate-950 leading-tight">
                      5 Lakh+ Screened
                    </p>
                    <p className="text-[10px] font-semibold text-slate-500">
                      Guinness &amp; Limca Record
                    </p>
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
        className="relative bg-pine-grain text-white border-b border-emerald-950"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {IMPACT_STATS.map((stat, idx) => (
              <ScrollReveal key={stat.label} delayMs={idx * 70}>
                <div className="h-full rounded-2xl bg-white/[0.06] border border-white/12 p-5 sm:p-6 backdrop-blur-sm hover:bg-white/[0.1] hover:border-amber-300/40 transition-all">
                  <p className="font-display text-3xl sm:text-5xl font-semibold text-amber-300 tabular-nums leading-none">
                    <AnimatedStat value={stat.value} />
                  </p>
                  <p className="mt-3 text-sm font-bold text-white">{stat.label}</p>
                  <p className="mt-1.5 text-xs text-emerald-100/75 leading-relaxed">
                    {stat.detail}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* MOMENTS OF TRANSFORMATION GALLERY */}
      <section className="relative border-b border-[var(--border-subtle)] bg-gradient-to-b from-[#fcfaf6] to-[#f4efe6]/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24 space-y-10">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#d95d16]">
                  From the Field
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight text-slate-950 leading-tight">
                  Moments of{" "}
                  <span className="font-display italic font-semibold text-[#0b6e41]">
                    Transformation
                  </span>
                </h2>
                <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
                  Real photographs from SAKSHAM Karnataka&apos;s scholarships,
                  eye camps, para-sports tournaments, cultural stages, and youth
                  awareness drives. Click any photo to explore.
                </p>
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500 shrink-0">
                8 Featured Highlights · Lightbox View
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={80}>
            <ImpactGallery />
          </ScrollReveal>
        </div>
      </section>

      {/* CORE PROGRAMS EXPLORER */}
      <section
        id="programs"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24"
      >
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#d95d16]">
                Holistic Empowerment
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight text-slate-950 leading-tight">
                Our Programs &amp;{" "}
                <span className="font-display italic font-semibold text-[#0b6e41]">
                  Seva Initiatives
                </span>
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                From school kits and Braille books to higher-education scholarships,
                medical aid, para-sports, cultural festivals, and one-stop service
                centers.
              </p>
            </div>
            <Link
              href="/programs"
              className="group inline-flex items-center gap-2 rounded-full border border-[#b7e4c7] bg-[#e7f6ee] px-5 py-2.5 text-sm font-bold text-[#0b6e41] hover:bg-[#0b6e41] hover:text-white hover:border-[#0b6e41] transition-all shrink-0"
            >
              <span>Full Programs Directory</span>
              <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </ScrollReveal>

        <ProgramsExplorer />
      </section>

      {/* NETHRA KUMBHA & DRISHTI INITIATIVE */}
      <section className="relative overflow-hidden border-y border-[var(--border-subtle)] bg-gradient-to-br from-[#fff9f2] via-white to-[#edf7fc]">
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#bae0f7]/35 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <ScrollReveal className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#fff1e6] border border-[#f8cfa9] px-4 py-1.5 text-xs font-bold text-[#b4470b]">
                <EyeIcon className="w-4 h-4" />
                <span>Drishti Initiative · Breaking World Records</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight text-slate-950 leading-tight">
                {NETHRA_KUMBHA.title}:{" "}
                <span className="font-display italic font-semibold text-[#026aa7]">
                  Guinness &amp; Limca World Records
                </span>
              </h2>

              <div className="space-y-3.5">
                {NETHRA_KUMBHA.highlights.map((item) => (
                  <div
                    key={item.heading}
                    className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white/90 p-5 shadow-[var(--shadow-soft)] hover:border-[#026aa7]/45 transition-colors"
                  >
                    <div
                      className="absolute left-0 top-4 bottom-4 w-1 rounded-r-full bg-[#026aa7]"
                      aria-hidden="true"
                    />
                    <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#0b6e41]">
                      {item.heading}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-base text-slate-700 leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-slate-500 mb-3">
                  Drishti Campaign Pillars
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {NETHRA_KUMBHA.drishtiDrives.map((drive) => (
                    <div
                      key={drive}
                      className="flex items-start gap-2.5 rounded-xl bg-white/80 border border-[var(--border-subtle)]/80 px-3.5 py-2.5 text-sm font-medium text-slate-800"
                    >
                      <CheckCircleIcon className="w-4 h-4 text-[#026aa7] shrink-0 mt-0.5" />
                      <span>{drive}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal className="lg:col-span-6 space-y-5" delayMs={120}>
              <div className="group relative aspect-[16/10] overflow-hidden rounded-3xl border border-white bg-white shadow-[var(--shadow-lift)] ring-1 ring-slate-900/5">
                <Image
                  src={NETHRA_KUMBHA.campaignImage}
                  alt="SAKSHAM Netra Jatra free eye testing and spectacle distribution camp"
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-center gap-5 rounded-3xl border border-[var(--border-subtle)] bg-white p-5 shadow-[var(--shadow-soft)]">
                <div className="relative h-22 w-26 shrink-0 overflow-hidden rounded-2xl bg-amber-50 border border-amber-200/70 p-1">
                  <Image
                    src={NETHRA_KUMBHA.emblem}
                    alt="Netra Kumbh emblem: Pashyem Sharadah Shatam"
                    fill
                    sizes="104px"
                    className="object-contain"
                  />
                </div>
                <div>
                  <p className="font-display italic text-base sm:text-lg font-semibold text-slate-950">
                    &ldquo;|| Pashyem Sharadah Shatam ||&rdquo;
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Supported by SAKSHAM Karnataka Dakshin Pranth with 25
                    deputed volunteers alongside Netra Jatra and rural eye camps.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* BEST NGO OF 2022 AWARD SPOTLIGHT */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-pine-grain p-7 sm:p-11 lg:p-14 text-white shadow-[var(--shadow-lift)]">
            <div
              className="pointer-events-none absolute -top-24 left-1/3 h-72 w-72 rounded-full bg-amber-400/15 blur-3xl animate-subtle-glow"
              aria-hidden="true"
            />
            <svg
              className="pointer-events-none absolute -left-24 -bottom-24 h-80 w-80 text-amber-300/[0.06] animate-slow-spin"
              viewBox="0 0 200 200"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="0.8" strokeDasharray="4 4" />
              {Array.from({ length: 12 }).map((_, i) => (
                <ellipse
                  key={i}
                  cx="100"
                  cy="38"
                  rx="8"
                  ry="22"
                  stroke="currentColor"
                  strokeWidth="0.8"
                  transform={`rotate(${i * 30} 100 100)`}
                />
              ))}
            </svg>
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/15 border border-amber-300/40 px-4 py-1.5 text-xs font-bold text-amber-200">
                  <AwardIcon className="w-4 h-4 text-amber-300" />
                  <span>State Recognition</span>
                </div>

                <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
                  {ORGANIZATION.award.title}
                </h2>
                <p className="text-base sm:text-lg text-emerald-100/90 leading-relaxed">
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
                  <div className="rounded-2xl bg-white/[0.08] border border-white/15 p-4 backdrop-blur-sm">
                    <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-amber-300/90">
                      Occasion
                    </dt>
                    <dd className="mt-1 text-base font-bold text-white">
                      {ORGANIZATION.award.occasion}
                    </dd>
                  </div>
                  <div className="rounded-2xl bg-white/[0.08] border border-white/15 p-4 backdrop-blur-sm">
                    <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-amber-300/90">
                      Date
                    </dt>
                    <dd className="mt-1 text-base font-bold text-white">
                      {ORGANIZATION.award.date}
                    </dd>
                  </div>
                  <div className="sm:col-span-2 rounded-2xl bg-white/[0.08] border border-white/15 p-4 backdrop-blur-sm">
                    <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-amber-300/90">
                      Citation Details
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-emerald-50">
                      {ORGANIZATION.award.location}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-5 max-w-sm mx-auto w-full">
                <div className="gold-shimmer-ring rounded-[1.65rem] p-[2.5px] shadow-2xl">
                  <div className="rounded-[1.5rem] bg-[#10291f] p-2">
                    <CertificateModal />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* SEVA CHAMPIONS */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--surface-muted)]/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <ScrollReveal className="lg:col-span-5 relative">
              <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-white bg-white shadow-[var(--shadow-lift)] ring-1 ring-slate-900/5">
                <Image
                  src="/images/saksham/seva-champions.png"
                  alt="SAKSHAM Seva Champions awareness walk and rally"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="hidden sm:flex items-center gap-2.5 absolute -bottom-4 left-6 rounded-2xl bg-white px-4 py-2.5 border border-[var(--border-subtle)] shadow-[var(--shadow-soft)]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#0b6e41]" />
                <span className="text-xs font-extrabold text-slate-900">
                  Active across Karnataka campuses &amp; districts
                </span>
              </div>
            </ScrollReveal>

            <ScrollReveal className="lg:col-span-7 space-y-6" delayMs={100}>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0b6e41]">
                  Community Movement
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
                  Seva{" "}
                  <span className="font-display italic font-semibold text-[#d95d16]">
                    Champions
                  </span>
                </h2>
                <p className="mt-2.5 text-base text-slate-700 leading-relaxed">
                  Ordinary citizens and youth stepping forward to build an
                  accessible, compassionate society across four core pillars:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SEVA_PILLARS.map((pillar, idx) => (
                  <div
                    key={pillar.title}
                    className="card-elevated rounded-2xl border border-[var(--border-subtle)] bg-white p-5"
                  >
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br ${pillar.accent} text-xs font-extrabold text-white shadow-xs`}
                    >
                      0{idx + 1}
                    </span>
                    <h3 className="mt-3.5 text-base font-extrabold text-slate-950">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* FUTURE PROGRAMS ROADMAP */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <ScrollReveal>
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#026aa7]">
              Roadmap Ahead
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
              Future Programs &amp;{" "}
              <span className="font-display italic font-semibold text-[#026aa7]">
                Vision
              </span>
            </h2>
            <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
              Six landmark initiatives expanding SAKSHAM&apos;s footprint across
              Bengaluru and every district headquarters in Karnataka.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FUTURE_PROGRAMS.map((item, idx) => (
            <ScrollReveal key={item.number} delayMs={(idx % 3) * 70}>
              <div className="card-elevated h-full flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-white p-6 hover:border-[#026aa7]/60">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#fff1e6] to-[#fde2cc] font-mono text-base font-extrabold text-[#b4470b] border border-[#f8cfa9]">
                      {item.number}
                    </span>
                    <span className="rounded-full bg-[#e8f4fc] border border-[#bae0f7] px-3 py-1 text-xs font-bold text-[#025a8c]">
                      {item.focus}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-slate-950 leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <p className="mt-5 pt-3.5 border-t border-[var(--border-subtle)] text-xs font-bold text-slate-500">
                  Target Region: <span className="text-slate-700">{item.location}</span>
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delayMs={80}>
          <div className="relative mt-16 overflow-hidden rounded-[2rem] border border-[#f8cfa9] bg-gradient-to-r from-[#fff1e6] via-[#fcfaf6] to-[#e7f6ee] p-8 sm:p-12 shadow-[var(--shadow-soft)] flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div
              className="pointer-events-none absolute right-0 top-0 bottom-0 w-1/2 bg-[radial-gradient(ellipse_at_right,rgba(11,110,65,0.12),transparent_70%)]"
              aria-hidden="true"
            />
            <div className="relative max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#b4470b] mb-2">
                Be Part of the Mission
              </p>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 leading-tight">
                Partner with SAKSHAM or Visit a Divyanga Seva Kendra
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-slate-700 leading-relaxed">
                Whether you are a Divyang student seeking support, a CSR partner,
                or a youth ready to join Seva Champions, we are here to connect.
              </p>
            </div>
            <div className="relative flex flex-wrap gap-3 shrink-0">
              <Link
                href="/get-involved"
                className="btn-primary-saffron inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white"
              >
                <span>Get Involved</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
              <Link
                href="/vision"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-white px-7 py-3.5 text-sm font-bold text-slate-800 hover:border-slate-500 transition-colors"
              >
                <span>Read Full Vision</span>
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}

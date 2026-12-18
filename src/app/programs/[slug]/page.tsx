import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRightIcon, CheckCircleIcon, HeartHandIcon } from "@/components/Icons";
import { PROGRAMS } from "@/data/saksham";

export function generateStaticParams() {
  return PROGRAMS.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const program = PROGRAMS.find((p) => p.slug === slug);
  if (!program) return { title: "Program Not Found" };

  return {
    title: program.title,
    description: `${program.subtitle} — ${program.summary}`,
  };
}

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = PROGRAMS.find((p) => p.slug === slug);

  if (!program) {
    notFound();
  }

  const related = PROGRAMS.filter(
    (p) => p.slug !== program.slug && p.category === program.category
  ).slice(0, 3);

  return (
    <div>
      <section className="border-b border-[var(--border-subtle)] bg-page-header">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-10 sm:pb-16 space-y-8">
          <nav aria-label="Breadcrumb" className="text-sm font-medium text-slate-600">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[#0b6e41] hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/programs" className="hover:text-[#0b6e41] hover:underline">
                  Programs
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-bold text-slate-900" aria-current="page">
                {program.title}
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 animate-fade-up">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-3xl border border-white bg-white shadow-[var(--shadow-lift)] ring-1 ring-slate-900/5">
                <Image
                  src={program.image}
                  alt={program.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 580px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6 animate-fade-up-1">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-[#b7e4c7] px-4 py-1.5 text-xs font-bold text-[#0b6e41] shadow-xs">
                <span>{program.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{program.slideTag}</span>
              </div>

              <div>
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950 leading-tight">
                  {program.title}
                </h1>
                <p className="mt-2 font-display italic text-xl sm:text-2xl font-medium text-[#b4470b]">
                  {program.subtitle}
                </p>
              </div>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                {program.summary}
              </p>

              <div className="rounded-3xl border border-[var(--border-subtle)] bg-white p-6 shadow-[var(--shadow-soft)] space-y-4">
                <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-slate-900">
                  Key Support &amp; Activities
                </h2>
                <ul className="space-y-3">
                  {program.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-base text-slate-800"
                    >
                      <CheckCircleIcon className="w-5 h-5 text-[#0b6e41] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/get-involved"
                  className="btn-primary-saffron inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-white"
                >
                  <HeartHandIcon className="w-4 h-4" />
                  <span>Support or Access This Program</span>
                </Link>
                <Link
                  href="/programs"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-white px-6 py-3.5 text-sm font-bold text-slate-800 hover:border-slate-500 transition-colors"
                >
                  <span>All Programs</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
            Related {program.categoryLabel} Initiatives
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/programs/${item.slug}`}
                className="card-elevated group rounded-2xl border border-[var(--border-subtle)] bg-white p-6 hover:border-[#0b6e41] flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#d95d16]">
                    {item.slideTag}
                  </span>
                  <h3 className="mt-1.5 text-lg font-extrabold text-slate-950 group-hover:text-[#0b6e41] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 line-clamp-2 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#0b6e41] group-hover:gap-2.5 transition-all">
                  Learn more <ArrowRightIcon className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

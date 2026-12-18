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
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-6">
          <div className="relative aspect-[16/11] w-full overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-white shadow-md">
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

        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#e8f6ee] border border-[#b7e4c7] px-3.5 py-1 text-xs font-bold text-[#0b6e41]">
            <span>{program.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{program.slideTag}</span>
          </div>

          <div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950">
              {program.title}
            </h1>
            <p className="mt-2 text-lg sm:text-xl font-semibold text-[#d95d16]">
              {program.subtitle}
            </p>
          </div>

          <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
            {program.summary}
          </p>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 space-y-4">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-900">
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
              className="inline-flex items-center gap-2 rounded-full bg-[#d95d16] px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#b84c0e] transition-colors"
            >
              <HeartHandIcon className="w-4 h-4" />
              <span>Support or Access This Program</span>
            </Link>
            <Link
              href="/programs"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-white px-6 py-3 text-sm font-bold text-slate-800 hover:border-slate-400 transition-colors"
            >
              <span>All Programs</span>
            </Link>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="border-t border-[var(--border-subtle)] pt-12 space-y-6">
          <h2 className="text-2xl font-extrabold text-slate-950">
            Related {program.categoryLabel} Initiatives
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/programs/${item.slug}`}
                className="group rounded-2xl border border-[var(--border-subtle)] bg-white p-5 hover:border-[#0b6e41] transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#d95d16]">
                    {item.slideTag}
                  </span>
                  <h3 className="mt-1 text-lg font-extrabold text-slate-900 group-hover:text-[#0b6e41]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 line-clamp-2">
                    {item.summary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#0b6e41]">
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

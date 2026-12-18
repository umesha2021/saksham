"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRightIcon, CloseIcon } from "@/components/Icons";
import { PROGRAMS } from "@/data/saksham";

const GALLERY_ITEMS = [
  {
    src: "/images/saksham/vidya-saksham.png",
    title: "Vidya SAKSHAM Scholarships",
    caption: "Empowering Divyang students after SSLC and PUC to pursue higher education.",
    tag: "Education",
    href: "/programs/vidya-saksham",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/images/saksham/krida-saksham.png",
    title: "Krida SAKSHAM Chess",
    caption: "Statewide inclusive chess tournaments nurturing strategy and confidence.",
    tag: "Sports",
    href: "/programs/krida-saksham",
    span: "",
  },
  {
    src: "/images/saksham/kala-saksham.png",
    title: "Kala SAKSHAM Cultural Stage",
    caption: "Celebrating Divyang music, dance, and artistic talent at Pranth Adhiveshana.",
    tag: "Culture",
    href: "/programs/kala-saksham",
    span: "",
  },
  {
    src: "/images/saksham/drishti-campaign.png",
    title: "Netra Jatra Eye Care",
    caption: "Free vision screening and spectacle distribution across communities.",
    tag: "Vision Care",
    href: "/programs/drishti-initiative",
    span: "md:col-span-2",
  },
  {
    src: "/images/saksham/chethana.png",
    title: "CHETHANA Holistic Care",
    caption: "Compassionate therapy and joyful learning for mentally challenged children.",
    tag: "Healthcare",
    href: "/programs/chethana",
    span: "",
  },
  {
    src: "/images/saksham/jnana-saksham.png",
    title: "Jnana SAKSHAM Kits",
    caption: "School kits, Braille books, and digital tools supporting classrooms in Mysuru.",
    tag: "Education",
    href: "/programs/jnana-saksham",
    span: "",
  },
  {
    src: "/images/saksham/jeeva-project.png",
    title: "JEEVA Blood & Medical Aid",
    caption: "Regular blood donation drives supporting Thalassemia and Hemophilia patients.",
    tag: "Healthcare",
    href: "/programs/jeeva-project",
    span: "",
  },
  {
    src: "/images/saksham/seva-champions.png",
    title: "Seva Champions Rally",
    caption: "Youth volunteers leading disability awareness and compassion walks.",
    tag: "Community",
    href: "/programs/seva-champions",
    span: "",
  },
];

export function ImpactGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const current = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex]);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[210px] gap-4">
        {GALLERY_ITEMS.map((item, idx) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={`group relative overflow-hidden rounded-3xl border border-white/80 bg-slate-100 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-lift)] transition-all duration-500 text-left cursor-pointer ${item.span}`}
            aria-label={`View photo: ${item.title}`}
          >
            <Image
              src={item.src}
              alt={item.caption}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

            <span className="absolute top-3.5 left-3.5 rounded-full bg-white/90 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-slate-900 shadow-xs">
              {item.tag}
            </span>

            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
              <p className="text-sm sm:text-base font-extrabold text-white leading-snug">
                {item.title}
              </p>
              <p className="mt-1 text-xs text-slate-200/90 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {item.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Subtle infinite program ribbon inside the same visual band */}
      <div className="marquee-wrapper relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white/90 py-3.5 shadow-xs">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-10"
          aria-hidden="true"
        />
        <div className="marquee-track items-center gap-8 px-4">
          {[...PROGRAMS, ...PROGRAMS].map((prog, i) => (
            <Link
              key={`${prog.slug}-${i}`}
              href={`/programs/${prog.slug}`}
              className="inline-flex items-center gap-3 text-xs sm:text-sm font-bold text-slate-700 hover:text-[#0b6e41] whitespace-nowrap transition-colors"
            >
              <span className="h-1.5 w-1.5 rotate-45 bg-[#d95d16]" aria-hidden="true" />
              <span>{prog.title}</span>
              <span className="text-[11px] font-medium text-slate-400">
                {prog.slideTag}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Keyboard-accessible Lightbox */}
      {current && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06130e]/90 p-4 sm:p-8 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="animate-modal-in relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#0f241c] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-black">
              <Image
                src={current.src}
                alt={current.caption}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-contain"
              />
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close gallery photo"
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/85 backdrop-blur-sm transition-colors cursor-pointer"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                  )
                }
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white text-xl font-bold hover:bg-black/85 backdrop-blur-sm transition-colors cursor-pointer"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length)}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white text-xl font-bold hover:bg-black/85 backdrop-blur-sm transition-colors cursor-pointer"
              >
                ›
              </button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 text-white">
              <div className="space-y-1">
                <div className="flex items-center gap-2.5 text-xs">
                  <span className="rounded-full bg-amber-400/20 border border-amber-300/35 px-2.5 py-0.5 font-bold text-amber-200">
                    {current.tag}
                  </span>
                  <span className="font-mono text-emerald-200/75">
                    {activeIndex + 1} / {GALLERY_ITEMS.length}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold">{current.title}</h3>
                <p className="text-sm text-emerald-100/80">{current.caption}</p>
              </div>
              <Link
                href={current.href}
                onClick={() => setActiveIndex(null)}
                className="btn-primary-saffron inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white shrink-0"
              >
                <span>Open Program</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

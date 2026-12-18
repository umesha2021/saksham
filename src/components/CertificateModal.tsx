"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AwardIcon, CloseIcon } from "@/components/Icons";
import { ORGANIZATION } from "@/data/saksham";

export function CertificateModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative block w-full overflow-hidden rounded-2xl border-2 border-amber-300/60 bg-white p-2 shadow-xl transition-transform hover:scale-[1.01] cursor-pointer text-left"
        aria-label="Open full-size Government of Karnataka Best NGO of 2022 award certificate"
      >
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-amber-50">
          <Image
            src={ORGANIZATION.award.certificateImage}
            alt="Government of Karnataka State Award Certificate conferred on SAKSHAM Karnataka on World Disabled Day, December 3, 2022"
            fill
            sizes="(max-width: 768px) 100vw, 420px"
            className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-[#0b241b]/0 group-hover:bg-[#0b241b]/35 transition-colors duration-300">
            <span className="rounded-full bg-white/95 px-4 py-1.5 text-xs font-extrabold text-[#0b241b] shadow-lg opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
              Click to Enlarge
            </span>
          </div>
        </div>
        <div className="mt-2 flex items-center justify-between px-2 py-1 text-xs font-bold text-slate-800">
          <span className="inline-flex items-center gap-1.5">
            <AwardIcon className="w-4 h-4 text-[#d95d16]" />
            Official State Award Certificate
          </span>
          <span className="text-[#0b6e41] group-hover:underline">
            View Full Size
          </span>
        </div>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-dialog-title"
          onClick={() => setOpen(false)}
        >
          <div
            className="animate-modal-in relative max-h-[92vh] w-full max-w-2xl overflow-auto rounded-3xl bg-white p-4 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-slate-200">
              <div>
                <h3
                  id="cert-dialog-title"
                  className="text-lg font-extrabold text-slate-900"
                >
                  {ORGANIZATION.award.title} — {ORGANIZATION.award.awardedTo}
                </h3>
                <p className="text-xs text-slate-600">
                  Conferred by {ORGANIZATION.award.conferredBy} on{" "}
                  {ORGANIZATION.award.occasion} ({ORGANIZATION.award.date})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close certificate preview"
                className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>
            <div className="relative mt-4 aspect-[3/4] w-full bg-amber-50/50 rounded-xl overflow-hidden">
              <Image
                src={ORGANIZATION.award.certificateImage}
                alt="Government of Karnataka Best NGO of 2022 Award Certificate"
                fill
                sizes="(max-width: 768px) 95vw, 640px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

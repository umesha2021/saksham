import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircleIcon, MapPinIcon } from "@/components/Icons";
import { InquiryForm } from "@/components/InquiryForm";
import { ORGANIZATION } from "@/data/saksham";

export const metadata: Metadata = {
  title: "Get Involved & Divyanga Seva Kendra",
  description:
    "Connect with SAKSHAM Karnataka: join Seva Champions, partner via CSR, organize a Drishti eye screening camp, or request assistance from Divyanga Seva Kendra.",
};

const SEVA_KENDRA_SERVICES = [
  "Government scheme facilitation",
  "Disability certification assistance",
  "Counseling & family guidance",
  "Rehabilitation support",
  "CSR-supported community services",
];

export default function GetInvolvedPage() {
  return (
    <div>
      <section className="border-b border-[var(--border-subtle)] bg-page-header">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="max-w-3xl space-y-3 animate-fade-up">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#d95d16]">
              Connect with SAKSHAM
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950 leading-tight">
              Get Involved or{" "}
              <span className="font-display italic font-semibold text-[#0b6e41]">
                Seek Support
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Reach out to our Divyanga Seva Kendra one-stop support team, join
              youth volunteers as a Seva Champion, or collaborate on CSR and
              eye-care drives.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 rounded-3xl border border-[var(--border-subtle)] bg-white p-6 sm:p-9 shadow-[var(--shadow-soft)] animate-fade-up-1">
            <InquiryForm />
          </div>

          <aside className="lg:col-span-5 space-y-6 animate-fade-up-2">
            <div className="rounded-3xl border border-[#bae0f7] bg-gradient-to-br from-[#edf7fc] to-white p-6 sm:p-7 space-y-4 shadow-[var(--shadow-soft)]">
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-white border border-[var(--border-subtle)] p-1 shadow-xs">
                  <Image
                    src="/images/saksham/divyanga-seva-kendra.png"
                    alt="Divyanga Seva Kendra One Stop Support Services"
                    fill
                    sizes="64px"
                    className="object-contain"
                  />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-slate-950">
                    Divyanga Seva Kendra
                  </h2>
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#026aa7]">
                    Integrated One-Stop Support Center
                  </p>
                </div>
              </div>

              <ul className="space-y-2.5 pt-2">
                {SEVA_KENDRA_SERVICES.map((service) => (
                  <li
                    key={service}
                    className="flex items-start gap-2.5 text-sm font-medium text-slate-800"
                  >
                    <CheckCircleIcon className="w-4 h-4 text-[#026aa7] shrink-0 mt-0.5" />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-[var(--border-subtle)] bg-white p-6 sm:p-7 space-y-4 shadow-[var(--shadow-soft)]">
              <h2 className="text-lg font-extrabold text-slate-950">
                Karnataka Dakshin Pranth
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {ORGANIZATION.fullName} operates across Karnataka with state-level
                recognition and active hubs in Bengaluru and Mysuru.
              </p>
              <div className="flex items-start gap-2.5 text-sm text-slate-700 pt-3 border-t border-[var(--border-subtle)]">
                <MapPinIcon className="w-4 h-4 text-[#d95d16] shrink-0 mt-0.5" />
                <span>{ORGANIZATION.award.location}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

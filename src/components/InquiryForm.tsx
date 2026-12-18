"use client";

import { useState } from "react";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/Icons";

type InquiryType = "volunteer" | "beneficiary" | "csr" | "eye-camp";

const INQUIRY_OPTIONS: {
  id: InquiryType;
  label: string;
  description: string;
}[] = [
  {
    id: "volunteer",
    label: "Join Seva Champions",
    description: "Youth volunteerism, awareness drives, & camp support",
  },
  {
    id: "beneficiary",
    label: "Divyanga Seva Kendra",
    description: "Scholarships, assistive devices, UDID & counseling support",
  },
  {
    id: "csr",
    label: "CSR / Institutional Partner",
    description: "Sponsor school kits, aids & appliances, or district centers",
  },
  {
    id: "eye-camp",
    label: "Drishti Eye Camp",
    description: "Host or participate in rural/urban eye screening drives",
  },
];

const INQUIRY_LABELS: Record<InquiryType, string> = {
  volunteer: "Join Seva Champions",
  beneficiary: "Divyanga Seva Kendra Support",
  csr: "CSR / Institutional Partnership",
  "eye-camp": "Drishti Eye Camp",
};

interface SubmissionReceipt {
  referenceId: string;
  name: string;
  inquiryType: string;
  district: string;
  submittedAt: string;
}

export function InquiryForm({
  defaultType = "volunteer",
}: {
  defaultType?: InquiryType;
}) {
  const [inquiryType, setInquiryType] = useState<InquiryType>(defaultType);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [district, setDistrict] = useState("Bengaluru");
  const [programInterest, setProgramInterest] = useState("Vidya SAKSHAM");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedMessage = message.trim();
    const trimmedDistrict = district.trim() || "Karnataka";

    if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "true") {
      if (trimmedName.length < 2) {
        setError("Please provide your full name.");
        setSubmitting(false);
        return;
      }
      if (trimmedPhone.length < 7) {
        setError("Please provide a valid contact phone number.");
        setSubmitting(false);
        return;
      }
      if (trimmedMessage.length < 5) {
        setError("Please include a short message describing your request.");
        setSubmitting(false);
        return;
      }

      const randomCode = Math.floor(100000 + Math.random() * 900000);
      setReceipt({
        referenceId: `SKM-${randomCode}`,
        name: trimmedName,
        district: trimmedDistrict,
        inquiryType: INQUIRY_LABELS[inquiryType] ?? "General Inquiry",
        submittedAt: new Date().toLocaleDateString("en-IN", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
      });
      setSubmitting(false);
      return;
    }

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryType,
          name: trimmedName,
          email: email.trim(),
          phone: trimmedPhone,
          district: trimmedDistrict,
          programInterest,
          message: trimmedMessage,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit your request. Please check your entries.");
      } else {
        setReceipt(data.receipt);
      }
    } catch {
      setError("Network error while submitting. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (receipt) {
    return (
      <div
        className="relative overflow-hidden rounded-3xl border border-[#b7e4c7] bg-gradient-to-br from-[#e7f6ee] via-white to-[#fff8f0] p-6 sm:p-8 space-y-5 shadow-[var(--shadow-soft)] animate-modal-in"
        role="status"
        aria-live="polite"
      >
        <div
          className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#d95d16] via-[#f5b73b] to-[#0b6e41]"
          aria-hidden="true"
        />
        <div className="flex items-center gap-3 text-[#0b6e41]">
          <CheckCircleIcon className="w-7 h-7 shrink-0" />
          <div>
            <h3 className="text-xl font-extrabold text-slate-900">
              Thank You, {receipt.name}
            </h3>
            <p className="text-sm text-slate-700">
              Your SAKSHAM inquiry has been recorded.
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-white border border-[#b7e4c7] p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div>
            <span className="block text-xs font-semibold text-slate-500">
              Reference ID
            </span>
            <span className="font-mono font-bold text-[#0b6e41]">
              {receipt.referenceId}
            </span>
          </div>
          <div>
            <span className="block text-xs font-semibold text-slate-500">
              Category
            </span>
            <span className="font-semibold text-slate-900">
              {receipt.inquiryType}
            </span>
          </div>
          <div>
            <span className="block text-xs font-semibold text-slate-500">
              District / City
            </span>
            <span className="font-semibold text-slate-900">
              {receipt.district}
            </span>
          </div>
          <div>
            <span className="block text-xs font-semibold text-slate-500">
              Recorded On
            </span>
            <span className="font-semibold text-slate-900">
              {receipt.submittedAt}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setReceipt(null);
            setMessage("");
          }}
          className="inline-flex items-center gap-2 rounded-full bg-[#0b6e41] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#085130] transition-colors cursor-pointer"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <span className="block text-sm font-bold text-slate-900 mb-2.5">
          1. How would you like to connect with SAKSHAM?
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {INQUIRY_OPTIONS.map((option) => {
            const active = inquiryType === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setInquiryType(option.id)}
                aria-pressed={active}
                className={`relative rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer ${
                  active
                    ? "border-[#0b6e41] bg-[#e7f6ee]/80 ring-2 ring-[#0b6e41]/20 shadow-sm"
                    : "border-[var(--border-subtle)] bg-white hover:border-[#0b6e41]/50 hover:shadow-xs"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="block text-sm font-bold text-slate-950">
                    {option.label}
                  </span>
                  {active && (
                    <CheckCircleIcon className="w-4 h-4 text-[#0b6e41] shrink-0 mt-0.5" />
                  )}
                </div>
                <span className="block mt-1 text-xs text-slate-600 leading-relaxed">
                  {option.description}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="saksham-name"
            className="block text-sm font-bold text-slate-800 mb-1.5"
          >
            Full Name <span className="text-[#d95d16]">*</span>
          </label>
          <input
            id="saksham-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Ananya Rao"
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0b6e41] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="saksham-phone"
            className="block text-sm font-bold text-slate-800 mb-1.5"
          >
            Phone Number <span className="text-[#d95d16]">*</span>
          </label>
          <input
            id="saksham-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g., +91 98450 XXXXX"
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0b6e41] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="saksham-email"
            className="block text-sm font-bold text-slate-800 mb-1.5"
          >
            Email Address
          </label>
          <input
            id="saksham-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.org"
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0b6e41] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="saksham-district"
            className="block text-sm font-bold text-slate-800 mb-1.5"
          >
            City / District (Karnataka)
          </label>
          <input
            id="saksham-district"
            type="text"
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            placeholder="Bengaluru, Mysuru, Hubballi..."
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0b6e41] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="saksham-program"
          className="block text-sm font-bold text-slate-800 mb-1.5"
        >
          Program of Interest
        </label>
        <select
          id="saksham-program"
          value={programInterest}
          onChange={(e) => setProgramInterest(e.target.value)}
          className="w-full rounded-xl border border-[var(--border-subtle)] bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-[#0b6e41] focus:outline-none"
        >
          <option value="Vidya SAKSHAM">Vidya SAKSHAM (Higher Education)</option>
          <option value="Jnana SAKSHAM">Jnana SAKSHAM (School Kits &amp; Braille)</option>
          <option value="JEEVA Project">JEEVA Project (Thalassemia &amp; Hemophilia)</option>
          <option value="Aids & Appliances Support">Aids &amp; Appliances Support</option>
          <option value="CHETHANA">CHETHANA (Mental &amp; Physical Care)</option>
          <option value="Krida SAKSHAM">Krida SAKSHAM (Para-Sports)</option>
          <option value="Kala SAKSHAM">Kala SAKSHAM (Cultural Empowerment)</option>
          <option value="Seva Champions">Seva Champions (Youth Volunteering)</option>
          <option value="Divyanga Seva Kendra">Divyanga Seva Kendra (One-Stop Support)</option>
          <option value="Drishti Initiative & Nethra Kumbha">Drishti Initiative / Eye Screening</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="saksham-message"
          className="block text-sm font-bold text-slate-800 mb-1.5"
        >
          Details / How can we help? <span className="text-[#d95d16]">*</span>
        </label>
        <textarea
          id="saksham-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share how you'd like to volunteer, partner through CSR, or the Divyang support service you need..."
          className="w-full rounded-xl border border-[var(--border-subtle)] bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0b6e41] focus:outline-none"
        />
      </div>

      {error && (
        <div
          className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
          role="alert"
        >
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="btn-primary-saffron inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white disabled:opacity-60 cursor-pointer"
      >
        <span>{submitting ? "Submitting Request..." : "Submit Inquiry to SAKSHAM"}</span>
        <ArrowRightIcon className="w-4 h-4" />
      </button>
    </form>
  );
}

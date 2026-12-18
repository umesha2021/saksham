"use client";

import { useEffect, useSyncExternalStore } from "react";
import { AccessibilityIcon } from "@/components/Icons";

const A11Y_EVENT = "saksham-a11y-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(A11Y_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(A11Y_EVENT, callback);
  };
}

function readFlag(key: string): boolean {
  try {
    return window.localStorage.getItem(key) === "true";
  } catch {
    return false;
  }
}

function writeFlag(key: string, value: boolean) {
  try {
    window.localStorage.setItem(key, String(value));
    window.dispatchEvent(new Event(A11Y_EVENT));
  } catch {
    // Ignore storage errors in restricted browsing contexts
  }
}

export function AccessibilityControls() {
  const largeText = useSyncExternalStore(
    subscribe,
    () => readFlag("saksham-large-text"),
    () => false
  );
  const highContrast = useSyncExternalStore(
    subscribe,
    () => readFlag("saksham-high-contrast"),
    () => false
  );

  useEffect(() => {
    document.documentElement.dataset.textSize = largeText ? "large" : "normal";
    document.documentElement.dataset.contrast = highContrast ? "high" : "standard";
  }, [largeText, highContrast]);

  return (
    <div
      className="flex items-center gap-1.5 text-xs"
      role="group"
      aria-label="Accessibility display options"
    >
      <span className="hidden xl:inline-flex items-center gap-1 text-slate-600 font-medium mr-1">
        <AccessibilityIcon className="w-3.5 h-3.5 text-[#0b6e41]" />
        Access:
      </span>
      <button
        type="button"
        onClick={() => writeFlag("saksham-large-text", !largeText)}
        aria-pressed={largeText}
        title="Toggle larger text size"
        className={`px-2.5 py-1 rounded-full font-semibold border transition-colors cursor-pointer ${
          largeText
            ? "bg-[#0b6e41] text-white border-[#0b6e41]"
            : "bg-white text-slate-700 border-[var(--border-subtle)] hover:border-[#0b6e41]"
        }`}
      >
        A+
      </button>
      <button
        type="button"
        onClick={() => writeFlag("saksham-high-contrast", !highContrast)}
        aria-pressed={highContrast}
        title="Toggle high contrast mode"
        className={`px-2.5 py-1 rounded-full font-semibold border transition-colors cursor-pointer ${
          highContrast
            ? "bg-black text-white border-black"
            : "bg-white text-slate-700 border-[var(--border-subtle)] hover:border-slate-800"
        }`}
      >
        Contrast
      </button>
    </div>
  );
}

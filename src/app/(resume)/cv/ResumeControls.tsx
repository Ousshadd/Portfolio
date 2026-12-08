"use client";

import { useState } from "react";
import { Check, Copy, Download } from "lucide-react";

export function DownloadResumeButton({ label }: { label: string }) {
  return (
    <a
      href="/Haddouche_Oussama_CV.pdf"
      download="Haddouche_Oussama_CV.pdf"
      aria-label={label}
      className="inline-flex h-9 items-center gap-2 rounded-lg border border-line bg-surface px-3 text-xs font-semibold text-ink transition hover:border-violet-300 hover:bg-surface2 sm:px-4"
    >
      <Download aria-hidden="true" size={16} />
      <span className="hidden sm:inline">{label}</span>
    </a>
  );
}

export function CopyResumeValue({
  value,
  label,
  copiedLabel,
  errorLabel,
}: {
  value: string;
  label: string;
  copiedLabel: string;
  errorLabel: string;
}) {
  const [status, setStatus] = useState<"copied" | "error" | null>(null);

  async function copyValue() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copyValue}
        aria-label={label}
        title={status === "copied" ? copiedLabel : status === "error" ? errorLabel : label}
        className="shrink-0 rounded-md p-1.5 text-muted transition hover:bg-surface2 hover:text-brand-red focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-500 print:hidden"
      >
        {status === "copied" ? (
          <Check aria-hidden="true" size={16} />
        ) : (
          <Copy aria-hidden="true" size={16} />
        )}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {status === "copied" ? copiedLabel : status === "error" ? errorLabel : ""}
      </span>
    </>
  );
}

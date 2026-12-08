"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { type Locale } from "@/types/content";

interface LanguageToggleProps {
  className?: string;
}

export default function LanguageToggle({
  className = "",
}: LanguageToggleProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentLang: Locale = searchParams.get("lang") === "fr" ? "fr" : "en";

  const switchLanguage = (newLang: Locale) => {
    if (newLang === currentLang) return;

    const params = new URLSearchParams(searchParams.toString());
    params.set("lang", newLang);

    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div
      className={`inline-flex h-9 items-center rounded-lg border border-slate-200 bg-slate-100 p-[3px] text-[11px] font-black tracking-wide shadow-sm dark:border-slate-800 dark:bg-slate-950 ${className}`}
      role="group"
      aria-label="Language selection"
    >
      <button
        type="button"
        onClick={() => switchLanguage("fr")}
        aria-pressed={currentLang === "fr"}
        className={`h-7 min-w-8 rounded-md px-2 transition-all ${
          currentLang === "fr"
            ? "bg-violet-600 text-white shadow-[0_2px_8px_rgba(124,58,237,0.35)]"
            : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
        }`}
      >
        FR
      </button>
      <button
        type="button"
        onClick={() => switchLanguage("en")}
        aria-pressed={currentLang === "en"}
        className={`h-7 min-w-8 rounded-md px-2 transition-all ${
          currentLang === "en"
            ? "bg-violet-600 text-white shadow-[0_2px_8px_rgba(124,58,237,0.35)]"
            : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
        }`}
      >
        EN
      </button>
    </div>
  );
}

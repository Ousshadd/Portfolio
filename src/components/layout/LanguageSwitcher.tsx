"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

interface LanguageSwitcherProps {
  className?: string;
  variant?: "topbar" | "default";
}

export default function LanguageSwitcher({
  className = "",
  variant = "topbar",
}: LanguageSwitcherProps) {
  const { lang, setLang } = useLanguage();

  const handleSelect = (selectedLang: "FR" | "EN") => {
    if (selectedLang === lang) return;
    setLang(selectedLang);

    // Sync URL search parameters if browser supports it
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", selectedLang.toLowerCase());
      window.history.replaceState({}, "", url.toString());
    }
  };

  if (variant === "topbar") {
    return (
      <div
        role="group"
        aria-label="Language selection"
        className={`relative z-20 inline-flex shrink-0 items-center whitespace-nowrap rounded-md bg-surface2 p-0.5 text-[10px] font-sans md:text-[clamp(0.625rem,0.72vw,0.85rem)] ${className}`}
      >
        <button
          type="button"
          onClick={() => handleSelect("FR")}
          aria-pressed={lang === "FR"}
          className={`relative z-30 shrink-0 whitespace-nowrap cursor-pointer rounded px-1.5 py-0.5 font-black tracking-wider transition-all duration-150 md:px-[clamp(0.45rem,0.6vw,0.75rem)] md:py-[clamp(0.18rem,0.28vw,0.35rem)] ${
            lang === "FR"
              ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-sm"
              : "text-muted hover:text-ink hover:bg-violet-500/10"
          }`}
        >
          FR
        </button>
        <button
          type="button"
          onClick={() => handleSelect("EN")}
          aria-pressed={lang === "EN"}
          className={`relative z-30 shrink-0 whitespace-nowrap cursor-pointer rounded px-1.5 py-0.5 font-black tracking-wider transition-all duration-150 md:px-[clamp(0.45rem,0.6vw,0.75rem)] md:py-[clamp(0.18rem,0.28vw,0.35rem)] ${
            lang === "EN"
              ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-sm"
              : "text-muted hover:text-ink hover:bg-violet-500/10"
          }`}
        >
          EN
        </button>
      </div>
    );
  }

  // Default / Navbar variant (for light/dark backgrounds)
  return (
    <div
      role="group"
      aria-label="Language selection"
      className={`relative z-20 inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900/60 p-0.5 text-xs font-semibold ${className}`}
    >
      <button
        type="button"
        onClick={() => handleSelect("FR")}
        aria-pressed={lang === "FR"}
        className={`relative z-30 px-2.5 py-1 rounded-md transition-all duration-150 cursor-pointer font-bold ${
          lang === "FR"
            ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm"
            : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
        }`}
      >
        FR
      </button>
      <button
        type="button"
        onClick={() => handleSelect("EN")}
        aria-pressed={lang === "EN"}
        className={`relative z-30 px-2.5 py-1 rounded-md transition-all duration-150 cursor-pointer font-bold ${
          lang === "EN"
            ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm"
            : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
        }`}
      >
        EN
      </button>
    </div>
  );
}


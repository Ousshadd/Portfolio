"use client";

import React, { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

const emptySubscribe = () => () => {};

export default function ThemeToggle({
  className,
  iconClassName,
}: {
  className?: string;
  iconClassName?: string;
} = {}) {
  const { setTheme, resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  if (!mounted) {
    return (
      <div
        className={
          className ??
          "w-6 h-6 rounded-md bg-slate-800/40 border border-slate-700/50"
        }
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      title={isDark ? "Passer en mode clair" : "Passer en mode sombre"}
      aria-label="Toggle theme"
      className={
        className ??
        "w-6 h-6 rounded-md flex items-center justify-center bg-slate-100 text-slate-700 hover:text-amber-600 border border-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-amber-400 dark:border-slate-800 transition"
      }
    >
      {isDark ? (
        <Moon className={iconClassName ?? "w-3.5 h-3.5"} aria-hidden="true" />
      ) : (
        <Sun className={iconClassName ?? "w-3.5 h-3.5"} aria-hidden="true" />
      )}
    </button>
  );
}

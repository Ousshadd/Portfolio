"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import { useLanguage } from "@/context/LanguageContext";

const NAV_ITEMS = [
  {
    href: "/#services",
    labels: { en: "Services", fr: "Services" },
    matchPrefix: "/#services",
  },
  {
    href: "/#projects",
    labels: { en: "Projects", fr: "Projets" },
    matchPrefix: "/projects",
  },
  {
    href: "/#parcours",
    labels: { en: "About", fr: "About" },
    matchPrefix: "/#parcours",
  },
  {
    href: "/blog",
    labels: { en: "Blog", fr: "Blog" },
    matchPrefix: "/blog",
  },
  {
    href: "/#contact",
    labels: { en: "Contact", fr: "Contact" },
    matchPrefix: "/#contact",
  },
];

function NavContent() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, currentLang } = useLanguage();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md font-sans">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Brand / Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 hover:opacity-90 transition-opacity"
        >
          <div className="flex flex-col">
            <span className="font-black text-lg tracking-tight text-ink leading-none">
              OUSSAMA HADDOUCHE
            </span>
            <span className="text-[10px] font-extrabold text-brand-orange tracking-wider uppercase mt-1">
              Digital Solutions Architect &bull; AI Consultant
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-7 text-[13px] font-extrabold text-ink">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.matchPrefix === "/"
                ? pathname === "/"
                : pathname.startsWith(item.matchPrefix);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 hover:text-brand-red transition after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:w-0 after:bg-brand-red after:transition-all hover:after:w-full ${
                  isActive ? "text-brand-red after:w-full" : "text-ink"
                }`}
              >
                {item.labels[currentLang]}
              </Link>
            );
          })}
        </nav>

        {/* Action Elements */}
        <div className="flex items-center gap-3">
          <LanguageSwitcher variant="default" />

          <Link
            href="/#contact"
            className="hidden sm:inline-flex px-5 py-2.5 rounded-lg border-2 border-ink text-ink hover:bg-brand-red hover:border-brand-red hover:text-white text-xs font-black uppercase tracking-wider transition-all"
          >
            {currentLang === "fr" ? "PRENDRE RDV" : "Book a Call"}
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="xl:hidden inline-flex items-center justify-center p-2 rounded-lg text-ink bg-surface2 border border-line"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-b border-line bg-surface px-6 py-5 space-y-3">
          <nav className="flex flex-col gap-3 text-sm font-bold text-ink">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-brand-red"
              >
                {item.labels[currentLang]}
              </Link>
            ))}
          </nav>
          <div className="pt-3 border-t border-line">
            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-center px-4 py-2.5 rounded-lg bg-brand-red text-white text-xs font-black uppercase tracking-wider"
            >
              {currentLang === "fr" ? "PRENDRE RDV" : "Book a Call"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default function Navbar() {
  return (
    <Suspense
      fallback={
        <header className="h-20 w-full border-b border-line bg-surface" />
      }
    >
      <NavContent />
    </Suspense>
  );
}

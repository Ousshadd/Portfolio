"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/theme/ThemeToggle";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import { useLanguage } from "@/context/LanguageContext";

interface HeaderProps {
  lang?: "FR" | "EN";
}

export default function Header({ lang: propLang }: HeaderProps) {
  const context = useLanguage();
  const currentLang = propLang || context.lang;
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = {
    FR: {
      alert:
        "Digital Solutions Architect & AI Consultant · Pensée stratégique, solutions concrètes",
      consultation: "RÉSERVER UN APPEL",
      nav: {
        services: "Services",
        projects: "Projets",
        about: "À propos",
        blog: "Blog",
        contact: "Contact",
      },
    },
    EN: {
      alert:
        "Digital Solutions Architect & AI Consultant · Strategic thinking, concrete solutions",
      consultation: "BOOK A CALL",
      nav: {
        services: "Services",
        projects: "Projects",
        about: "About",
        blog: "Blog",
        contact: "Contact",
      },
    },
  }[currentLang];

  const links = [
    { href: "/#services", label: t.nav.services },
    { href: "/#projects", label: t.nav.projects },
    { href: "/#parcours", label: t.nav.about },
    { href: "/blog", label: t.nav.blog },
    { href: "/#contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 w-full font-sans">
      <div className="border-b border-line bg-surface/85 py-1.5 px-4 text-[9px] font-medium tracking-wide text-muted backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 truncate">
            <span className="truncate">{t.alert}</span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="rounded-md border border-line bg-surface2 p-0.5 transition">
              <ThemeToggle />
            </div>

            {/* Language Switcher with active state & persistent sync */}
            <LanguageSwitcher variant="topbar" />
          </div>
        </div>
      </div>

      <div className="mx-1 sm:mx-2 rounded-b-2xl border-x border-b border-line bg-surface/85 shadow-[0_12px_35px_rgba(0,0,0,0.12)] backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo-haddouche.png"
              alt="Logo Oussama Haddouche"
              width={40}
              height={40}
              priority
              className="h-9 w-9 sm:h-10 sm:w-10 shrink-0 object-contain"
            />
            <div className="flex flex-col">
              <span className="font-black text-sm sm:text-base tracking-tight text-ink leading-none">
                OUSSAMA HADDOUCHE
              </span>
              <span className="text-[8px] sm:text-[9px] font-bold text-violet-700 dark:text-violet-300 tracking-wide uppercase mt-1">
                Digital Solutions Architect &bull; AI Consultant
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-[11px] font-semibold text-muted">
            {links.map((l) => {
              const isActive = l.href === "/blog" && pathname.startsWith("/blog");

              return (
                <Link
                  key={l.label}
                  href={l.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-1 transition after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-full after:origin-left after:bg-gradient-to-r after:from-[#7c3aed] after:to-[#d946ef] after:transition-transform ${
                    isActive
                      ? "text-violet-700 after:scale-x-100 dark:text-violet-300"
                      : "text-muted after:scale-x-0 hover:text-violet-700 hover:after:scale-x-100 dark:hover:text-violet-300"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/#contact"
              className="hidden sm:inline-flex px-4 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white hover:brightness-110 text-[10px] font-black uppercase tracking-wide transition-all shadow-[0_4px_20px_rgba(168,85,247,0.3)]"
            >
              {t.consultation}
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-surface2 text-ink border border-line"
              aria-label="Menu"
              aria-expanded={mobileMenuOpen}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={
                    mobileMenuOpen
                      ? "M6 18L18 6M6 6l12 12"
                      : "M4 6h16M4 12h16M4 18h16"
                  }
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden mx-1 sm:mx-2 rounded-b-2xl bg-surface border-x border-b border-line px-6 py-5 backdrop-blur-xl">
          <nav className="flex flex-col gap-3 text-sm font-bold text-ink">
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-violet-700 dark:hover:text-violet-300"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

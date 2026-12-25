"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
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
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const t = {
    FR: {
      alert: "Digital Solutions Architect & AI Consultant",
      desktopTaglineSeparator: " : ",
      desktopTaglineSuffix: "Pensée stratégique, solutions concrètes",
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
      alert: "Digital Solutions Architect & AI Consultant",
      desktopTaglineSeparator: ": ",
      desktopTaglineSuffix: "Strategic thinking, concrete solutions",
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
    { href: "/services", label: t.nav.services },
    { href: "/#projects", label: t.nav.projects },
    { href: "/#parcours", label: t.nav.about },
    { href: "/blog", label: t.nav.blog },
    { href: "/#contact", label: t.nav.contact },
  ];

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        !mobileMenuRef.current?.contains(target) &&
        !menuButtonRef.current?.contains(target)
      ) {
        setMobileMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full font-sans">
      <div className="border-b border-line bg-surface/85 text-muted backdrop-blur-xl">
        <div className="mx-auto box-border flex min-h-[2rem] w-full max-w-full items-center justify-between gap-2 px-3 py-1 font-medium leading-tight tracking-wide sm:px-4 md:h-[clamp(2rem,2.5vw,2.75rem)] md:max-w-[1920px] md:gap-4 md:px-[clamp(0.75rem,2.5vw,3.5rem)] md:py-0 md:text-[clamp(0.625rem,0.72vw,0.85rem)]">
          <div className="flex min-w-0 flex-1 items-center">
            <p className="min-w-0 flex-1 whitespace-nowrap text-[clamp(0.55rem,2.5vw,0.75rem)] leading-tight md:text-[clamp(0.625rem,0.72vw,0.85rem)] md:font-medium">
              <span>{t.alert}</span>
              <span className="hidden md:inline">{t.desktopTaglineSeparator}{t.desktopTaglineSuffix}</span>
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1 md:gap-3">
            <div className="flex items-center rounded-md border border-line bg-surface2 p-0.5 transition">
              <ThemeToggle
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-100 text-slate-700 transition hover:text-amber-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-amber-400 md:h-[clamp(1.6rem,1.9vw,2.15rem)] md:w-[clamp(1.6rem,1.9vw,2.15rem)]"
                iconClassName="h-3.5 w-3.5 md:h-[clamp(0.9rem,1.05vw,1.2rem)] md:w-[clamp(0.9rem,1.05vw,1.2rem)]"
              />
            </div>

            {/* Language Switcher with active state & persistent sync */}
            <LanguageSwitcher variant="topbar" />
          </div>
        </div>
      </div>

      <div className="rounded-b-2xl border-b border-line bg-surface/85 shadow-[0_12px_35px_rgba(0,0,0,0.12)] backdrop-blur-xl">
        <div className="relative mx-auto box-border flex h-14 w-full max-w-full items-center justify-between gap-2 px-3 sm:px-4 md:h-[clamp(4rem,5vw,5.75rem)] md:max-w-[1920px] md:px-[clamp(0.75rem,2.5vw,3.5rem)]">
          <Link href="/" className="flex min-w-0 flex-1 items-center gap-2 overflow-hidden md:flex-none md:gap-3">
            <Image
              src="/logo-haddouche.png"
              alt="Logo Oussama Haddouche"
              width={40}
              height={40}
              priority
              className="h-7 w-7 shrink-0 object-contain sm:h-8 sm:w-8 md:h-[clamp(2rem,2.5vw,2.85rem)] md:w-[clamp(2rem,2.5vw,2.85rem)]"
            />
            <div className="flex min-w-0 overflow-hidden flex-col">
              <span className="whitespace-nowrap text-[clamp(0.75rem,3.4vw,1rem)] font-bold leading-tight tracking-tight text-ink md:text-[clamp(0.9rem,1.15vw,1.35rem)] md:font-black md:leading-none">
                OUSSAMA HADDOUCHE
              </span>
              <span className="mt-1 block whitespace-nowrap text-[clamp(0.38rem,1.75vw,0.62rem)] font-semibold leading-tight tracking-tight text-violet-700 dark:text-violet-300 sm:tracking-normal md:text-[clamp(0.5rem,0.65vw,0.78rem)] md:whitespace-nowrap">
                Digital Solutions Architect &bull; AI Consultant
              </span>
            </div>
          </Link>

          <nav className="hidden items-center whitespace-nowrap font-semibold text-muted md:flex md:gap-[clamp(0.85rem,1.9vw,2.5rem)] md:text-[clamp(0.8rem,0.95vw,1.125rem)]">
            {links.map((l) => {
              const isActive = l.href === "/blog" && pathname.startsWith("/blog");

              return (
                <Link
                  key={l.label}
                  href={l.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative shrink-0 whitespace-nowrap py-1 transition after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-full after:origin-left after:bg-gradient-to-r after:from-[#7c3aed] after:to-[#d946ef] after:transition-transform ${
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
              className="hidden shrink-0 whitespace-nowrap rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-[0_4px_20px_rgba(168,85,247,0.3)] transition-all hover:brightness-110 md:inline-flex md:px-[clamp(0.85rem,1.35vw,1.75rem)] md:py-[clamp(0.45rem,0.65vw,0.8rem)] md:text-[clamp(0.68rem,0.82vw,0.95rem)] font-black uppercase tracking-wide"
            >
              {t.consultation}
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white/80 text-zinc-900 md:hidden dark:border-white/15 dark:bg-white/5 dark:text-white"
              aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          ref={mobileMenuRef}
          id="mobile-navigation"
          className="absolute left-0 right-0 top-full z-50 border-b border-line bg-surface px-4 py-5 shadow-2xl md:hidden"
        >
          <nav className="flex flex-col text-base font-bold text-ink">
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full rounded-lg px-3 py-3 hover:bg-surface2 hover:text-violet-700 dark:hover:text-violet-300"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-3 flex w-full items-center justify-center rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-3 text-xs font-black uppercase tracking-wide text-white"
          >
            {t.consultation}
          </Link>
        </div>
      )}
    </header>
  );
}

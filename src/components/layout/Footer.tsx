"use client";

import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Briefcase, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

type Lang = "fr" | "en";

const T = {
  fr: {
    ctaTitle: "Prêt à transformer votre présence digitale ?",
    ctaDesc:
      "Discutons de votre projet digital, d'intégration IA ou de consulting.",
    ctaPrimary: "VOIR LES PROJETS →",
    ctaSecondary: "ME CONTACTER",
    about:
      "Solutions digitales, consulting IA et architectures modernes. Transformer les idées en systèmes performants.",
    cols: {
      pillars: "Piliers",
      resources: "Ressources",
      company: "À propos",
      contact: "Contact",
    },
    pillars: [
      ["Solutions Web & Cloud", "/#service-cloud"],
      ["Intelligence Artificielle", "/#service-ia"],
      ["Architecture Digitale", "/#service-architecture"],
    ],
    resources: [
      ["Blog & Articles", "/blog"],
      ["Projets & Réalisations", "/projects"],
    ],
    company: [
      ["À propos", "/#about"],
      ["Services", "/#services"],
      ["Parcours", "/#parcours"],
    ],
    location: "Maroc",
    status: "Digital Solutions Architect & AI Consultant",
    whatsapp: "Écrire sur WhatsApp",
    stack: "Construit avec",
    rights: "Tous droits réservés.",
    top: "Haut de page",
    legal: "KaTeX • Markdown",
  },
  en: {
    ctaTitle: "Ready to elevate your digital strategy?",
    ctaDesc:
      "Let's discuss your digital project, AI integration, or consulting needs.",
    ctaPrimary: "VIEW PROJECTS →",
    ctaSecondary: "GET IN TOUCH",
    about:
      "Digital solutions, AI consulting, and modern software architectures. Turning ideas into high-performance systems.",
    cols: {
      pillars: "Pillars",
      resources: "Resources",
      company: "About",
      contact: "Contact",
    },
    pillars: [
      ["Web & Cloud Solutions", "/#service-cloud"],
      ["Artificial Intelligence", "/#service-ia"],
      ["Digital Architecture", "/#service-architecture"],
    ],
    resources: [
      ["Blog & Articles", "/blog"],
      ["Projects & Portfolio", "/projects"],
    ],
    company: [
      ["À propos", "/#about"],
      ["Services", "/#services"],
      ["Journey / Parcours", "/#parcours"],
    ],
    location: "Morocco",
    status: "Digital Solutions Architect & AI Consultant",
    whatsapp: "Message on WhatsApp",
    stack: "Built with",
    rights: "All rights reserved.",
    top: "Back to top",
    legal: "KaTeX • Markdown",
  },
} as const;

type SocialIconName = "linkedin" | "github" | "email" | "whatsapp";

const SOCIALS: {
  label: string;
  icon: SocialIconName;
  href: string;
  hover: string;
}[] = [
  {
    label: "LinkedIn",
    icon: "linkedin",
    href: "https://www.linkedin.com/in/oussama-haddouche-/",
    hover: "hover:bg-[#0a66c2]",
  },
  {
    label: "GitHub",
    icon: "github",
    href: "https://github.com/Ousshadd",
    hover: "hover:bg-slate-600 dark:hover:bg-slate-700",
  },
  {
    label: "Email",
    icon: "email",
    href: "mailto:oussama.haddouche013@gmail.com",
    hover: "hover:bg-red-600",
  },
  {
    label: "WhatsApp",
    icon: "whatsapp",
    href: "https://wa.me/212691885701",
    hover: "hover:bg-emerald-600",
  },
];

const SOCIAL_ICON_PATHS: Record<Exclude<SocialIconName, "email">, string> = {
  linkedin:
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.553V9h3.566v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z",
  github:
    "M12 .297a12 12 0 0 0-3.794 23.39c.6.111.82-.261.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.776.42-1.305.762-1.605-2.665-.304-5.466-1.334-5.466-5.931 0-1.31.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.301 1.23a11.49 11.49 0 0 1 6.006 0c2.292-1.552 3.297-1.23 3.297-1.23.655 1.653.243 2.874.12 3.176.77.84 1.233 1.911 1.233 3.221 0 4.609-2.806 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.216.694.825.576A12 12 0 0 0 12 .297Z",
  whatsapp:
    "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 1 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z",
};

const STACK = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "Prisma 7",
  "MariaDB",
  "KaTeX",
  "Docker",
];

function FooterContent() {
  const searchParams = useSearchParams();
  const { lang: contextLang } = useLanguage();

  const urlLang = searchParams?.get("lang")?.toLowerCase();
  const activeLang: Lang =
    urlLang === "fr" || urlLang === "en"
      ? (urlLang as Lang)
      : contextLang === "EN"
        ? "en"
        : "fr";

  const t = T[activeLang];
  const suffix = activeLang === "fr" ? "?lang=fr" : "";
  const year = new Date().getFullYear();

  const href = (path: string) => {
    if (!suffix) return path;
    const [base, hash] = path.split("#");
    return `${base}${suffix}${hash ? `#${hash}` : ""}`;
  };

  const linkClass =
    "text-muted hover:text-brand-red dark:hover:text-white transition-colors inline-flex items-center gap-1.5 group";

  const column = (
    title: string,
    items: readonly (readonly [string, string])[],
  ) => (
    <div>
      <h3 className="text-[11px] font-black uppercase tracking-widest text-ink mb-4 flex items-center gap-2">
        <span className="h-0.5 w-4 bg-brand-red rounded" />
        {title}
      </h3>
      <ul className="space-y-2.5 text-sm font-medium">
        {items.map(([label, path]) => (
          <li key={label}>
            <Link href={href(path)} className={linkClass}>
              <span className="text-brand-red opacity-0 -ml-3 group-hover:opacity-100 group-hover:ml-0 transition-all">
                ›
              </span>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className="w-full bg-surface text-ink font-sans transition-colors duration-200">
      {/* CTA band */}
      <div className="mx-1 sm:mx-2 mt-1 rounded-2xl border border-line border-t-4 border-t-brand-red bg-surface shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-ink">
              {t.ctaTitle}
            </h2>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              {t.ctaDesc}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <Link
              href={href("/projects")}
              className="inline-flex items-center justify-center rounded-xl border-2 border-purple-600 bg-white px-7 py-3.5 text-center text-xs font-black uppercase tracking-wider text-purple-700 transition-colors hover:border-purple-600 hover:bg-purple-50 dark:border-purple-500 dark:bg-transparent dark:text-purple-400 dark:hover:bg-purple-500/10"
            >
              {t.ctaPrimary}
            </Link>
            <Link
              href={href("/#contact")}
              className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-7 py-3.5 text-center text-xs font-black uppercase tracking-wider text-white shadow-md shadow-purple-500/20 transition-all hover:brightness-110"
            >
              {t.ctaSecondary}
            </Link>
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-5">
            <Link href={href("/")} className="flex items-center gap-3">
              <Image
                src="/logo-haddouche.png"
                alt="Logo OH d’Oussama Haddouche"
                width={44}
                height={44}
                className="h-11 w-11 shrink-0 rounded-lg object-cover"
              />
              <div className="flex flex-col">
                <span className="font-black text-lg tracking-tight leading-none text-ink">
                  OUSSAMA HADDOUCHE
                </span>
                <span className="text-[10px] font-extrabold text-brand-orange tracking-wider uppercase mt-1">
                  Digital Solutions Architect &bull; AI Consultant
                </span>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-muted max-w-sm">
              {t.about}
            </p>

            <div className="flex items-center gap-2.5">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.icon === "email" ? undefined : "_blank"}
                  rel={s.icon === "email" ? undefined : "noreferrer"}
                  aria-label={s.label}
                  title={s.label}
                  className={`flex h-10 w-10 items-center justify-center rounded-lg bg-surface2 border border-line text-ink hover:text-white transition ${s.hover}`}
                >
                  {s.icon === "email" ? (
                    <Mail aria-hidden="true" className="h-5 w-5" />
                  ) : (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="h-5 w-5 fill-current"
                    >
                      <path d={SOCIAL_ICON_PATHS[s.icon]} />
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-2">
            {column(t.cols.pillars, t.pillars)}
          </div>
          <div className="lg:col-span-2">
            {column(t.cols.resources, t.resources)}
          </div>
          <div className="lg:col-span-2">
            {column(t.cols.company, t.company)}
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-black uppercase tracking-widest text-ink mb-4 flex items-center gap-2">
              <span className="h-0.5 w-4 bg-brand-red rounded" />
              {t.cols.contact}
            </h3>
            <ul className="space-y-3 text-sm text-muted">
              <li className="flex gap-2">
                <MapPin
                  aria-hidden="true"
                  size={16}
                  strokeWidth={1.75}
                  className="mt-0.5 shrink-0 text-violet-500 dark:text-violet-300"
                />
                <span>{t.location}</span>
              </li>
              <li className="flex gap-2">
                <Briefcase
                  aria-hidden="true"
                  size={16}
                  strokeWidth={1.75}
                  className="mt-0.5 shrink-0 text-violet-500 dark:text-violet-300"
                />
                <span>{t.status}</span>
              </li>
              <li>
                <a
                  href="https://wa.me/212691885701"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 mt-1 px-3.5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black transition shadow-sm"
                >
                  <svg
                    className="w-4 h-4 fill-current shrink-0"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  <span>{t.whatsapp}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mt-14 pt-8 border-t border-line flex flex-col md:flex-row md:items-center gap-4">
          <span className="text-[11px] font-black uppercase tracking-widest text-muted">
            {t.stack}
          </span>
          <div className="flex flex-wrap gap-2">
            {STACK.map((s) => (
              <span
                key={s}
                className="px-2.5 py-1 rounded-md bg-surface2 border border-line text-[11px] font-mono text-muted hover:border-brand-red/60 transition"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-line bg-surface2/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
          <p>
            &copy; {year} Oussama Haddouche. {t.rights}
          </p>
          <div className="font-mono text-[11px]">
            <span>{t.legal}</span>
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1.5 font-bold text-muted hover:text-brand-red transition"
          >
            {t.top} <span aria-hidden>↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

export default function Footer() {
  return (
    <Suspense
      fallback={
        <footer className="w-full h-64 bg-surface border-t-4 border-brand-red animate-pulse" />
      }
    >
      <FooterContent />
    </Suspense>
  );
}

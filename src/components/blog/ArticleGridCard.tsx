"use client";

import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Cloud,
  Clock3,
  Cpu,
  LockKeyhole,
  Network,
  ShieldCheck,
  Trophy,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Shared types                                                       */
/* ------------------------------------------------------------------ */

export interface ArticleCardData {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  categoryTitle: string;
  pillarSlug: string;
  categorySlug: string;
  bannerIcon?: "network" | "cloud";
  tags?: string[];
  linkable?: boolean;
  readingTimeMinutes?: number;
  isNew?: boolean;
  isFeatured?: boolean;
  createdAt?: string;
  author?: {
    name: string;
    role: string;
    avatarUrl?: string;
  };
  authors?: {
    initials: string;
    name: string;
  }[];
  presentation?: "llm";
}

/* ------------------------------------------------------------------ */
/*  Carte 1 — Article Technique                                        */
/* ------------------------------------------------------------------ */

interface ArticleGridCardProps {
  article: ArticleCardData;
  lang: "FR" | "EN";
}

export default function ArticleGridCard({
  article,
  lang,
}: ArticleGridCardProps) {
  const href = `/${article.pillarSlug}/${article.categorySlug}/${article.slug}`;
  const readingTime = article.readingTimeMinutes;
  const isLlmCard = article.presentation === "llm";
  const isFr = lang === "FR";

  const formattedDate = article.createdAt
    ? new Intl.DateTimeFormat(isFr ? "fr-FR" : "en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }).format(new Date(article.createdAt))
    : null;

  const author = article.author || {
    name: "Oussama Haddouche",
    role: "Digital Solutions Architect & AI Consultant",
  };
  const featuredTitle = isFr
    ? "LLM local sans GPU : retour d'architecture"
    : "Local LLM without a GPU: an architecture review";
  const featuredBodyTitle = isFr
    ? "Déployer un LLM local sans GPU en production"
    : "Deploying a local LLM without a GPU in production";
  const featuredExcerpt = isFr
    ? "Découvrez comment orchestrer un grand modèle de langage en local sans carte graphique dédiée, grâce aux architectures quantifiées."
    : "Learn how to orchestrate a large language model locally without a dedicated graphics card, using quantized architectures.";

  /* LLM-featured hero card */
  if (isLlmCard) {
    return (
      <article className="group flex h-full min-h-[420px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-purple-500/40 dark:border-white/[0.08] dark:bg-[#181520] dark:shadow-none">
        {/* Thumbnail ~45% */}
        <div className="relative h-48 shrink-0 overflow-hidden bg-gradient-to-r from-[#181520] via-[#29113f] to-[#7c3aed] p-6">
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "radial-gradient(circle, #ffffff 1px, transparent 1px)",
              backgroundSize: "16px 16px",
            }}
          />
          <div className="absolute left-5 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-slate-950/70 text-slate-100">
            <LockKeyhole className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="relative z-10 pt-8">
            <div className="text-[9px] font-black uppercase tracking-[0.08em] text-violet-300">
              {isFr ? "IA souveraine" : "Sovereign AI"}
            </div>
            <Link
              href={href}
              className="mt-2 block max-w-[66%] text-lg font-black leading-[1.12] text-white"
            >
              {featuredTitle}
            </Link>
          </div>
          <div className="absolute right-5 top-1/2 z-10 flex h-20 w-20 -translate-y-1/2 flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-white backdrop-blur-md">
            <BrainCircuit className="h-8 w-8 text-fuchsia-200" aria-hidden="true" />
            <span className="mt-1 text-[9px] font-black">IA &amp; RAG</span>
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <div className="mb-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.08em] text-muted">
              <span className="text-violet-700 dark:text-violet-300">
                {isFr ? "IA souveraine" : "Sovereign AI"}
              </span>
              <span className="text-muted">
                • 🕒 {readingTime ?? 7} MIN
              </span>
            </div>
            <h2 className="text-xl font-bold leading-[1.16] text-ink">
              <Link
                href={href}
                className="transition-colors hover:text-violet-700 dark:hover:text-violet-300"
              >
                {featuredBodyTitle}
              </Link>
            </h2>
            <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-muted">
              {featuredExcerpt}
            </p>
          </div>

          {/* Footer */}
          <div className="mt-4 border-t border-line pt-4">
            <div className="mb-3 flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-tr from-violet-700 to-fuchsia-500 text-[8px] font-black text-white">
                OH
              </div>
              <span className="text-[11px] font-bold text-ink">
                {isFr ? "Par O. Haddouche" : "By O. Haddouche"}
              </span>
            </div>
            <div className="flex flex-wrap gap-2 text-[10px] font-bold text-muted">
              {["#LLM", "#FastAPI", "#RAG"].map((tag) => (
                <span key={tag} className="rounded-full bg-surface2 px-2 py-1">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>
    );
  }

  /* Standard article card */
  return (
    <article className="group flex h-full min-h-[420px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-purple-500/40 dark:border-white/[0.08] dark:bg-[#181520] dark:shadow-none">
      {/* Thumbnail */}
      <div className="relative h-48 w-full select-none overflow-hidden bg-gradient-to-r from-[#181520] via-[#29113f] to-[#7c3aed] p-5">
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
        />
        <div className="absolute left-5 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-slate-950/70 text-slate-100">
          <LockKeyhole className="h-4 w-4" aria-hidden="true" />
        </div>

        {(article.isNew || article.isFeatured) && (
          <div className="absolute right-2 top-2 z-20 rounded-md bg-fuchsia-600 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-white shadow-lg">
            {article.isFeatured
              ? "Tech Arena"
              : isFr
                ? "Nouveau"
                : "New"}
          </div>
        )}

        <div className="relative z-10 max-w-[68%] space-y-2 pt-16">
          <span className="text-[10px] font-black uppercase tracking-[0.08em] text-violet-300">
            {article.categoryTitle}
          </span>
          <h3 className="line-clamp-3 text-base font-black leading-[1.18] text-white sm:text-lg">
            {article.title}
          </h3>
        </div>

        <div className="absolute right-5 top-1/2 z-10 flex h-20 w-20 -translate-y-1/2 flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-white shadow-2xl backdrop-blur-md">
          {article.bannerIcon === "network" ? (
            <Network className="h-9 w-9 text-fuchsia-300" />
          ) : article.bannerIcon === "cloud" ? (
            <Cloud className="h-9 w-9 text-fuchsia-300" />
          ) : article.pillarSlug === "coding" || article.pillarSlug === "computing" ? (
            <Cpu className="h-9 w-9 text-fuchsia-300" />
          ) : (
            <Trophy className="h-9 w-9 text-fuchsia-300" />
          )}
          <span className="mt-1 max-w-16 text-center text-[8px] font-black uppercase tracking-wider text-slate-100">
            Tech
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="mb-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.08em] text-muted">
            <span>{article.categoryTitle}</span>
            {readingTime && (
              <span className="font-mono">◷ {readingTime} MIN</span>
            )}
          </div>

          <h2 className="line-clamp-2 text-lg font-bold leading-tight text-ink">
            {article.linkable === false ? (
              article.title
            ) : (
              <Link
                href={href}
                className="transition-colors hover:text-violet-700 dark:hover:text-violet-300"
              >
                {article.title}
              </Link>
            )}
          </h2>

          {article.excerpt && (
            <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-muted">
              {article.excerpt}
            </p>
          )}
        </div>

        <div className="mt-4 border-t border-line pt-4">
          {article.authors ? (
            <div className="flex flex-col gap-1.5">
              {article.authors.map((cardAuthor) => (
                <div
                  key={cardAuthor.initials}
                  className="flex items-center gap-2.5"
                >
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-violet-700 to-fuchsia-500 text-[9px] font-black text-white">
                    {cardAuthor.initials}
                  </div>
                  <div className="min-w-0 truncate text-[11px] font-bold text-ink">
                    {isFr ? "Par" : "By"} {cardAuthor.name}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-violet-700 to-fuchsia-500 text-[9px] font-black text-white">
                OH
              </div>
              <div className="min-w-0">
                <div className="truncate text-[11px] font-bold text-ink">
                  {isFr ? "Par" : "By"} {author.name}
                </div>
                {formattedDate && (
                  <div className="text-[9px] text-muted">{formattedDate}</div>
                )}
              </div>
            </div>
          )}
          {article.tags && article.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2 text-[10px] font-bold text-muted">
              {article.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-surface2 px-2 py-1">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/*  Carte 2 — Tech Arena (Build & Simulate)                            */
/* ------------------------------------------------------------------ */

export function TechChallengeCard({
  lang,
  onStart,
}: {
  lang: "FR" | "EN";
  onStart: () => void;
}) {
  const isFr = lang === "FR";

  return (
    <article className="group flex h-full min-h-[420px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-purple-500/40 dark:border-white/[0.08] dark:bg-[#181520] dark:shadow-none">
      {/* Thumbnail */}
      <div className="relative h-48 shrink-0 overflow-hidden bg-gradient-to-r from-slate-950 via-indigo-950 to-fuchsia-700 p-6">
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
        />
        {/* Ribbon */}
        <div className="absolute -left-8 top-4 z-20 w-28 -rotate-45 bg-gradient-to-r from-violet-600 to-fuchsia-600 px-2.5 py-1 text-center text-[8px] font-black uppercase tracking-wider text-white">
          Tech Arena
        </div>
        <div className="relative z-10 pt-8">
          <div className="text-[9px] font-black uppercase tracking-[0.08em] text-slate-300">
            {isFr ? "Défi interactif" : "Interactive challenge"}
          </div>
          <h3 className="mt-2 max-w-[68%] text-lg font-black leading-[1.12] text-white">
            {isFr ? (
              <>Architecte Challenge&nbsp;:<br />Testez votre stack</>
            ) : (
              <>Architect Challenge:<br />Test your stack</>
            )}
          </h3>
          <div className="mt-3 text-[10px] font-bold text-slate-300">
            {isFr
              ? "⚡ 3 missions · Simulation temps réel"
              : "⚡ 3 missions · Real-time simulation"}
          </div>
        </div>
        <div className="absolute right-5 top-1/2 z-10 flex h-20 w-20 -translate-y-1/2 flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-white backdrop-blur-md">
          <Trophy className="h-8 w-8 fill-amber-400 text-amber-300" aria-hidden="true" />
          <span className="mt-1 text-[9px] font-black">LAB</span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.08em] text-muted">
          <span>
            {isFr ? "Mini-jeu • 3 missions" : "Mini-game • 3 missions"}
          </span>
        </div>
        <h2 className="text-xl font-bold leading-[1.16] text-ink">
          {isFr
            ? "Build & Simulate : Puzzle d'Architecture"
            : "Build & Simulate: Architecture Puzzle"}
        </h2>
        <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-muted">
          {isFr
            ? "Assemblez les briques techniques, mesurez la latence et le budget, puis simulez votre architecture en production."
            : "Assemble technical components, measure latency and cost, then simulate your architecture in production."}
        </p>
        <button
          type="button"
          onClick={onStart}
          className="mt-auto flex h-11 w-full items-center justify-center rounded-xl border border-purple-500/60 text-xs font-bold uppercase tracking-[0.06em] text-violet-800 transition hover:bg-violet-500/10 dark:text-violet-300"
        >
          {isFr ? "Lancer le défi" : "Start the challenge"}
          <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/*  Carte 3 — Diagnostic B2B                                           */
/* ------------------------------------------------------------------ */

export function DiagnosticCard({
  lang,
}: {
  lang: "FR" | "EN";
}) {
  const isFr = lang === "FR";

  const benefits = isFr
    ? [
        "Évaluation de votre maturité Data & IA",
        "Audit de conformité, sécurité & souveraineté",
        "Rapport d'architecture personnalisé",
      ]
    : [
        "Assessment of your Data & AI maturity",
        "Compliance, security & sovereignty review",
        "A tailored architecture report",
      ];

  return (
    <article className="group flex h-full min-h-[420px] flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-purple-500/40 dark:border-white/[0.08] dark:bg-[#181520] dark:shadow-none">
      <div>
        {/* Header badges */}
        <div className="mb-6 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-3 py-1.5 text-[10px] font-black uppercase tracking-wide text-violet-800 dark:bg-violet-950/60 dark:text-violet-200">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            {isFr ? "Diagnostic B2B • Gratuit" : "B2B diagnostic • Free"}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-surface2 px-2.5 py-1.5 text-[10px] font-semibold text-muted">
            <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
            3 min
          </span>
        </div>

        {/* Title */}
        <h2 className="text-center text-2xl font-bold leading-snug tracking-tight text-ink">
          {isFr
            ? "Votre entreprise est-elle prête pour une IA souveraine ?"
            : "Is your company ready for sovereign AI?"}
        </h2>

        {/* Benefits */}
        <ul className="my-6 space-y-3">
          {benefits.map((benefit) => (
            <li
              key={benefit}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-ink"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-violet-300"
                aria-hidden="true"
              />
              {benefit}
            </li>
          ))}
        </ul>

        {/* Note */}
        <p className="text-center text-xs leading-relaxed text-muted">
          {isFr
            ? "Obtenez un score de maturité et des recommandations adaptées à vos besoins en production."
            : "Get a maturity score and recommendations tailored to your production needs."}
        </p>
      </div>

      {/* CTA */}
      <Link
        href="/blog/diagnostic-b2b"
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#d946ef] px-4 py-3.5 text-xs font-semibold uppercase tracking-wide text-white shadow-[0_8px_24px_rgba(168,85,247,0.24)] transition hover:brightness-110"
      >
        {isFr ? "Lancer le diagnostic" : "Start the diagnostic"}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </article>
  );
}

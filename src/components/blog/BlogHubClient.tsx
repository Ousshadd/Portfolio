"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import ArticleGridCard, {
  type ArticleCardData,
} from "@/components/blog/ArticleGridCard";

interface BlogHubClientProps {
  articlesFr: ArticleCardData[];
  articlesEn: ArticleCardData[];
}

type BlogFilter =
  | "ALL"
  | "SOVEREIGN_AI"
  | "RAG_LLM"
  | "ARCHITECTURE_DATA"
  | "PRODUCTION_FINOPS";

const supplementalArticlesByLanguage: Record<"FR" | "EN", ArticleCardData[]> = {
  FR: [
    {
      id: "supplemental-governance-si",
      slug: "gouvernance-systemes-information",
      title: "Gouvernance des systèmes d'information",
      excerpt:
        "Alignez le SI sur les objectifs métier, renforcez la conformité et maîtrisez les risques grâce à une gouvernance IT claire.",
      categoryTitle: "GOUVERNANCE DES SI",
      pillarSlug: "computing",
      categorySlug: "governance",
      bannerIcon: "network",
      author: {
        name: "O. Haddouche",
        role: "Digital Solutions Architect & AI Consultant",
      },
      tags: ["#Gouvernance", "#SI", "#Architecture"],
      linkable: false,
    },
    {
      id: "supplemental-cloud-architecture",
      slug: "architectures-cloud-performance-couts",
      title: "Architectures Cloud : performance et maîtrise des coûts",
      excerpt:
        "Optimisez les performances et le scaling de vos architectures Cloud tout en pilotant les dépenses avec une approche FinOps.",
      categoryTitle: "CLOUD",
      pillarSlug: "computing",
      categorySlug: "cloud",
      bannerIcon: "cloud",
      authors: [
        { initials: "OH", name: "O. Haddouche" },
        { initials: "AE", name: "Adnane ELHARTI" },
      ],
      tags: ["#Cloud", "#FinOps", "#Architecture"],
      linkable: false,
    },
  ],
  EN: [
    {
      id: "supplemental-governance-si",
      slug: "gouvernance-systemes-information",
      title: "Information Systems Governance",
      excerpt:
        "Align IT with business goals, strengthen compliance, and manage risk through clear IT governance.",
      categoryTitle: "IT GOVERNANCE",
      pillarSlug: "computing",
      categorySlug: "governance",
      bannerIcon: "network",
      author: {
        name: "O. Haddouche",
        role: "Digital Solutions Architect & AI Consultant",
      },
      tags: ["#Governance", "#IT", "#Architecture"],
      linkable: false,
    },
    {
      id: "supplemental-cloud-architecture",
      slug: "architectures-cloud-performance-couts",
      title: "Cloud Architectures: Performance and Cost Control",
      excerpt:
        "Optimize performance and scaling while controlling cloud spend with a practical FinOps approach.",
      categoryTitle: "CLOUD",
      pillarSlug: "computing",
      categorySlug: "cloud",
      bannerIcon: "cloud",
      authors: [
        { initials: "OH", name: "O. Haddouche" },
        { initials: "AE", name: "Adnane ELHARTI" },
      ],
      tags: ["#Cloud", "#FinOps", "#Architecture"],
      linkable: false,
    },
  ],
};

function matchesArticleFilter(
  article: ArticleCardData,
  filter: Exclude<BlogFilter, "ALL">,
): boolean {
  const searchText = [
    article.title,
    article.excerpt ?? "",
    article.categoryTitle,
    article.categorySlug,
    article.pillarSlug,
    ...(article.tags ?? []),
  ]
    .join(" ")
    .toLowerCase();

  switch (filter) {
    case "SOVEREIGN_AI":
      return (
        article.presentation === "llm" ||
        searchText.includes("ia souveraine") ||
        searchText.includes("sovereign ai")
      );
    case "RAG_LLM":
      return article.presentation === "llm" || /\b(rag|llm)\b/i.test(searchText);
    case "ARCHITECTURE_DATA":
      return (
        article.bannerIcon === "network" ||
        [
          "architecture",
          "architectures",
          "data",
          "gouvernance",
          "governance",
          "computing",
          "cloud",
        ].some((term) => searchText.includes(term))
      );
    case "PRODUCTION_FINOPS":
      return [
        "finops",
        "production",
        "cloud",
        "performance",
        "scaling",
        "coût",
        "cout",
        "cost",
      ].some((term) => searchText.includes(term));
    default:
      return false;
  }
}

export default function BlogHubClient({
  articlesFr,
  articlesEn,
}: BlogHubClientProps) {
  const { lang } = useLanguage();
  const isFr = lang === "FR";
  const [selectedCategory, setSelectedCategory] = useState<BlogFilter>("ALL");

  const articles = isFr ? articlesFr : articlesEn;
  const supplementalArticles = supplementalArticlesByLanguage[lang].filter(
    (supplementalArticle) =>
      !articles.some(
        (article) =>
          article.slug === supplementalArticle.slug ||
          article.title === supplementalArticle.title,
      ),
  );
  const allArticles = [...articles, ...supplementalArticles];
  const filteredArticles =
    selectedCategory === "ALL"
      ? allArticles
      : allArticles.filter((article) =>
          matchesArticleFilter(article, selectedCategory),
        );

  const filters: { id: BlogFilter; label: string }[] = [
    { id: "ALL", label: isFr ? "Tous" : "All" },
    { id: "SOVEREIGN_AI", label: isFr ? "IA Souveraine" : "Sovereign AI" },
    { id: "RAG_LLM", label: "RAG & LLM" },
    { id: "ARCHITECTURE_DATA", label: "Architecture & Data" },
    { id: "PRODUCTION_FINOPS", label: "Production & FinOps" },
  ];

  return (
    <div className="min-h-screen bg-[#f6f5f9] px-4 py-8 font-sans text-[#111827] transition-colors duration-200 dark:bg-[#0f0d15] dark:text-white sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">
            <span className="h-px w-6 bg-gradient-to-r from-[#7c3aed] to-[#d946ef]" />
            {isFr
              ? "Architecture · IA · Ingénierie"
              : "Architecture · AI · Engineering"}
          </div>
          <h1 className="text-3xl font-black tracking-tight text-violet-600 dark:text-violet-400 sm:text-4xl">
            Blog
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#4b5563] dark:text-[#9ca3af] sm:text-base">
            {isFr
              ? "Articles, retours d'expérience et analyses pour concevoir des systèmes numériques utiles, fiables et souverains."
              : "Articles and field notes on building useful, reliable, and sovereign digital systems."}
          </p>
        </header>

        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <nav
            aria-label={
              isFr ? "Filtres thématiques des articles" : "Article topic filters"
            }
            className="-mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-1 sm:px-0 sm:pb-0"
          >
            <div className="flex w-max min-w-full gap-2 sm:min-w-0">
              {filters.map(({ id, label }) => {
                const active = selectedCategory === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(id)}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition-all duration-200 ${
                      active
                        ? "border-transparent bg-gradient-to-r from-[#7c3aed] to-[#d946ef] text-white shadow-[0_6px_20px_rgba(168,85,247,0.25)]"
                        : "border-gray-200 bg-white/70 text-gray-600 hover:border-purple-300 hover:text-violet-700 dark:border-white/[0.12] dark:bg-[#19243a] dark:text-slate-200 dark:hover:border-violet-400/60 dark:hover:text-violet-200"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </nav>
          <p
            aria-live="polite"
            className="shrink-0 self-end text-xs font-medium text-[#6b7280] dark:text-[#9ca3af] sm:self-auto"
          >
            {filteredArticles.length}{" "}
            {isFr
              ? filteredArticles.length === 1
                ? "article"
                : "articles"
              : filteredArticles.length === 1
                ? "article"
                : "articles"}
          </p>
        </div>

        <section
          aria-label={isFr ? "Articles" : "Articles"}
          className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredArticles.length > 0 ? (
            filteredArticles.map((article) => (
              <ArticleGridCard
                key={article.id}
                article={article}
                lang={lang}
              />
            ))
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white px-6 py-12 text-center shadow-sm dark:border-white/[0.08] dark:bg-[#181520]">
              <p className="text-sm font-semibold text-[#374151] dark:text-slate-200">
                {isFr
                  ? "Aucun article ne correspond à ce filtre."
                  : "No articles match this filter."}
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory("ALL")}
                className="mt-4 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#d946ef] px-4 py-2.5 text-xs font-semibold text-white transition hover:brightness-110"
              >
                {isFr ? "Réinitialiser les filtres" : "Reset filters"}
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

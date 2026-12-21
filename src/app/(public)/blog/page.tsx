import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import BlogHubClient from "@/components/blog/BlogHubClient";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Articles, retours d'expérience et analyses autour de l'architecture logicielle, de l'IA et de l'ingénierie numérique.",
};

// Fonction utilitaire externe : évite l'appel direct d'une fonction impure dans le rendu du composant
function isRecentArticle(createdAt: Date, maxDays = 14): boolean {
  const diffTime = Math.abs(
    new Date().getTime() - new Date(createdAt).getTime(),
  );
  const diffDays = diffTime / (1000 * 60 * 60 * 24);
  return diffDays < maxDays;
}

async function getPublishedArticles() {
  return prisma.article.findMany({
    where: { published: true },
    include: {
      category: {
        include: {
          pillar: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });
}

function parseTags(tags: string | null): string[] {
  if (!tags) return [];
  try {
    const parsed = JSON.parse(tags);
    return Array.isArray(parsed)
      ? parsed.filter((tag): tag is string => typeof tag === "string")
      : [];
  } catch {
    return [];
  }
}

function parseAuthors(
  authors: string | null,
): { initials: string; name: string }[] | undefined {
  if (!authors) return undefined;
  try {
    const parsed = JSON.parse(authors);
    if (!Array.isArray(parsed)) return undefined;
    const validAuthors = parsed.filter(
      (author): author is { initials: string; name: string } =>
        typeof author === "object" &&
        author !== null &&
        typeof author.initials === "string" &&
        typeof author.name === "string",
    );
    return validAuthors.length > 0 ? validAuthors : undefined;
  } catch {
    return undefined;
  }
}

const articleOrder = [
  "llm-local-sans-gpu",
  "gouvernance-systemes-information",
  "architectures-cloud-performance-couts",
];

export default async function BlogHubPage() {
  const articles = (await getPublishedArticles()).sort(
    (a, b) => {
      const aIndex = articleOrder.indexOf(a.slug);
      const bIndex = articleOrder.indexOf(b.slug);
      return (
        (aIndex === -1 ? articleOrder.length : aIndex) -
        (bIndex === -1 ? articleOrder.length : bIndex)
      );
    },
  );

  const articlesFr = articles.map((a) => ({
    id: a.id,
    slug: a.slug,
    title: a.titleFr,
    excerpt: a.excerptFr,
    categoryTitle: a.category.titleFr,
    pillarSlug: a.category.pillar.slug,
    categorySlug: a.category.slug,
    createdAt: a.createdAt.toISOString(),
    tags: parseTags(a.tags),
    readingTimeMinutes: a.readingTimeMinutes ?? undefined,
    authors: parseAuthors(a.authors) ?? undefined,
    bannerIcon:
      a.category.slug === "governance"
        ? ("network" as const)
        : a.category.slug === "cloud"
          ? ("cloud" as const)
          : undefined,
    isNew: isRecentArticle(a.createdAt),
    isFeatured: a.slug.includes("contraposee"),
  }));

  const articlesEn = articles.map((a) => ({
    id: a.id,
    slug: a.slug,
    title: a.titleEn || a.titleFr,
    excerpt: a.excerptEn || a.excerptFr,
    categoryTitle: a.category.titleEn,
    pillarSlug: a.category.pillar.slug,
    categorySlug: a.category.slug,
    createdAt: a.createdAt.toISOString(),
    tags: parseTags(a.tags),
    readingTimeMinutes: a.readingTimeMinutes ?? undefined,
    authors: parseAuthors(a.authors) ?? undefined,
    bannerIcon:
      a.category.slug === "governance"
        ? ("network" as const)
        : a.category.slug === "cloud"
          ? ("cloud" as const)
          : undefined,
    isNew: isRecentArticle(a.createdAt),
    isFeatured: a.slug.includes("contraposee"),
  }));

  return (
    <BlogHubClient
      articlesFr={articlesFr}
      articlesEn={articlesEn}
    />
  );
}

import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import BlogHubClient from "@/components/blog/BlogHubClient";

export const dynamic = "force-dynamic";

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

export default async function BlogHubPage() {
  let articles: Awaited<ReturnType<typeof getPublishedArticles>> = [];
  try {
    articles = await getPublishedArticles();
  } catch (error) {
    console.error("[BlogHubPage] Database query failed:", error);
  }

  const articlesFr = articles.map((a, index) => ({
    id: a.id,
    slug: a.slug,
    title: a.titleFr,
    excerpt: a.excerptFr,
    categoryTitle: a.category.titleFr,
    pillarSlug: a.category.pillar.slug,
    categorySlug: a.category.slug,
    createdAt: a.createdAt.toISOString(),
    readingTimeMinutes: index === 0 ? 7 : undefined,
    isNew: isRecentArticle(a.createdAt),
    isFeatured: a.slug.includes("contraposee"),
    presentation: index === 0 ? ("llm" as const) : undefined,
  }));

  const articlesEn = articles.map((a, index) => ({
    id: a.id,
    slug: a.slug,
    title: a.titleEn || a.titleFr,
    excerpt: a.excerptEn || a.excerptFr,
    categoryTitle: a.category.titleEn,
    pillarSlug: a.category.pillar.slug,
    categorySlug: a.category.slug,
    createdAt: a.createdAt.toISOString(),
    readingTimeMinutes: index === 0 ? 7 : undefined,
    isNew: isRecentArticle(a.createdAt),
    isFeatured: a.slug.includes("contraposee"),
    presentation: index === 0 ? ("llm" as const) : undefined,
  }));

  return (
    <BlogHubClient
      articlesFr={articlesFr}
      articlesEn={articlesEn}
    />
  );
}

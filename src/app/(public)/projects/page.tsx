import type { Metadata } from "next";
import { type BasePageProps, resolveLocale } from "@/types/content";
import ProjectsClient from "./ProjectsClient";

export async function generateMetadata({
  searchParams,
}: BasePageProps): Promise<Metadata> {
  const { lang } = await searchParams;
  const locale = resolveLocale(lang);

  return {
    title:
      locale === "fr"
        ? "Projets & Algorithmes | Portfolio"
        : "Projects & Algorithms | Portfolio",
    description:
      locale === "fr"
        ? "Applications logicielles, plateformes éducatives et implémentations algorithmiques."
        : "Software applications, educational platforms, and algorithmic implementations.",
  };
}

export default async function ProjectsPage({ searchParams }: BasePageProps) {
  const { lang } = await searchParams;
  const locale = resolveLocale(lang);

  return <ProjectsClient initialLocale={locale} />;
}

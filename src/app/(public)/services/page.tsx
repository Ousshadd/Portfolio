import type { Metadata } from "next";
import { resolveLocale } from "@/types/content";
import ServicesClient from "./ServicesClient";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}): Promise<Metadata> {
  const params = await searchParams;
  const isFr = resolveLocale(params.lang) === "fr";
  return {
    title: isFr
      ? "Services d’architecture digitale & IA | Oussama Haddouche"
      : "Digital Architecture & AI Services | Oussama Haddouche",
    description: isFr
      ? "Cloud, IA souveraine, Big Data, applications web et mobile, gouvernance IT et PMO."
      : "Cloud, sovereign AI, Big Data, web and mobile applications, IT governance and PMO.",
  };
}

export default function ServicesPage() {
  return <ServicesClient />;
}

"use client";

import { useRouter } from "next/navigation";
import TechArenaSimulator from "@/components/blog/TechArenaSimulator";
import { useLanguage } from "@/context/LanguageContext";

export default function BuildAndSimulatePage() {
  const router = useRouter();
  const { lang } = useLanguage();

  return (
    <TechArenaSimulator
      lang={lang}
      onClose={() => router.push("/#service-architecture")}
    />
  );
}

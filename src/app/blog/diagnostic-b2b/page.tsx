import type { Metadata } from "next";
import DiagnosticB2BPageClient from "@/components/blog/DiagnosticB2BPageClient";

export const metadata: Metadata = {
  title: "Diagnostic B2B · IA souveraine",
  description:
    "Évaluez la résilience, la souveraineté et la maturité IA de votre entreprise grâce à quatre crash-tests métier.",
};

export default function DiagnosticB2BPage() {
  return <DiagnosticB2BPageClient />;
}

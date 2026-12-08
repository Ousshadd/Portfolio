import type { Metadata } from "next";
import Link from "next/link";
import { type BasePageProps, resolveLocale } from "@/types/content";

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

interface ProjectItem {
  id: string;
  titleEn: string;
  titleFr: string;
  category: string;
  descEn: string;
  descFr: string;
  tags: string[];
  demoUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

const PROJECTS: ProjectItem[] = [
  {
    id: "speech2form",
    titleEn: "Speech2Form - Sovereign On-Premise Voice AI",
    titleFr: "Speech2Form - Plateforme IA Souveraine On-Premise",
    category: "AI & Sovereign Architecture",
    descEn:
      "On-Premise AI web platform for voice-driven automated form filling with zero cloud data leakage. Integrates local Whisper speech-to-text, phonetic matching (thefuzz/Levenshtein), deterministic RAG, and local LLaMA 3.2 via Ollama (97% accuracy, 3.8ms per field).",
    descFr:
      "Plateforme web souveraine d'extraction intelligente et de remplissage automatique de formulaires par dictée vocale sans fuite cloud. Combine transcription Whisper locale, appariement phonétique (thefuzz/Levenshtein), RAG déterministe et fallback LLM LLaMA 3.2 via Ollama (97% d'exactitude, 3.8 ms/champ).",
    tags: ["Whisper", "LLaMA 3.2", "Ollama", "RAG", "FastAPI", "Angular", "Docker"],
    featured: true,
  },
  {
    id: "bigdata-energy",
    titleEn: "Real-Time Big Data Energy Telemetry",
    titleFr: "Supervision Énergétique Big Data Temps Réel",
    category: "Big Data & Lakehouse",
    descEn:
      "Real-time Big Data Lambda architecture for smart energy grid telemetry. Multi-source streaming ingestion via Kafka and Zookeeper under Docker, hybrid TimescaleDB & Medallion Lakehouse storage (Delta Lake ACID, Parquet), PySpark jobs, and automated Grafana IaC.",
    descFr:
      "Architecture Big Data temps réel combinant Speed Layer et Batch Layer (Architecture Lambda). Ingestion continue via Apache Kafka/Zookeeper sous Docker, stockage hybride TimescaleDB & Data Lakehouse médaillon (Delta Lake ACID, Parquet), jobs Spark distribués et dashboards Grafana IaC.",
    tags: ["Apache Kafka", "Apache Spark", "PySpark", "Delta Lake", "TimescaleDB", "Grafana", "Docker"],
    featured: true,
  },
  {
    id: "cloud-eks-spot",
    titleEn: "AWS EKS Cluster & Spot Instance Optimization",
    titleFr: "Optimisation Cloud EKS sur AWS & Instances Spot",
    category: "Cloud & DevOps FinOps",
    descEn:
      "Infrastructure as Code (Terraform, 54 resources) deploying a resilient, multi-AZ Amazon EKS cluster in an isolated VPC. Up to 70% cost reduction leveraging AWS Spot Instances, dynamic autoscaling, and verified Kubernetes self-healing resilience.",
    descFr:
      "Déploiement entièrement automatisé via Terraform (IaC, 54 ressources) d'un cluster Amazon EKS multi-AZ sécurisé dans un VPC isolé. Réduction de 70% des coûts Cloud via EC2 Spot, scalabilité dynamique et résilience Self-Healing sous Kubernetes.",
    tags: ["AWS EKS", "Terraform", "Kubernetes", "AWS VPC", "EC2 Spot", "Auto Scaling", "FinOps"],
    featured: true,
  },
  {
    id: "process-mining-ecommerce",
    titleEn: "Process Mining & E-Commerce Flow Optimization",
    titleFr: "Process Mining & Optimisation des Flux E-Commerce",
    category: "Process Mining & BI",
    descEn:
      "Logistics process discovery and bottleneck identification using Process Mining (Python pm4py, Inductive Miner, Petri Nets, DFG). Executive Power BI dashboards (DAX, Morocco geospatial analytics, Lead Time simulation) and agile Trello governance.",
    descFr:
      "Diagnostic approfondi du cycle de commande par Process Mining (Python pm4py, Inductive Miner, Réseaux de Petri, DFG). Tableau de bord Power BI de simulation managériale (DAX, cartographie géospatiale Maroc, projection OTIF et Lead Time) et pilotage agile Trello.",
    tags: ["Python pm4py", "Power BI", "DAX", "Process Mining", "Réseaux de Petri", "Trello PMO"],
    featured: false,
  },
  {
    id: "it-governance-cobit",
    titleEn: "IT Risk Governance & AI Strategy (COBIT APO13)",
    titleFr: "Gouvernance des Risques IT & IA (COBIT APO13)",
    category: "IT Governance & Risk Management",
    descEn:
      "Automated IT risk governance and AI compliance framework aligned with COBIT APO13. Automated incident remediation workflows via ClickUp, Zapier, and Slack, cloud risk simulation (AWS S3), and regulatory compliance roadmap (CNDP Law 09-08, EU AI Act).",
    descFr:
      "Cadre automatisé de gestion des risques IT et conformité IA aligné sur COBIT APO13. Workflows automatisés d'alerte et de mitigation via ClickUp, Zapier, Google Sheets et Slack, simulation de risques Cloud (S3) et cadrage réglementaire (CNDP, EU AI Act).",
    tags: ["COBIT APO13", "ClickUp", "Zapier", "Slack API", "AWS S3", "Gouvernance IA"],
    featured: false,
  },
];

export default async function ProjectsPage({ searchParams }: BasePageProps) {
  const { lang } = await searchParams;
  const locale = resolveLocale(lang);
  const isFr = locale === "fr";

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20 space-y-16">
      {/* En-tête */}
      <header className="max-w-3xl space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-mono font-medium text-blue-400">
          <span>&lt;/&gt;</span>
          <span>{isFr ? "Réalisations & Systèmes" : "Works & Systems"}</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-slate-900 dark:text-white">
          {isFr
            ? "Applications, Projets & Algorithmes"
            : "Applications, Projects & Algorithms"}
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          {isFr
            ? "Sélection de projets techniques développés : applications full-stack, intégrations d'intelligence artificielle locale et outils pédagogiques pour les sciences."
            : "A curated collection of technical systems: full-stack applications, local LLM integrations, and educational technology tools."}
        </p>
      </header>

      {/* Grille des réalisations */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map((project) => {
          const title = isFr ? project.titleFr : project.titleEn;
          const desc = isFr ? project.descFr : project.descEn;

          return (
            <div
              key={project.id}
              className={`flex flex-col justify-between rounded-xl border p-6 transition-all hover:-translate-y-1 ${
                project.featured
                  ? "border-blue-500/40 bg-blue-950/10 dark:bg-slate-900/60"
                  : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/40"
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-blue-500 dark:text-blue-400">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="rounded bg-blue-500/20 px-2 py-0.5 text-[10px] text-blue-400">
                      {isFr ? "À la une" : "Featured"}
                    </span>
                  )}
                </div>

                <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {title}
                </h2>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {desc}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 px-2 py-0.5 text-[11px] font-mono text-slate-600 dark:text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center gap-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 text-xs font-semibold">
                {project.demoUrl && (
                  <Link
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    {isFr ? "Accéder à l'application" : "Live Demo"} &rarr;
                  </Link>
                )}
                {project.githubUrl && (
                  <Link
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    Code Source
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

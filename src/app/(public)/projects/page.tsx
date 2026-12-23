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
      <header className="max-w-4xl space-y-4 text-left md:mx-auto md:flex md:flex-col md:items-center md:text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-purple-300/70 bg-purple-100/80 px-3 py-1 text-xs font-mono font-medium text-purple-800 dark:border-purple-500/25 dark:bg-[#221433]/90 dark:text-purple-200 md:self-center">
          <span>&lt;/&gt;</span>
          <span>{isFr ? "Réalisations & Systèmes" : "Works & Systems"}</span>
        </div>
        <h1 className="max-w-3xl text-balance text-[clamp(1.6rem,6.8vw,2.15rem)] leading-[1.15] tracking-tight font-extrabold text-slate-900 dark:text-white sm:text-5xl md:mx-auto md:text-center md:text-5xl md:leading-tight">
          {isFr
            ? "Applications, Projets & Algorithmes"
            : "Applications, Projects & Algorithms"}
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg md:mx-auto md:text-center">
          {isFr
            ? "Sélection de projets techniques développés : applications full-stack, intégrations d'intelligence artificielle locale et outils pédagogiques pour les sciences."
            : "A curated collection of technical systems: full-stack applications, local LLM integrations, and educational technology tools."}
        </p>
      </header>

      {/* Grille des réalisations */}
      <div className="flex flex-wrap justify-center items-stretch gap-6">
        {PROJECTS.map((project) => {
          const title = isFr ? project.titleFr : project.titleEn;
          const desc = isFr ? project.descFr : project.descEn;

          return (
            <div
              key={project.id}
              className="flex h-full w-full flex-col rounded-xl border border-purple-300/70 bg-purple-100/75 p-6 transition-all hover:-translate-y-1 hover:border-purple-500/60 dark:border-purple-500/25 dark:bg-[#221433]/90 dark:hover:border-purple-400/50 md:w-[calc((100%_-_1.5rem)/2)] lg:w-[calc((100%_-_3rem)/3)]"
            >
              <div className="flex flex-1 flex-col space-y-4">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-purple-700 dark:text-purple-300">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="rounded border border-purple-300/80 bg-purple-600/15 px-2 py-0.5 text-[10px] text-purple-800 dark:border-purple-400/20 dark:bg-purple-500/15 dark:text-purple-200">
                      {isFr ? "À la une" : "Featured"}
                    </span>
                  )}
                </div>

                <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white">
                  {title}
                </h2>

                <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-200">
                  {desc}
                </p>

                <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-purple-200/80 bg-white/80 px-2 py-0.5 text-[11px] font-mono text-purple-900 dark:border-purple-400/20 dark:bg-white/[0.05] dark:text-purple-100/85"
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

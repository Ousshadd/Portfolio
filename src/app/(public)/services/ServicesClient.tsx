"use client";

import Link from "next/link";
import { CloudCog, Database, Landmark, MonitorSmartphone, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const anchors = [
  ["cloud-devops", "Cloud & DevOps"],
  ["ia-souveraine", "IA Souveraine"],
  ["big-data-bi", "Big Data & BI"],
  ["web-mobile", "Web & Mobile"],
  ["gouvernance-pmo", "Gouvernance & PMO"],
] as const;

export default function ServicesClient() {
  const { lang } = useLanguage();
  const isFr = lang === "FR";
  const services = isFr
    ? [
        ["cloud-devops", "01", "Cloud & DevOps", "Industrialiser les déploiements sans multiplier les risques, les coûts ni les ruptures de production.", ["Conteneurisation Docker et orchestration Kubernetes", "Infrastructure as Code (IaC) avec Terraform", "Pipelines CI/CD et déploiements automatisés"], "Docker · Kubernetes · Terraform · AWS · CI/CD · Grafana"],
        ["ia-souveraine", "02", "IA Souveraine", "Automatiser des processus sensibles sans exposer les données à des services externes.", ["LLM locaux et hébergés avec Ollama et Llama 3.2", "RAG privé sécurisé sur vos référentiels métiers", "Souveraineté totale et conformité des données"], "Ollama · Llama 3.2 · faster-whisper · RAG · FastAPI · Docker"],
        ["big-data-bi", "03", "Big Data & BI", "Transformer des flux hétérogènes en indicateurs fiables, accessibles et réellement actionnables.", ["Pipelines ETL/ELT fiables et ingestion temps réel", "Modèles de données et indicateurs clés traçables", "Tableaux de bord décisionnels orientés performance"], "Kafka · Spark · PySpark · PostgreSQL · TimescaleDB · Power BI"],
        ["web-mobile", "04", "Web & Mobile", "Concevoir des applications sur mesure qui restent rapides, maintenables et simples à utiliser.", ["Applications Next.js, React et interfaces bilingues", "APIs robustes avec Node.js, FastAPI ou Python", "Applications Flutter et expériences mobile-first"], "Next.js · React · TypeScript · Node.js · Python · Flutter"],
        ["gouvernance-pmo", "05", "Gouvernance & PMO", "Aligner les projets technologiques sur les objectifs métier, les risques et les moyens disponibles.", ["Feuille de route numérique et priorisation des chantiers", "Pilotage IT, gouvernance des SI et de l’IA", "Gestion des risques, conformité et suivi de valeur"], "PMO · COBIT · IA Act · CNDP · Audit · Roadmap · Risk Management"],
      ] as const
    : [
        ["cloud-devops", "01", "Cloud & DevOps", "Industrialize deployments without multiplying risk, cost, or production disruptions.", ["Docker containerization and Kubernetes orchestration", "Infrastructure as Code (IaC) with Terraform", "CI/CD pipelines and automated deployments"], "Docker · Kubernetes · Terraform · AWS · CI/CD · Grafana"],
        ["ia-souveraine", "02", "Sovereign AI", "Automate sensitive business processes without exposing data to external services.", ["Local and hosted LLMs with Ollama and Llama 3.2", "Secure private RAG for your business knowledge", "Complete data sovereignty and regulatory compliance"], "Ollama · Llama 3.2 · faster-whisper · RAG · FastAPI · Docker"],
        ["big-data-bi", "03", "Big Data & BI", "Turn heterogeneous data streams into reliable, accessible and actionable indicators.", ["Reliable ETL/ELT pipelines and real-time ingestion", "Traceable data models and key performance indicators", "Decision dashboards focused on performance"], "Kafka · Spark · PySpark · PostgreSQL · TimescaleDB · Power BI"],
        ["web-mobile", "04", "Web & Mobile", "Build tailored applications that remain fast, maintainable and easy to use.", ["Next.js and React applications with bilingual interfaces", "Robust APIs using Node.js, FastAPI or Python", "Flutter apps and mobile-first experiences"], "Next.js · React · TypeScript · Node.js · Python · Flutter"],
        ["gouvernance-pmo", "05", "IT Governance & PMO", "Align technology projects with business goals, risks and available resources.", ["Digital roadmap and delivery prioritization", "IT steering and governance for systems and AI", "Risk, compliance and value tracking"], "PMO · COBIT · AI Act · CNDP · Audit · Roadmap · Risk Management"],
      ] as const;
  const icons = [CloudCog, ShieldCheck, Database, MonitorSmartphone, Landmark];
  const steps = isFr
    ? ["Diagnostic & cadrage", "Architecture & PoC", "Développement & mise en production", "Transfert & suivi"]
    : ["Diagnosis & scoping", "Architecture & PoC", "Development & production", "Transfer & follow-up"];

  return (
    <div className="overflow-x-hidden text-ink">
      <header className="border-b border-line py-10 sm:py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 md:flex md:flex-col md:items-center md:text-center">
          <span className="np-eyebrow md:text-center">{isFr ? "Offre de Services & Solutions" : "Services & Solutions"}</span>
          <h1 className="mt-3 max-w-3xl text-balance text-left text-[clamp(1.6rem,6.8vw,2.15rem)] leading-[1.15] tracking-tight font-black sm:text-4xl md:mx-auto md:text-center md:text-5xl md:leading-tight">
            {isFr ? "Des systèmes fiables, pensés pour durer" : "Reliable systems designed to last"}
          </h1>
          <p className="mt-4 max-w-2xl text-left text-sm leading-relaxed text-muted sm:text-base md:mx-auto md:text-center">
            {isFr
              ? "Du cadrage à la production : architecture cloud, IA souveraine, données et applications adaptées à vos enjeux."
              : "From scoping to production: cloud architecture, sovereign AI, data and applications aligned with your priorities."}
          </p>
          <Link href="/contact" className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-3 text-xs font-black uppercase tracking-wide text-white sm:w-auto md:mx-auto md:w-auto md:self-center">
            {isFr ? "Réserver un appel" : "Book a call"}
          </Link>
          <nav aria-label={isFr ? "Services rapides" : "Quick services"} className="mt-6 flex flex-wrap justify-start gap-2 md:justify-center">
            {anchors.map(([id, label]) => (
              <Link key={id} href={`/services#${id}`} className="rounded-full border border-line bg-surface px-3 py-2 text-[11px] font-bold text-ink transition hover:border-violet-500/50 hover:text-violet-700 dark:hover:text-violet-300">
                {isFr ? label : (id === "ia-souveraine" ? "Sovereign AI" : id === "gouvernance-pmo" ? "IT Governance & PMO" : label)}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-5 px-4 py-10 sm:px-6 sm:py-12 md:space-y-8 md:py-20">
        {services.map((service, index) => {
          const [id, num, title, problem, deliverables, stack] = service;
          const Icon = icons[index];
          return (
            <section key={id} id={id} className="scroll-mt-24 rounded-2xl border border-zinc-200/80 bg-surface p-6 transition-colors dark:border-white/10 md:p-8 lg:p-10">
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-200/70 bg-purple-50 text-violet-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-violet-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{num} · {title}</p>
                      <h2 className="text-2xl font-bold tracking-tight md:text-[1.75rem]">{title}</h2>
                    </div>
                  </div>
                  <p className="mt-5 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 md:text-base">{problem}</p>
                  <Link href="/contact" className="mt-5 inline-flex items-center gap-2 rounded-lg border border-violet-600 bg-violet-600 px-4 py-2.5 text-sm font-medium text-white shadow-[0_6px_18px_rgba(124,58,237,0.18)] transition-colors hover:border-violet-500 hover:bg-violet-500 dark:border-violet-500 dark:bg-violet-600 dark:hover:border-violet-400 dark:hover:bg-violet-500">
                    <span>{isFr ? "Discuter de ce besoin" : "Discuss this need"}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
                <div className="lg:col-span-6 rounded-xl border border-purple-200/80 bg-purple-50/80 p-5 md:p-6 dark:border-purple-500/25 dark:bg-[#221433]/90">
                  <ul className="space-y-3.5">
                    {deliverables.map((item) => (
                      <li key={item} className="flex gap-2.5 text-sm leading-snug text-zinc-800 dark:text-zinc-100 md:text-[15px]">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {stack.split(" · ").map((technology) => (
                      <span key={technology} className="rounded-md border border-purple-200 bg-white/80 px-2.5 py-1 text-xs font-mono text-purple-900/80 dark:border-purple-400/20 dark:bg-white/[0.04] dark:text-purple-100/80">
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </main>

      <section className="border-y border-line bg-band py-10 sm:py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-2xl font-black tracking-tight">{isFr ? "Méthodologie" : "Methodology"}</h2>
          <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => <li key={step} className="rounded-xl border border-line bg-surface p-4"><span className="font-mono text-[10px] font-black text-violet-700 dark:text-violet-300">0{index + 1}</span><p className="mt-2 text-sm font-black leading-snug">{step}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="py-10 sm:py-12 md:py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div><h2 className="text-2xl font-black tracking-tight">{isFr ? "Un besoin précis ou une transformation à cadrer ?" : "A specific need or transformation to scope?"}</h2><p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{isFr ? "Échangeons sur vos objectifs, vos contraintes et la meilleure trajectoire technique." : "Let’s discuss your objectives, constraints, and the most effective technical path."}</p></div>
          <Link href="/contact" className="inline-flex w-full items-center justify-center rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-3 text-xs font-black uppercase tracking-wide text-white md:w-auto">{isFr ? "Réserver un appel" : "Book a call"}</Link>
        </div>
      </section>
    </div>
  );
}

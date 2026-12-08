"use client";

import { useState } from "react";
import { Search } from "lucide-react";

type Category =
  | "all"
  | "languages"
  | "frameworks"
  | "ai"
  | "data"
  | "devops"
  | "management";

const skillGroups: {
  category: Exclude<Category, "all">;
  titleFr: string;
  titleEn: string;
  skills: { fr: string; en: string }[];
}[] = [
  {
    category: "languages",
    titleFr: "Langages",
    titleEn: "Languages",
    skills: [
      { fr: "TypeScript", en: "TypeScript" },
      { fr: "JavaScript", en: "JavaScript" },
      { fr: "Python", en: "Python" },
      { fr: "Java", en: "Java" },
      { fr: "SQL", en: "SQL" },
      { fr: "Bash / Shell", en: "Bash / Shell" },
      { fr: "HTML/CSS", en: "HTML/CSS" },
    ],
  },
  {
    category: "frameworks",
    titleFr: "Frameworks",
    titleEn: "Frameworks",
    skills: [
      { fr: "React JS", en: "React JS" },
      { fr: "Angular", en: "Angular" },
      { fr: "Tailwind CSS", en: "Tailwind CSS" },
      { fr: "FastAPI", en: "FastAPI" },
      { fr: "Spring Boot", en: "Spring Boot" },
      { fr: "Node.js / Express", en: "Node.js / Express" },
      { fr: "SQLAlchemy", en: "SQLAlchemy" },
      { fr: "Flutter", en: "Flutter" },
      { fr: "Streamlit", en: "Streamlit" },
    ],
  },
  {
    category: "ai",
    titleFr: "IA",
    titleEn: "AI",
    skills: [
      { fr: "Faster-Whisper", en: "Faster-Whisper" },
      { fr: "Ollama / LLM local", en: "Ollama / Local LLM" },
      { fr: "Quantification LLM (GGUF)", en: "LLM Quantization (GGUF)" },
      { fr: "RAG", en: "RAG" },
      {
        fr: "Agents IA & Orchestration",
        en: "AI Agents & Orchestration",
      },
      {
        fr: "Bases Vectorielles (pgvector / Qdrant)",
        en: "Vector Databases (pgvector / Qdrant)",
      },
      { fr: "Prompt Engineering", en: "Prompt Engineering" },
      {
        fr: "Guardrails & Évaluation IA",
        en: "Guardrails & AI Evaluation",
      },
    ],
  },
  {
    category: "data",
    titleFr: "Données & systèmes",
    titleEn: "Data & systems",
    skills: [
      { fr: "Power BI (DAX)", en: "Power BI (DAX)" },
      { fr: "PostgreSQL", en: "PostgreSQL" },
      { fr: "MySQL", en: "MySQL" },
      { fr: "MongoDB", en: "MongoDB" },
      { fr: "Redis", en: "Redis" },
      { fr: "Apache Kafka", en: "Apache Kafka" },
      { fr: "Apache Spark (PySpark)", en: "Apache Spark (PySpark)" },
      { fr: "Pandas / NumPy", en: "Pandas / NumPy" },
      { fr: "Grafana / Prometheus", en: "Grafana / Prometheus" },
      { fr: "Nginx / TLS", en: "Nginx / TLS" },
      { fr: "Linux", en: "Linux" },
    ],
  },
  {
    category: "devops",
    titleFr: "DevOps & CI/CD",
    titleEn: "DevOps & CI/CD",
    skills: [
      { fr: "AWS (EKS, EC2, S3)", en: "AWS (EKS, EC2, S3)" },
      { fr: "Docker", en: "Docker" },
      { fr: "Docker Compose", en: "Docker Compose" },
      { fr: "Kubernetes", en: "Kubernetes" },
      { fr: "Terraform", en: "Terraform" },
      { fr: "GitHub Actions", en: "GitHub Actions" },
      { fr: "Git", en: "Git" },
    ],
  },
  {
    category: "management",
    titleFr: "Gouvernance & Gestion",
    titleEn: "Governance & Management",
    skills: [
      {
        fr: "Gouvernance IA (Loi 09-08 / RGPD)",
        en: "AI Governance (Law 09-08 / GDPR)",
      },
      { fr: "Architecture & FinOps", en: "Architecture & FinOps" },
      {
        fr: "PMO & Cahier des charges",
        en: "PMO & Requirements Specification",
      },
      { fr: "Agile / Scrum", en: "Agile / Scrum" },
      { fr: "Jira", en: "Jira" },
      { fr: "Trello", en: "Trello" },
      { fr: "UML", en: "UML" },
      { fr: "Business Model Canvas", en: "Business Model Canvas" },
    ],
  },
];

export default function TechnicalSkills({
  isFrench,
  noResultsLabel,
}: {
  isFrench: boolean;
  noResultsLabel: string;
}) {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [query, setQuery] = useState("");

  const filters: { category: Category; label: string }[] = [
    { category: "all", label: isFrench ? "Tout" : "All" },
    { category: "languages", label: isFrench ? "Langages" : "Languages" },
    { category: "frameworks", label: "Frameworks" },
    { category: "ai", label: isFrench ? "IA" : "AI" },
    { category: "data", label: isFrench ? "Données" : "Data" },
    { category: "devops", label: "DevOps" },
    { category: "management", label: isFrench ? "Gouvernance" : "Governance" },
  ];

  const normalizedQuery = query.trim().toLocaleLowerCase();
  const visibleGroups = skillGroups.flatMap((group) => {
    if (activeCategory !== "all" && activeCategory !== group.category) {
      return [];
    }

    const visibleSkills = normalizedQuery
      ? group.skills.filter((skill) =>
          (isFrench ? skill.fr : skill.en)
            .toLocaleLowerCase()
            .includes(normalizedQuery),
        )
      : group.skills;

    return visibleSkills.length ? [{ ...group, skills: visibleSkills }] : [];
  });

  return (
    <>
      <div className="print:hidden">
        <label className="flex items-center gap-2 rounded-xl border border-line bg-surface2 px-3 py-2.5 text-muted focus-within:border-violet-400 focus-within:ring-2 focus-within:ring-violet-100">
          <Search aria-hidden="true" size={16} />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={
              isFrench
                ? "Filtrer une compétence (ex: Docker, RAG...)"
                : "Filter a skill (e.g. Docker, RAG...)"
            }
            aria-label={isFrench ? "Filtrer les compétences" : "Filter skills"}
            className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-muted"
          />
        </label>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {filters.map((filter) => (
            <button
              key={filter.category}
              type="button"
              onClick={() => setActiveCategory(filter.category)}
              aria-pressed={activeCategory === filter.category}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                activeCategory === filter.category
                  ? "bg-violet-600 text-white"
                  : "bg-surface2 text-ink hover:bg-violet-100"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="mt-5 space-y-4" aria-live="polite">
          {visibleGroups.length ? (
            visibleGroups.map((group) => (
              <section key={group.category}>
                <h3 className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-violet-600">
                  {isFrench ? group.titleFr : group.titleEn}
                </h3>
                <ul className="flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => {
                    const label = isFrench ? skill.fr : skill.en;
                    const matchesQuery =
                      normalizedQuery.length > 0 &&
                      label.toLocaleLowerCase().includes(normalizedQuery);

                    return (
                      <li
                        key={skill.en}
                        className={`rounded-lg border bg-white px-3 py-1.5 text-xs font-medium text-ink transition-colors dark:bg-[#181520] ${
                          matchesQuery
                            ? "border-[#7c3aed] dark:border-[#a855f7]"
                            : "border-slate-200 dark:border-white/10 hover:border-[#7c3aed] dark:hover:border-[#a855f7]"
                        }`}
                      >
                        {label}
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))
          ) : (
            <p className="py-3 text-sm text-muted">
              {noResultsLabel}
            </p>
          )}
        </div>
      </div>

      <div className="hidden print:block">
        {skillGroups.map((group) => (
          <section key={group.category} className="mb-3">
            <h3 className="mb-1 font-mono text-[10px] font-bold uppercase tracking-widest">
              {isFrench ? group.titleFr : group.titleEn}
            </h3>
            <p className="text-sm">
              {group.skills
                .map((skill) => (isFrench ? skill.fr : skill.en))
                .join(" · ")}
            </p>
          </section>
        ))}
      </div>
    </>
  );
}

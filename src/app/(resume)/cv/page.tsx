import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  Cpu,
  GraduationCap,
  Globe2,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import ThemeToggle from "@/components/theme/ThemeToggle";
import LanguageToggle from "@/components/layout/LanguageToggle";
import type { BasePageProps } from "@/types/content";
import { CopyResumeValue, DownloadResumeButton } from "./ResumeControls";
import TechnicalSkills from "./TechnicalSkills";

const isFrench = (lang?: string) => lang?.toLowerCase() === "fr";

const LINKEDIN_ICON_PATH =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.553V9h3.566v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z";
const GITHUB_ICON_PATH =
  "M12 .297a12 12 0 0 0-3.794 23.39c.6.111.82-.261.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.776.42-1.305.762-1.605-2.665-.304-5.466-1.334-5.466-5.931 0-1.31.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.301 1.23a11.49 11.49 0 0 1 6.006 0c2.292-1.552 3.297-1.23 3.297-1.23.655 1.653.243 2.874.12 3.176.77.84 1.233 1.911 1.233 3.221 0 4.609-2.806 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.216.694.825.576A12 12 0 0 0 12 .297Z";

export async function generateMetadata({
  searchParams,
}: BasePageProps): Promise<Metadata> {
  const { lang } = await searchParams;
  const isFr = isFrench(lang);

  return {
    title: isFr ? "Curriculum Vitae" : "Resume",
    description: isFr
      ? "CV d'Oussama Haddouche, ingénieur logiciel Full-Stack & IA."
      : "Oussama Haddouche's resume, Full-Stack software engineer specializing in AI.",
  };
}

const professionalExperience = {
  period: "04/2026 — 09/2026",
  organization: "MBVS · Temara, Maroc",
  titleFr: "Application web de remplissage de formulaires médicaux par dictée vocale",
  titleEn: "Medical form-filling web application by voice dictation",
  descriptionFr:
    "Application web full-stack Angular 22 et FastAPI remplissant tout formulaire HTML par dictée vocale.",
  descriptionEn:
    "Full-stack web application built with Angular 22 and FastAPI to fill HTML forms through voice dictation.",
  metrics: [
    { value: "97%", labelFr: "exactitude IA", labelEn: "AI accuracy" },
    { value: "3,8 ms", labelFr: "/ champ (sans GPU)", labelEn: "/ field (no GPU)" },
    { value: "91%", labelFr: "couverture tests", labelEn: "test coverage" },
    { value: "6", labelFr: "microservices", labelEn: "microservices" },
  ],
  detailsFr: [
    <>
      Services Docker isolés derrière Nginx/TLS, avec PostgreSQL et une suite
      de tests automatisés intégrée au processus de livraison.
    </>,
    <>
      Chaîne IA locale <strong>Whisper, LLM et RAG</strong> optimisée pour
      fonctionner entièrement sur site, sans dépendance cloud ni GPU.
    </>,
    <>
      Extraction automatique du schéma des formulaires tiers par scraping
      headless Selenium et exposition des fonctionnalités par une API REST.
    </>,
  ],
  detailsEn: [
    <>
      Isolated Docker services behind Nginx/TLS, backed by PostgreSQL and an
      automated test suite integrated into the delivery process.
    </>,
    <>
      Local <strong>Whisper, LLM, and RAG</strong> pipeline optimized to run
      entirely on-premise without cloud dependencies or a GPU.
    </>,
    <>
      Automated third-party form schema extraction with headless Selenium
      scraping and REST API exposure of the application features.
    </>,
  ],
  technologies: [
    "Angular 22",
    "FastAPI",
    "Docker",
    "Nginx/TLS",
    "PostgreSQL",
    "Whisper",
    "LLM local",
    "RAG",
    "Selenium",
  ],
};

const gigaSystemExperience = {
  period: "11/2023 — 02/2024",
  organization: "Giga System · Meknès, Maroc",
  titleFr: "Stagiaire Développeur Python & Automatisation IT",
  titleEn: "Python Developer & IT Automation Intern",
  descriptionFr: "",
  descriptionEn: "",
  metrics: [],
  detailsFr: [
    "Automatisation en Python des processus internes pour fiabiliser la traçabilité des données système.",
    "Conception d’outils de supervision et reporting (Power BI, Excel) pour détecter les anomalies d’infrastructure.",
    "Digitalisation des opérations internes en mode Agile avec les équipes réseau et support.",
  ],
  detailsEn: [
    "Python automation of internal processes to improve system data traceability.",
    "Design of monitoring and reporting tools (Power BI, Excel) to detect infrastructure anomalies.",
    "Digitalization of internal operations using Agile practices with network and support teams.",
  ],
  technologies: [
    "Python",
    "Automatisation",
    "PowerBI",
    "Excel",
    "Supervision IT",
    "Reporting",
    "Agile/Scrum",
  ],
};

const professionalExperiences = [
  professionalExperience,
  gigaSystemExperience,
];

const academicExperience = {
  titleFr: "Mini ToDo — Plateforme de gestion de tâches en architecture microservices",
  titleEn: "Mini ToDo — Microservices task management platform",
  detailsFr: [
    "Interface responsive en Angular et TypeScript à mises à jour optimistes, avec statistiques et alertes d’échéance.",
    "Services back-end en Node.js/Express et FastAPI gérant le cycle de vie complet des tâches et des commentaires.",
    "Authentification par jetons JWT garantissant à chaque utilisateur un accès limité à ses seules données.",
    "Microservices dotés chacun de sa base de données (PostgreSQL, MongoDB, Redis) et conteneurisés avec Docker.",
  ],
  detailsEn: [
    "Responsive Angular and TypeScript interface with optimistic updates, statistics, and deadline alerts.",
    "Node.js/Express and FastAPI back-end services managing the full lifecycle of tasks and comments.",
    "JWT authentication ensuring each user can access only their own data.",
    "Microservices with separate databases (PostgreSQL, MongoDB, Redis), containerized with Docker.",
  ],
  technologies: [
    "Angular",
    "TypeScript",
    "Node.js/Express",
    "FastAPI",
    "JWT",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "Docker",
  ],
};

const education = [
  {
    year: "En cours",
    titleFr: "Doctorat en gouvernance et transformation digitale",
    titleEn: "Doctorate in Governance and Digital Transformation",
    institution: "Université Mohammed V",
    locationFr: "Rabat, Maroc",
    locationEn: "Rabat, Morocco",
  },
  {
    year: "2026",
    titleFr: "Master en informatique, gouvernance et transformation digitale",
    titleEn: "Master's in Computer Science, Governance & Digital Transformation",
    institution: "Université Mohammed V",
    locationFr: "Rabat, Maroc",
    locationEn: "Rabat, Morocco",
  },
  {
    year: "2024",
    titleFr: "Licence fondamentale en mathématiques et informatique",
    titleEn: "Bachelor's in Mathematics & Computer Science",
    institution: "Université Moulay Ismail",
    locationFr: "Meknès, Maroc",
    locationEn: "Meknes, Morocco",
  },
  {
    year: "2020",
    titleFr: "Baccalauréat Sciences Mathématiques Option A",
    titleEn: "Mathematical Sciences Baccalaureate, Option A",
    institution: "Lycée Zitoune",
    locationFr: "Meknès, Maroc",
    locationEn: "Meknes, Morocco",
  },
];

const languages = [
  {
    nameFr: "Amazigh",
    nameEn: "Amazigh",
    levelFr: "Langue maternelle",
    levelEn: "Native",
  },
  {
    nameFr: "Arabe",
    nameEn: "Arabic",
    levelFr: "Courant",
    levelEn: "Fluent",
  },
  {
    nameFr: "Français",
    nameEn: "French",
    levelFr: "Intermédiaire — DELF B2",
    levelEn: "Intermediate — DELF B2",
  },
  {
    nameFr: "Anglais",
    nameEn: "English",
    levelFr: "Intermédiaire — B1",
    levelEn: "Intermediate — B1",
  },
];

export default async function ResumePage({ searchParams }: BasePageProps) {
  const { lang } = await searchParams;
  const isFr = isFrench(lang);
  const localeQuery = `?lang=${isFr ? "fr" : "en"}`;
  const labels = {
    back: isFr ? "Retour" : "Back",
    download: isFr ? "Télécharger le CV PDF" : "Download CV PDF",
    contact: isFr ? "CONTACT" : "CONTACT",
    available: isFr ? "Disponible immédiatement" : "Available immediately",
    location: isFr ? "Rabat, Maroc" : "Rabat, Morocco",
    role: isFr
      ? "Ingénieur logiciel | développement web full-stack et intégration d’IA"
      : "Software engineer | full-stack web development and AI integration",
    summary: isFr ? "Résumé professionnel" : "Professional summary",
    summaryText: isFr
      ? "Ingénieur logiciel Full-Stack & IA diplômé d'un Master en informatique, gouvernance et transformation digitale, je conçois et déploie des applications web en architecture microservices (Angular, FastAPI, Spring Boot) ainsi que des chaînes d'IA locales haute performance (Whisper, LLM, RAG). Habitué aux environnements conteneurisés, aux tests automatisés et aux pratiques DevOps (Docker, Nginx/TLS, CI/CD), je suis disponible immédiatement pour intégrer une équipe technique en CDI."
      : "Full-Stack Software Engineer specializing in AI, graduated with a Master's degree in Computer Science, Governance, and Digital Transformation. I design and deploy web applications based on microservices architectures (Angular, FastAPI, Spring Boot) as well as high-performance local AI pipelines (Whisper, LLM, RAG). Experienced with containerized environments, automated testing, and DevOps practices (Docker, Nginx/TLS, CI/CD), I am available immediately to join a technical team on a permanent contract.",
    professional: isFr ? "Expérience professionnelle" : "Professional experience",
    academic: isFr ? "Expérience académique" : "Academic experience",
    education: isFr ? "Formation" : "Education",
    technicalSkills: isFr ? "Compétences techniques" : "Technical skills",
    languages: isFr ? "Langues" : "Languages",
    academicProject: isFr ? "Projet académique" : "Academic project",
    moreProjects: isFr ? "Voir plus de projets" : "View more projects",
    noSkills: isFr
      ? "Aucune compétence ne correspond à votre recherche."
      : "No skills match your search.",
    copyPhone: isFr ? "Copier le téléphone" : "Copy phone number",
    copyEmail: isFr ? "Copier l'adresse e-mail" : "Copy email address",
    copied: isFr ? "Copié" : "Copied",
    copyFailed: isFr ? "Copie impossible" : "Copy failed",
    phone: "+212 691 885 701",
    email: "oussama.haddouche013@gmail.com",
  };

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors print:bg-white print:text-slate-900">
      <header className="sticky top-0 z-30 w-full print:hidden">
        <div className="mx-1 rounded-b-2xl border-x border-b border-line bg-surface/85 shadow-[0_12px_35px_rgba(0,0,0,0.12)] backdrop-blur-xl sm:mx-2">
          <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href={`/${localeQuery}`} className="flex min-w-0 items-center gap-3">
            <Image
              src="/logo-haddouche.png"
              alt="OH"
              width={44}
              height={44}
              className="h-9 w-9 shrink-0 rounded-lg object-cover sm:h-10 sm:w-10"
            />
            <span className="min-w-0">
              <span className="block truncate text-sm font-black tracking-tight sm:text-base">
                OUSSAMA HADDOUCHE
              </span>
            </span>
          </Link>

          <nav aria-label={isFr ? "Actions du CV" : "Resume actions"} className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Link
              href={`/${localeQuery}`}
              className="hidden items-center gap-1.5 px-2 text-sm font-medium text-muted transition hover:text-brand-red sm:inline-flex"
            >
              <ArrowLeft aria-hidden="true" size={16} />
              {labels.back}
            </Link>
            <LanguageToggle />
            <ThemeToggle
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface2 text-ink transition hover:text-brand-red"
              iconClassName="h-4 w-4"
            />
            <DownloadResumeButton label={labels.download} />
            <Link
              href={`/?lang=${isFr ? "fr" : "en"}#contact`}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 text-[10px] font-black uppercase tracking-wide text-white shadow-[0_4px_20px_rgba(168,85,247,0.3)] transition hover:brightness-110 sm:px-5"
            >
              {labels.contact}
              <ArrowUpRight aria-hidden="true" size={15} />
            </Link>
          </nav>
        </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8 print:space-y-4 print:py-0">
        <section className="overflow-hidden rounded-3xl border border-line border-t-2 border-t-violet-500 bg-surface shadow-sm print:break-inside-avoid print:border-slate-300 print:shadow-none">
          <div className="px-6 py-7 sm:px-9 sm:py-8">
            <div className="flex flex-col-reverse gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 flex-1">
                <div className="mb-5 flex flex-wrap gap-2.5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    {labels.available}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700 dark:border-violet-900 dark:bg-violet-950/50 dark:text-violet-300">
                    <MapPin aria-hidden="true" size={14} />
                    {labels.location}
                  </span>
                </div>

                <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
                  HADDOUCHE{" "}
                  <span className="bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
                    Oussama
                  </span>
                </h1>
                <p className="mt-2 text-base font-medium text-muted sm:text-xl">
                  {labels.role}
                </p>
              </div>

              <div className="relative mx-auto h-40 w-36 shrink-0 overflow-hidden rounded-2xl border-4 border-surface shadow-lg ring-1 ring-violet-200 sm:mx-0 sm:h-48 sm:w-44 lg:h-52 lg:w-48 print:shadow-none">
                <Image
                  src="/Oussama.png"
                  alt={isFr ? "Photo d'Oussama Haddouche" : "Oussama Haddouche"}
                  fill
                  priority
                  sizes="(min-width: 1024px) 192px, (min-width: 640px) 176px, 144px"
                  className="object-cover object-[center_30%]"
                />
              </div>
            </div>

            <div className="mt-7 grid gap-2.5 sm:grid-cols-2">
              <div className="flex min-w-0 items-center gap-3 rounded-xl border border-line bg-surface2 p-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-700 dark:bg-violet-900/50 dark:text-violet-300">
                  <Phone aria-hidden="true" size={16} />
                </span>
                <a
                  href="tel:+212691885701"
                  className="min-w-0 flex-1 font-mono text-sm hover:text-brand-red"
                >
                  {labels.phone}
                </a>
                <CopyResumeValue
                  value="+212691885701"
                  label={labels.copyPhone}
                  copiedLabel={labels.copied}
                  errorLabel={labels.copyFailed}
                />
              </div>
              <div className="flex min-w-0 items-center gap-3 rounded-xl border border-line bg-surface2 p-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-700 dark:bg-violet-900/50 dark:text-violet-300">
                  <Mail aria-hidden="true" size={16} />
                </span>
                <a
                  href="mailto:oussama.haddouche013@gmail.com"
                  className="min-w-0 flex-1 truncate font-mono text-sm hover:text-brand-red"
                >
                  {labels.email}
                </a>
                <CopyResumeValue
                  value={labels.email}
                  label={labels.copyEmail}
                  copiedLabel={labels.copied}
                  errorLabel={labels.copyFailed}
                />
              </div>
              <a
                href="https://www.linkedin.com/in/oussama-haddouche-/"
                target="_blank"
                rel="noreferrer"
                className="group flex min-w-0 items-center gap-3 rounded-xl border border-line bg-surface2 p-3 transition hover:border-violet-400 hover:bg-surface"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-700 dark:bg-violet-900/50 dark:text-violet-300">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-[17px] w-[17px] fill-current"
                  >
                    <path d={LINKEDIN_ICON_PATH} />
                  </svg>
                </span>
                <span className="min-w-0 flex-1 truncate font-mono text-sm">
                  in/oussama-haddouche-
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  size={15}
                  className="shrink-0 text-muted transition group-hover:text-brand-red"
                />
              </a>
              <a
                href="https://github.com/Ousshadd"
                target="_blank"
                rel="noreferrer"
                className="group flex min-w-0 items-center gap-3 rounded-xl border border-line bg-surface2 p-3 transition hover:border-violet-400 hover:bg-surface"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-700 dark:bg-violet-900/50 dark:text-violet-300">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-[17px] w-[17px] fill-current"
                  >
                    <path d={GITHUB_ICON_PATH} />
                  </svg>
                </span>
                <span className="min-w-0 flex-1 truncate font-mono text-sm">
                  github.com/Ousshadd
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  size={15}
                  className="shrink-0 text-muted transition group-hover:text-brand-red"
                />
              </a>
            </div>

            <div className="mt-7 border-t border-line pt-5">
              <h2 className="mb-2 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-300">
                <Sparkles aria-hidden="true" size={16} />
                {labels.summary}
              </h2>
              <p className="text-sm leading-7 text-muted sm:text-base">
                {labels.summaryText}
              </p>
            </div>
          </div>
        </section>

        <section className="print:break-inside-avoid">
          <h2 className="mb-4 flex items-center gap-3 text-base font-black uppercase tracking-[0.12em]">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-violet-200 bg-violet-100 text-violet-600 dark:border-violet-900 dark:bg-violet-950 dark:text-violet-300">
              <BriefcaseBusiness aria-hidden="true" size={18} />
            </span>
            <span>{labels.professional}</span>
            <span className="h-px flex-1 bg-violet-200 dark:bg-violet-900" />
          </h2>
          <div className="relative ml-3 border-l border-violet-300 pl-6 dark:border-violet-800 sm:pl-7">
            <div className="space-y-4">
              {professionalExperiences.map((experience) => (
                <div key={`${experience.organization}-${experience.period}`} className="relative">
                  <span className="absolute -left-[34px] top-6 h-3.5 w-3.5 rounded-full border-2 border-violet-300 bg-fuchsia-500 dark:border-violet-800 sm:-left-[38px]" />
                  <article className="rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-6 print:shadow-none">
                    <div className="flex flex-wrap items-center gap-3">
                      <div>
                        <h3 className="text-lg font-bold leading-snug sm:text-xl">
                          {isFr ? experience.titleFr : experience.titleEn}
                        </h3>
                        {(isFr ? experience.descriptionFr : experience.descriptionEn) && (
                          <p className="mt-2 text-sm leading-6 text-muted">
                            {isFr
                              ? experience.descriptionFr
                              : experience.descriptionEn}
                          </p>
                        )}
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-violet-200 bg-violet-50 px-3 py-2 font-mono text-[11px] font-bold text-violet-700 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-300">
                        <CalendarDays aria-hidden="true" size={14} />
                        {experience.organization} &nbsp;•&nbsp;{" "}
                        {experience.period}
                      </span>
                    </div>

                    {experience.metrics.length > 0 && (
                      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {experience.metrics.map((metric) => (
                          <div
                            key={metric.value}
                            className="rounded-xl border border-violet-100 bg-violet-50/70 px-3 py-2.5 dark:border-violet-900 dark:bg-violet-950/40"
                          >
                            <p className="font-mono text-lg font-bold text-violet-600 dark:text-violet-300">
                              {metric.value}
                            </p>
                            <p className="font-mono text-[10px] text-muted">
                              {isFr ? metric.labelFr : metric.labelEn}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {(isFr ? experience.detailsFr : experience.detailsEn).length > 0 && (
                      <ul className="mt-4 list-inside list-disc space-y-2 text-sm leading-6 text-muted marker:text-violet-500">
                        {(isFr
                          ? experience.detailsFr
                          : experience.detailsEn
                        ).map((detail, index) => (
                          <li key={index}>{detail}</li>
                        ))}
                      </ul>
                    )}

                    {experience.technologies.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
                        {experience.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="rounded-lg border border-line bg-surface2 px-2.5 py-1.5 font-mono text-[11px] font-medium text-ink"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    )}
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="print:break-inside-avoid">
          <h2 className="mb-4 flex items-center gap-3 text-base font-black uppercase tracking-[0.12em]">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-violet-200 bg-violet-100 text-violet-600 dark:border-violet-900 dark:bg-violet-950 dark:text-violet-300">
              <Cpu aria-hidden="true" size={18} />
            </span>
            <span>{labels.academic}</span>
            <span className="h-px flex-1 bg-violet-200 dark:bg-violet-900" />
          </h2>
          <div className="relative ml-3 border-l border-violet-300 pl-6 dark:border-violet-800 sm:pl-7">
            <span className="absolute -left-[7px] top-6 h-3.5 w-3.5 rounded-full border-2 border-violet-300 bg-violet-500 dark:border-violet-800" />
            <article className="rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-6 print:shadow-none">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <h3 className="text-lg font-bold leading-snug sm:text-xl">
                  {isFr
                    ? academicExperience.titleFr
                    : academicExperience.titleEn}
                </h3>
                <span className="shrink-0 self-start rounded-xl border border-violet-300 bg-violet-50 px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-wider text-violet-700 dark:border-violet-800 dark:bg-violet-950/50 dark:text-violet-300">
                  {labels.academicProject}
                </span>
              </div>
              <ul className="mt-4 list-inside list-disc space-y-2 text-sm leading-6 text-muted marker:text-violet-500">
                {(isFr
                  ? academicExperience.detailsFr
                  : academicExperience.detailsEn
                ).map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
                {academicExperience.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-lg border border-line bg-surface2 px-2.5 py-1.5 font-mono text-[11px] font-medium text-ink"
                  >
                    {technology}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex justify-end print:hidden">
                <Link
                  href={`/?lang=${isFr ? "fr" : "en"}#projects`}
                  className="inline-flex items-center gap-2 rounded-xl border border-violet-300 bg-violet-50 px-4 py-2.5 text-sm font-bold text-violet-700 transition-colors hover:bg-violet-100 dark:border-violet-800 dark:bg-violet-950/50 dark:text-violet-300 dark:hover:bg-violet-950"
                >
                  {labels.moreProjects}
                  <ArrowUpRight aria-hidden="true" size={16} />
                </Link>
              </div>
            </article>
          </div>
        </section>

        <section className="print:break-inside-avoid">
          <h2 className="mb-4 flex items-center gap-3 text-base font-black uppercase tracking-[0.12em]">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-violet-200 bg-violet-100 text-violet-600 dark:border-violet-900 dark:bg-violet-950 dark:text-violet-300">
              <GraduationCap aria-hidden="true" size={18} />
            </span>
            <span>{labels.education}</span>
            <span className="h-px flex-1 bg-violet-200 dark:bg-violet-900" />
          </h2>
          <ol className="relative ml-3 space-y-4 border-l border-violet-300 pl-6 dark:border-violet-800 sm:pl-7">
            {education.map((item, index) => (
              <li key={item.year} className="relative">
                <span
                  className={`absolute -left-[31px] top-6 h-3.5 w-3.5 rounded-full border-2 border-violet-300 dark:border-violet-800 ${
                    index === 0
                      ? "bg-fuchsia-500"
                      : index === 1
                        ? "bg-violet-500"
                        : "bg-violet-300"
                  }`}
                />
                <article className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-5 print:shadow-none">
                  <div>
                    <h3 className="font-bold">
                      {isFr ? item.titleFr : item.titleEn}
                    </h3>
                    <p className="mt-1 text-sm">
                      <span className="font-medium text-violet-700 dark:text-violet-300">
                        {item.institution}
                      </span>
                      <span className="mx-1.5 text-muted">•</span>
                      <span className="text-muted">
                        {isFr ? item.locationFr : item.locationEn}
                      </span>
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center justify-center rounded-lg border border-violet-200 bg-violet-50 px-3 py-1.5 font-mono text-xs font-bold text-violet-700 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-300">
                    {item.year}
                  </span>
                </article>
              </li>
            ))}
          </ol>
        </section>

        <section className="rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-6 print:break-inside-avoid print:shadow-none">
          <h2 className="mb-4 flex items-center gap-3 text-base font-black uppercase tracking-[0.12em]">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-violet-200 bg-violet-100 text-violet-600 dark:border-violet-900 dark:bg-violet-950 dark:text-violet-300">
              <Cpu aria-hidden="true" size={18} />
            </span>
            {labels.technicalSkills}
          </h2>
          <TechnicalSkills
            isFrench={isFr}
            noResultsLabel={labels.noSkills}
          />
        </section>

        <section className="rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-6 print:break-inside-avoid print:shadow-none">
          <h2 className="mb-4 flex items-center gap-3 text-base font-black uppercase tracking-[0.12em]">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-violet-200 bg-violet-100 text-violet-600 dark:border-violet-900 dark:bg-violet-950 dark:text-violet-300">
              <Globe2 aria-hidden="true" size={18} />
            </span>
            {labels.languages}
          </h2>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {languages.map((language) => (
              <li
                key={isFr ? language.nameFr : language.nameEn}
                className="flex items-center gap-3 rounded-xl border border-line bg-surface2 px-3.5 py-3"
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-violet-500"
                />
                <span className="text-sm">
                  <span className="font-semibold">
                    {isFr ? language.nameFr : language.nameEn}
                  </span>
                  <span className="mx-1.5 text-muted">—</span>
                  <span className="text-muted">
                    {isFr ? language.levelFr : language.levelEn}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}

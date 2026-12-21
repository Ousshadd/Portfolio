import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

declare const process: { env: Record<string, string | undefined> };


const url = new URL(process.env.DATABASE_URL!);
const adapter = new PrismaMariaDb({
  host: url.hostname,
  port: Number(url.port || 4000),
  user: decodeURIComponent(url.username),
  password: decodeURIComponent(url.password),
  database: url.pathname.replace(/^\//, ""),
  ssl: { rejectUnauthorized: true },
});
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Starting database seed (Pillars, Articles & QCM)...");

  // 1. Clean existing records in correct relation order
  await prisma.qcmAnswer.deleteMany({});
  await prisma.qcmAttempt.deleteMany({});
  await prisma.student.deleteMany({});
  await prisma.qcmOption.deleteMany({});
  await prisma.qcmQuestion.deleteMany({});

  await prisma.article.deleteMany({});
  await prisma.category.deleteMany({});
  await prisma.pillar.deleteMany({});

  // 2. Pillar: Mathematics
  await prisma.pillar.create({
    data: {
      slug: "maths",
      titleEn: "Mathematics",
      titleFr: "Mathématiques",
      descriptionEn:
        "From Moroccan high school curriculum to advanced mathematical foundations of AI.",
      descriptionFr:
        "Du curriculum secondaire qualifiant aux fondements mathématiques de l'IA.",
      categories: {
        create: [
          {
            slug: "high-school",
            titleEn: "High School Curriculum",
            titleFr: "Enseignement Secondaire",
            descriptionEn:
              "National exams preparation, geometry, analysis, and problem series.",
            descriptionFr:
              "Préparation aux examens nationaux, géométrie, analyse et séries d'exercices.",
          },
          {
            slug: "didactics",
            titleEn: "Didactics & Pedagogy",
            titleFr: "Didactique & Pédagogie",
            descriptionEn:
              "Pedagogical engineering, didactic transposition, and cognitive remediation strategies.",
            descriptionFr:
              "Ingénierie didactique, transposition didactique et stratégies de remédiation cognitive.",
          },
          {
            slug: "math-for-ai",
            titleEn: "Math for AI",
            titleFr: "Mathématiques pour l'IA",
            descriptionEn:
              "Linear algebra, multivariable calculus, probability, and optimization theory.",
            descriptionFr:
              "Algèbre linéaire, calcul différentiel à plusieurs variables, probabilités et optimisation.",
          },
        ],
      },
    },
  });

  // 3. Pillar: Coding
  await prisma.pillar.create({
    data: {
      slug: "coding",
      titleEn: "Coding",
      titleFr: "Développement & Code",
      descriptionEn:
        "Algorithms, robust software architecture, and systems engineering.",
      descriptionFr:
        "Algorithmique, architectures logicielles robustes et ingénierie des systèmes.",
      categories: {
        create: [
          {
            slug: "dsa",
            titleEn: "Data Structures & Algorithms",
            titleFr: "Structures de Données & Algorithmes",
            descriptionEn:
              "Trees, graphs, dynamic programming, and asymptotic complexity analysis.",
            descriptionFr:
              "Arbres, graphes, programmation dynamique et analyse de complexité asymptotique.",
          },
          {
            slug: "python",
            titleEn: "Python Engineering",
            titleFr: "Ingénierie Python",
            descriptionEn:
              "Asyncio, automation tooling, data processing, and backend microservices.",
            descriptionFr:
              "Asyncio, scripts d'automatisation, traitement de données et architectures backend.",
          },
          {
            slug: "optimization",
            titleEn: "Code Optimization",
            titleFr: "Optimisation de Code",
            descriptionEn:
              "Memory profiling, execution benchmarks, and high-performance refactoring.",
            descriptionFr:
              "Profilage mémoire, benchmarks de performance et refactorisation haute efficacité.",
          },
        ],
      },
    },
  });

  // 4. Pillar: Computing
  await prisma.pillar.create({
    data: {
      slug: "computing",
      titleEn: "Computing",
      titleFr: "Systèmes & Technologies",
      descriptionEn:
        "Applied artificial intelligence, modern database pipelines, and system security.",
      descriptionFr:
        "Intelligence artificielle appliquée, pipelines de données et sécurité informatique.",
      categories: {
        create: [
          {
            slug: "ai",
            titleEn: "Artificial Intelligence",
            titleFr: "Intelligence Artificielle",
            descriptionEn:
              "Local LLM deployments (Ollama), autonomous agents, and RAG architectures.",
            descriptionFr:
              "Déploiements LLM locaux (Ollama), agents autonomes et architectures RAG.",
          },
          {
            slug: "data",
            titleEn: "Data & Architecture",
            titleFr: "Données & Architecture",
            descriptionEn:
              "Relational database modeling, query tuning, and distributed storage.",
            descriptionFr:
              "Modélisation relationnelle, optimisation des requêtes et stockage distribué.",
          },
          {
            slug: "cybersecurity",
            titleEn: "Cybersecurity",
            titleFr: "Cybersécurité",
            descriptionEn:
              "Network defense protocols, cryptographic implementations, and secure authentication.",
            descriptionFr:
              "Protocoles de défense réseau, implémentations cryptographiques et authentification sécurisée.",
          },
          {
            slug: "governance",
            titleEn: "IT Governance",
            titleFr: "Gouvernance des SI",
            descriptionEn:
              "IT governance, compliance, risk management, and digital transformation.",
            descriptionFr:
              "Gouvernance informatique, conformité, maîtrise des risques et transformation numérique.",
          },
          {
            slug: "cloud",
            titleEn: "Cloud Architecture",
            titleFr: "Architecture Cloud",
            descriptionEn:
              "Cloud platforms, performance engineering, FinOps, and resilient architectures.",
            descriptionFr:
              "Plateformes Cloud, ingénierie des performances, FinOps et architectures résilientes.",
          },
        ],
      },
    },
  });

  // 5. Seed Blog Articles (Bilingual)
  const aiCategory = await prisma.category.findUnique({ where: { slug: "ai" } });
  const governanceCategory = await prisma.category.findUnique({ where: { slug: "governance" } });
  const cloudCategory = await prisma.category.findUnique({ where: { slug: "cloud" } });

  if (aiCategory) {
    await prisma.article.create({
      data: {
        slug: "llm-local-sans-gpu",
        categoryId: aiCategory.id,
        published: true,
        titleFr: "LLM local sans GPU",
        titleEn: "Running a Local LLM without a GPU",
        excerptFr:
          "Découvrez une architecture LLM locale sans GPU dédiée, adaptée aux contraintes de souveraineté, de coût et de sécurité.",
        excerptEn:
          "Explore a local LLM architecture without a dedicated GPU, designed for sovereignty, cost control, and security.",
        tags: JSON.stringify(["#LLM", "#RAG", "#IA souveraine"]),
        readingTimeMinutes: 7,
        contentFr: `
## Pourquoi déployer un LLM local ?

Un déploiement local peut conserver les données sensibles dans l'organisation, réduire la dépendance aux API publiques et rendre les coûts de production plus prévisibles.

## Architecture proposée

- Modèle quantifié exécuté sur Ollama ou un runtime compatible.
- API FastAPI avec validation des entrées et quotas.
- Corpus privé indexé dans une base vectorielle.
- RAG déterministe avec citations obligatoires.
- Journalisation des versions, des requêtes et des sources.

## Dimensionnement sans GPU

Commencez avec un modèle compact adapté à la mémoire disponible. Mesurez le débit, la latence, la qualité des réponses et la consommation CPU/RAM avant toute mise en production. Prévoyez un mode de repli ou une file d'attente pour absorber les pics.

## Garde-fous

La souveraineté ne se résume pas à héberger le modèle sur place : elle exige également le contrôle des données, des dépendances, des journaux, des mises à jour et des accès.
`,
        contentEn: `
## Why run a local LLM?

A local deployment can keep sensitive data inside the organization, reduce reliance on public APIs, and make production costs more predictable.

## Proposed architecture

- Quantized model running through Ollama or a compatible runtime.
- FastAPI service with input validation and quotas.
- Private corpus indexed in a vector database.
- Deterministic RAG with mandatory citations.
- Logging for model versions, requests, and sources.

## Sizing without a GPU

Start with a compact model that fits the available memory. Measure throughput, latency, answer quality, and CPU/RAM usage before production. Include a fallback mode or queue to absorb usage spikes.

## Guardrails

Sovereignty is not just local hosting: it also requires control over data, dependencies, logs, updates, and access.
`,
      },
    });
  }

  if (governanceCategory) {
    await prisma.article.create({
      data: {
        slug: "gouvernance-systemes-information",
        categoryId: governanceCategory.id,
        published: true,
        titleFr: "Gouvernance des systèmes d'information",
        titleEn: "Information Systems Governance",
        excerptFr:
          "Alignez le SI sur les objectifs métier, renforcez la conformité et maîtrisez les risques grâce à une gouvernance IT claire.",
        excerptEn:
          "Align IT with business goals, strengthen compliance, and manage risk through clear IT governance.",
        tags: JSON.stringify(["#Gouvernance", "#SI", "#Architecture"]),
        readingTimeMinutes: 6,
        contentFr: `
## Une gouvernance alignée sur la valeur

La gouvernance des systèmes d'information définit qui décide, quels risques sont acceptés et comment les capacités numériques soutiennent les objectifs métier.

## Cadres essentiels

- COBIT pour la gouvernance IT et les responsabilités.
- ITIL pour l'exploitation des services.
- PMO pour le pilotage portefeuille et les arbitrages.
- Référentiels de sécurité et de conformité adaptés au contexte.

## Mise en oeuvre

Commencez par cartographier les décisions, les propriétaires, les flux critiques et les risques. Installez des indicateurs, des revues régulières et des mécanismes d'escalade. L'objectif est une gouvernance légère, traçable et actionnable.
`,
        contentEn: `
## Governance aligned with value

Information systems governance defines decision ownership, acceptable risks, and how digital capabilities support business objectives.

## Core frameworks

- COBIT for IT governance and accountability.
- ITIL for service operations.
- PMO for portfolio steering and prioritization.
- Security and compliance frameworks appropriate to the context.

## Implementation

Start by mapping decisions, owners, critical flows, and risks. Establish indicators, regular reviews, and escalation mechanisms. The goal is lightweight, auditable, and actionable governance.
`,
      },
    });
  }

  if (cloudCategory) {
    await prisma.article.create({
      data: {
        slug: "architectures-cloud-performance-couts",
        categoryId: cloudCategory.id,
        published: true,
        titleFr: "Architectures Cloud : performance et maîtrise des coûts",
        titleEn: "Cloud Architectures: Performance and Cost Control",
        excerptFr:
          "Optimisez les performances et le scaling de vos architectures Cloud tout en pilotant les dépenses avec une approche FinOps.",
        excerptEn:
          "Optimize performance and scaling while controlling cloud spend with a practical FinOps approach.",
        tags: JSON.stringify(["#Cloud", "#FinOps", "#Architecture"]),
        readingTimeMinutes: 8,
        authors: JSON.stringify([
          { initials: "OH", name: "O. Haddouche" },
          { initials: "AE", name: "Adnane ELHARTI" },
        ]),
        contentFr: `
## Concevoir pour le coût et la performance

Une architecture Cloud efficace part des besoins de charge, de disponibilité et de latence. Le dimensionnement doit être piloté par des mesures, pas par des hypothèses.

## Leviers de maîtrise

- Instances adaptées aux profils de charge.
- Mise à l'échelle automatique avec des limites explicites.
- Instances Spot ou interruption contrôlée lorsque la criticité le permet.
- Réseaux, stockage et données optimisés pour les parcours réels.
- Budgets, alertes et attribution des coûts par équipe ou service.

## FinOps en continu

Mesurez, expliquez les écarts, optimisez et vérifiez les gains. Les choix d'architecture doivent intégrer les coûts récurrents, le coût de sortie des données et le risque opérationnel.
`,
        contentEn: `
## Design for cost and performance

An efficient cloud architecture starts from workload, availability, and latency requirements. Sizing must be driven by measurements rather than assumptions.

## Cost-control levers

- Instances matched to workload profiles.
- Automatic scaling with explicit limits.
- Spot instances or controlled interruption where criticality allows.
- Networks, storage, and data optimized for real usage paths.
- Budgets, alerts, and cost attribution by team or service.

## Continuous FinOps

Measure, explain variance, optimize, and verify savings. Architecture decisions must include recurring cost, data egress, and operational risk.
`,
      },
    });
  }

  // 6. Seed French QCM Questions (Maths & Coding with KaTeX)
  await prisma.qcmQuestion.create({
    data: {
      topic: "Mathématiques",
      difficulty: "Moyen",
      question:
        "Soit la fonction $f(x) = 3x^2 - 4x + 1$ définie sur $\\mathbb{R}$. Quelle est sa dérivée première $f'(x)$ ?",
      explanation:
        "Par dérivation d'un polynôme standard : $(x^n)' = n x^{n-1}$. Dès lors, $(3x^2)' = 6x$ et $(-4x)' = -4$. On obtient donc $f'(x) = 6x - 4$.",
      options: {
        create: [
          { text: "$f'(x) = 6x - 4$", isCorrect: true },
          { text: "$f'(x) = 3x - 4$", isCorrect: false },
          { text: "$f'(x) = 6x^2 - 4$", isCorrect: false },
          { text: "$f'(x) = 6x + 1$", isCorrect: false },
        ],
      },
    },
  });

  await prisma.qcmQuestion.create({
    data: {
      topic: "Mathématiques",
      difficulty: "Difficile",
      question:
        "Quelle est la valeur exacte de l'intégrale définie $\\int_{0}^{1} (4x^3 + 2x) \\, dx$ ?",
      explanation:
        "Une primitive de $4x^3 + 2x$ est $F(x) = x^4 + x^2$. En évaluant entre $0$ et $1$ : $F(1) - F(0) = (1^4 + 1^2) - 0 = 1 + 1 = 2$.",
      options: {
        create: [
          { text: "$2$", isCorrect: true },
          { text: "$1$", isCorrect: false },
          { text: "$4$", isCorrect: false },
          { text: "$\\frac{5}{2}$", isCorrect: false },
        ],
      },
    },
  });

  await prisma.qcmQuestion.create({
    data: {
      topic: "Programmation",
      difficulty: "Facile",
      question:
        "En JavaScript / TypeScript, que renvoie l'évaluation de l'expression `typeof NaN` ?",
      explanation:
        "En spécification ECMAScript, bien que `NaN` représente « Not-a-Number », sa valeur appartient au type primitif `number`.",
      options: {
        create: [
          { text: '`"number"`', isCorrect: true },
          { text: '`"nan"`', isCorrect: false },
          { text: '`"undefined"`', isCorrect: false },
          { text: '`"object"`', isCorrect: false },
        ],
      },
    },
  });

  await prisma.qcmQuestion.create({
    data: {
      topic: "Programmation",
      difficulty: "Moyen",
      question:
        "Quelle est la complexité temporelle asymptotique au pire des cas de la recherche d'un élément dans un tableau trié de taille $n$ par recherche dichotomique (Binary Search) ?",
      explanation:
        "La recherche dichotomique divise l'intervalle de recherche par deux à chaque étape, d'où une relation de récurrence $T(n) = T(n/2) + O(1)$, ce qui donne une complexité temporelle en $\\mathcal{O}(\\log n)$.",
      options: {
        create: [
          { text: "$\\mathcal{O}(\\log n)$", isCorrect: true },
          { text: "$\\mathcal{O}(n)$", isCorrect: false },
          { text: "$\\mathcal{O}(n \\log n)$", isCorrect: false },
          { text: "$\\mathcal{O}(1)$", isCorrect: false },
        ],
      },
    },
  });

  console.log(
    "Database seeded successfully with bilingual pillars, articles, and QCM questions.",
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

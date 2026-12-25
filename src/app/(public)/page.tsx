"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Briefcase, Clock3, FileText, Mail, MapPin } from "lucide-react";
import { submitContactMessage } from "@/lib/actions/contact";
import { useLanguage } from "@/context/LanguageContext";

const SERVICE_ANCHOR_IDS: Record<string, string | undefined> = {
  "cloud-devops": "service-cloud",
  "ia-onpremise": "service-ia",
  "fullstack-mobile": "service-architecture",
};

const content = {
  FR: {
    hero: {
      tag: "Architecture Digitale & Consulting IA",
      titleStart: "Penser le système.",
      titleHighlight: "Architecturer",
      titleEnd: " la transformation.",
      desc: "De la conception d'infrastructures robustes à l'intégration d'une IA souveraine. Une approche hybride entre ingénierie et gouvernance pour piloter votre stratégie digitale",
      badgeTitle: "Consultation Stratégique",
      badgeDesc: "Échangez sur vos besoins en 15 minutes",
      ctaPrimary: "PRENDRE RDV →",
      ctaSecondary: "DÉCOUVRIR LES SERVICES",
    },
    metrics: {
      titleStart: "Des solutions intelligentes, robustes et",
      titleHighlight: "bien gouvernées",
      subtitle:
        "L'alliance de l'intelligence artificielle, de l'ingénierie logicielle et de la gouvernance IT.",
      m1Val: "Gouvernance IT",
      m1Label: "Transformation digitale & stratégie",
      m1Desc:
        "Master en Informatique, Gouvernance et Transformation Digitale. Pilotage de projets technologiques, alignement des systèmes d'information avec la stratégie métier et conduite du changement.",
      m2Val: "100% IA & Data",
      m2Label: "Recherche académique & modélisation",
      m2Desc:
        "Doctorant chercheur à l'Université Mohammed V. Développement de systèmes intelligents et intégration de modèles d'IA avancés (LLM locaux, RAG, architectures NLP).",
      m3Val: "Full-Stack & DevOps",
      m3Label: "Architecture & infrastructure cloud",
      m3Desc:
        "Conception d'architectures logicielles haute performance (FastAPI, Angular) et automatisation des déploiements cloud (Docker, Terraform, AWS, Kafka).",
    },
    pillars: {
      tag: "Champs d'Intervention",
      titleStart: "Une méthode d'excellence fondée sur la",
      titleHighlight: "rigueur",
      subtitle:
        "De l'abstraction logique formelle à l'implémentation logicielle concrète.",
      cards: [
        {
          num: "01",
          tag: "Didactique",
          title: "Mathématiques Lycée & Prépa",
          desc: "Entraînement méthodique axé sur la démonstration pure, la précision du raisonnement et la préparation au Bac SM.",
        },
        {
          tag: "Algorithmique",
          num: "02",
          title: "Computing Sciences",
          desc: "Initiation et renforcement en structures de données, logique booléenne, arithmétique binaire et graphes.",
        },
        {
          tag: "Développement",
          num: "03",
          title: "Ingénierie Full-Stack",
          desc: "Conception d'applications web scalables avec Next.js, TypeScript, MariaDB et déploiement conteneurisé Docker.",
        },
        {
          tag: "Intelligence Artificielle",
          num: "04",
          title: "Intégration IA & LLMs",
          desc: "Conception d'agents intelligents, intégration de modèles d'inférence et automatisation des processus métier.",
        },
      ],
    },
    services: {
      tag: "Offre de Services & Solutions",
      titleStart: "De la vision stratégique à",
      titleHighlight: "l'implémentation technique.",
      subtitle:
        "J'accompagne vos projets technologiques de bout en bout, avec une spécialisation forte en architectures distribuées et IA souveraine.",
      cards: [
        {
          id: "cloud-devops",
          num: "01",
          badge: "Cloud & DevOps",
          title: "1. Ingénierie Cloud, DevOps & FinOps",
          subtitle:
            "« Industrialisez vos déploiements, sécurisez votre production et réduisez vos coûts Cloud. »",
          deliverables: [
            "Conteneurisation Docker & orchestration Kubernetes (EKS)",
            "IaC (Terraform) & pipelines CI/CD",
            "Optimisation des coûts Cloud (FinOps, instances Spot)",
          ],
          cta: "Optimiser votre infrastructure",
          featured: false,
        },
        {
          id: "ia-onpremise",
          num: "02",
          badge: "IA Souveraine",
          title: "2. IA Souveraine (On-Premise) & Automatisation",
          subtitle:
            "« Automatisez vos processus métiers par l'IA tout en gardant 100 % de vos données en interne. »",
          deliverables: [
            "Déploiement local de LLMs & Speech-to-Text hors-ligne",
            "Extraction documentaire (OCR) & remplissage de formulaires",
            "Logique IA intégrée à des règles métier personnalisées",
          ],
          cta: "Déployer votre IA locale",
          featured: true,
        },
        {
          id: "data-bi",
          num: "03",
          badge: "Big Data & BI",
          title: "3. Data Analyse, Big Data & Aide à la Décision",
          subtitle:
            "« Transformez vos données brutes en tableaux de bord prédictifs et en leviers de performance. »",
          deliverables: [
            "Dashboards interactifs & KPIs temps réel (Streamlit)",
            "Pipelines ETL, détection d'anomalies & optimisation SQL",
            "Traitement distribué Big Data & simulations (Monte Carlo)",
          ],
          cta: "Échanger sur vos données",
          featured: false,
        },
        {
          id: "fullstack-mobile",
          num: "04",
          badge: "Web & Mobile",
          title: "4. Développement Full-Stack, Mobile",
          subtitle:
            "« Des applications web et mobiles adaptées à vos besoins opérationnels. »",
          deliverables: [
            "Architectures Web & Microservices (Angular, React, FastAPI, Go)",
            "Applications mobiles intelligentes (Flutter)",
          ],
          cta: "Bâtir votre application",
          featured: false,
        },
        {
          id: "governance-pmo",
          num: "05",
          badge: "Gouvernance & PMO",
          title: "5. Gouvernance IT, PMO & Transformation Digitale",
          subtitle:
            "« Structurez vos projets technologiques et alignez votre système d'information sur vos objectifs. »",
          deliverables: [
            "Audit de maturité digitale & cartographie des processus",
            "Pilotage de projets IT (PMO) & coordination technique",
            "Conception de preuves de concept (PoC) R&D",
          ],
          cta: "Piloter vos projets",
          featured: false,
        },
      ],
      deliverablesTitle: "Livrables & Cas d'usage concrets",
      assurance: [
        {
          title: "Souveraineté & Sécurité",
          desc: "Isolation stricte des données et architectures On-Premise hautement sécurisées.",
        },
        {
          title: "Standards de Production",
          desc: "Code modulaire, conteneurisé, testé et conçu pour une haute scalabilité.",
        },
        {
          title: "Engagement Réactif",
          desc: "Coordination agile, vision ROIste et respect strict des délais de livraison.",
        },
      ],
      ctaTitle: "Prêt à lancer ou optimiser vos solutions digitales ?",
      ctaDesc:
        "Discutons de vos besoins d'architecture, d'ingénierie et d'intégration IA.",
      ctaPrimary: "PRENDRE RDV →",
      ctaSecondary: "ME CONTACTER",
    },
    parcours: {
      tag: "Parcours Académique & Trajectoire",
      titleStart: "Une trajectoire alliant rigueur",
      titleHighlight: "formelle & technologies d'avenir",
      subtitle:
        "De l'exigence des mathématiques fondamentales à la gouvernance digitale et à la recherche doctorale en informatique.",
      stat1Val: "2020 ➔ 2026+",
      stat1Label: "Années d'Excellence",
      stat2Val: "Bac ➔ Doctorat",
      stat2Label: "Progression Continue",
      stat3Val: "Maths & Info",
      stat3Label: "Double Culture Scientifique",
      cvButton: "Consulter le CV complet",
      steps: [
        {
          year: "2020",
          period: "Promotion 2020",
          badge: "Fondations Scientifiques",
          title: "Baccalauréat en Sciences Mathématiques",
          institution: "Filière d'Excellence",
          desc: "Formation intensive et sélective axée sur l'abstraction, l'analyse réelle, l'algèbre et la physique théorique. Acquisition d'une rigueur méthodique et d'une capacité d'analyse déductive poussée.",
          tags: ["Sciences Mathématiques", "Algèbre & Analyse", "Raisonnement Déductif", "Physique Fondamentale"],
          icon: "math",
          status: "completed",
        },
        {
          year: "2024",
          period: "2020 — 2024",
          badge: "Double Compétence Formelle",
          title: "Licence Fondamentale en Mathématiques & Informatique",
          institution: "Faculté des Sciences",
          desc: "Synergie approfondie entre mathématiques pures et informatique : structures de données, algorithmique avancée, théorie des graphes, calcul numérique et fondations du génie logiciel.",
          tags: ["Mathématiques Fondamentales", "Algorithmique & Complexité", "Structures de Données", "Calcul Numérique", "Bases de Données"],
          icon: "code",
          status: "completed",
        },
        {
          year: "2026",
          period: "2024 — 2026",
          badge: "Cycle Supérieur & Stratégie SI",
          title: "Master en Informatique, Gouvernance & Transformation Digitale",
          institution: "Cycle Master Spécialisé",
          desc: "Expertise de haut niveau en architecture des systèmes d'information, pilotage stratégique de projets IT (PMO), ingénierie Cloud/DevOps, sécurité et conduite du changement technologique par l'IA.",
          tags: ["Architecture SI & Cloud", "Gouvernance IT & PMO", "Transformation Digitale", "IA Souveraine", "DevOps & FinOps"],
          icon: "governance",
          status: "completed",
        },
        {
          year: "En cours",
          period: "Depuis 2026 • En cours",
          badge: "Recherche de Pointe & R&D",
          title: "Doctorat en Gouvernance et Transformation Digitale",
          institution: "Université Mohammed V",
          desc: "Recherche doctorale sur la gouvernance des systèmes d’IA agentique : modélisation d’architectures souveraines intégrant supervision humaine, maîtrise des risques opérationnels et conformité des agents autonomes.",
          tags: ["Gouvernance IA Agentique", "Systèmes Multi-Agents", "Auditabilité & Contrôle", "Sécurité & Conformité IA", "Publications R&D"],
          icon: "phd",
          status: "current",
          isCurrent: true,
        },
      ],
    },
    computing: {
      tag: "Ingénierie & R&D",
      titleStart: "L'impact au croisement de la science et du",
      titleHighlight: "code",
      subtitle:
        "Pas seulement des lignes de code : une méthodologie rigoureuse pour concevoir des systèmes résilients et intelligents.",
      pathsTitle: "Ma vision de l'ingénierie",
      paths: [
        {
          badge: "Méthodologie",
          title: "La Rigueur Universitaire",
          desc: "Appliquer la démarche scientifique pour analyser les problèmes complexes, documenter les solutions et garantir des bases théoriques solides avant de coder.",
        },
        {
          badge: "Production-ready",
          title: "La Pragmatique du Terrain",
          desc: "Transformer la théorie en applications concrètes, sécurisées et prêtes pour la production, en respectant les contraintes réelles des entreprises.",
        },
        {
          badge: "Efficience",
          title: "L'Obsession de la Performance",
          desc: "Optimiser chaque ressource (CPU, RAM) et chaque milliseconde, que ce soit pour des architectures distribuées (Kafka) ou de l'IA en local.",
        },
        {
          badge: "IA locale",
          title: "L'Autonomie Technologique",
          desc: "Concevoir des systèmes qui n'ont pas besoin de dépendances externes coûteuses, en capitalisant sur l'IA locale (Ollama) et l'open-source.",
        },
        {
          badge: "Gouvernance",
          title: "La Vision Globale",
          desc: "Ne pas juste coder, mais comprendre l'impact d'un système sur toute l'organisation et anticiper sa transformation digitale à long terme.",
        },
        {
          badge: "Recherche / Doctorat",
          title: "L'Évolution Continue",
          desc: "Rester à la pointe de l'innovation grâce à une veille scientifique constante et à la recherche doctorale active à l'Université Mohammed V.",
        },
      ],
      terminalTitle: "Profil en action",
      edgeBadge: "Mon engagement",
      edgeTitle: "Pourquoi ce profil hybride fait la différence ?",
      edgeDesc:
        "Parce que j'ai un pied dans la recherche et l'autre dans le code, je ne vous apporte pas seulement une solution technique, mais une vision à long terme. Je ne cherche pas à appliquer des recettes, mais à créer des architectures intelligentes, pensées pour durer.",
    },
    projects: {
      tag: "Projets",
      titleStart: "De l'idée à la production :",
      titleHighlight: "des solutions éprouvées",
      subtitle:
        "Une décennie de projets complexes, de l'architecture web au déploiement d'intelligences artificielles souveraines.",
      timelineTitle: "Projets & Réalisations Majeures",
      visit: "Détails & Architecture",
      speech2formDetails: {
        eyebrow: "SOUVERAINETÉ & IA ON-PREMISE",
        title: "Speech2Form : Automatisation de la saisie par dictée vocale locale",
        objectiveLabel: "OBJECTIF BUSINESS & TECHNIQUE",
        objective:
          "Automatiser le remplissage de formulaires complexes par la voix, 100 % en local, sans fuite de données ni GPU coûteux.",
        architectureLabel: "ARCHITECTURE DU SYSTÈME",
        architecture: [
          { title: "Entrée vocale", detail: "Micro ou fichier audio" },
          { title: "Whisper local", detail: "Transcription" },
          { title: "LLaMA 3.2 (3B)", detail: "Extraction structurée" },
          { title: "RAG & Levenshtein", detail: "Validation et correspondance" },
          { title: "API & base de données", detail: "Remplissage final" },
        ],
        missionsLabel: "MISSIONS RÉALISÉES",
        missions: [
          "Conception du pipeline audio vers des données structurées en JSON.",
          "Optimisation et quantification de LLaMA via Ollama pour une inférence rapide sur CPU standard, sans GPU.",
          "Développement d’un RAG déterministe et d’une correction par distance de Levenshtein pour fiabiliser les référentiels métier.",
          "Réalisation de l’API FastAPI, de l’interface Angular et du déploiement Docker On-Premise.",
        ],
        impactLabel: "RÉSULTATS & IMPACT",
        impact: [
          { value: "9,7 ms", label: "par caractère" },
          { value: "97 %", label: "d’exactitude" },
          { value: "100 %", label: "souverain · zéro cloud" },
        ],
        stackLabel: "STACK TECHNIQUE",
        stack: [
          { category: "IA & NLP", technologies: "Whisper · LLaMA 3.2 · Ollama · RAG" },
          { category: "Backend", technologies: "FastAPI · Python · Docker" },
          { category: "Frontend", technologies: "Angular" },
          { category: "Algorithmique", technologies: "Levenshtein · regex avancées" },
        ],
        action: "DISCUTER D’UN PROJET SIMILAIRE",
        close: "Fermer la fenêtre Speech2Form",
      },
      bigDataDetails: {
        eyebrow: "BIG DATA & STREAMING ANALYTICS",
        title: "Supervision Énergétique Big Data : Traitement & Stockage Temps Réel",
        objectiveLabel: "OBJECTIF BUSINESS & TECHNIQUE",
        objective:
          "Ingérer, traiter et historiser en temps réel des millions de flux de consommation énergétique, avec une double visibilité instantanée et historique, sans perte de données.",
        architectureLabel: "ARCHITECTURE DU SYSTÈME",
        architecture: [
          { title: "Flux de données", detail: "Capteurs ou fichiers CSV" },
          { title: "Apache Kafka", detail: "Ingestion distribuée" },
          { title: "TimescaleDB & Lakehouse", detail: "Stockage chaud et froid" },
          { title: "Apache Spark", detail: "ETL et couches médaillon" },
          { title: "Grafana", detail: "Visualisation et alertes" },
        ],
        missionsLabel: "MISSIONS RÉALISÉES",
        missions: [
          "Déploiement d’un cluster Kafka résilient avec rétention de 7 jours pour fiabiliser l’ingestion et éviter la perte de données.",
          "Mise en place d’une architecture Lambda avec double écriture vers TimescaleDB (temps réel) et un Data Lakehouse (historique).",
          "Développement de jobs ETL PySpark en couches Bronze, Silver et Gold, avec Delta Lake, Parquet et transactions ACID.",
          "Provisioning IaC de tableaux de bord Grafana pour le suivi des KPIs et la gestion des alertes.",
        ],
        impactLabel: "RÉSULTATS & IMPACT",
        impact: [
          { value: "1 400+", label: "mesures par cycle" },
          { value: "7 jours", label: "de rétention · zéro perte" },
          { value: "100 %", label: "transactions ACID" },
        ],
        stackLabel: "STACK TECHNIQUE",
        stack: [
          { category: "Ingestion & streaming", technologies: "Apache Kafka · Zookeeper · Python" },
          { category: "Traitement distribué", technologies: "Apache Spark · PySpark · Delta Lake · Parquet" },
          { category: "Base de données", technologies: "TimescaleDB · PostgreSQL" },
          { category: "DevOps & dataviz", technologies: "Docker · Docker Compose · Grafana · IaC" },
        ],
        action: "DISCUTER D’UN PROJET SIMILAIRE",
        close: "Fermer la fenêtre Big Data",
      },
      cloudDetails: {
        eyebrow: "CLOUD COMPUTING & DEVOPS",
        title: "Optimisation Cloud EKS & FinOps",
        objectiveLabel: "OBJECTIF BUSINESS & TECHNIQUE",
        objective:
          "Déployer une infrastructure Kubernetes hautement résiliente, capable d’absorber les pics de charge, tout en réduisant les coûts opérationnels jusqu’à 70 % grâce à l’automatisation.",
        architectureLabel: "ARCHITECTURE DU SYSTÈME",
        architecture: [
          { title: "Code Terraform", detail: "Infrastructure as Code" },
          { title: "AWS VPC", detail: "Réseau isolé" },
          { title: "Amazon EKS", detail: "Control Plane Kubernetes" },
          { title: "Instances EC2 Spot", detail: "Compute optimisé" },
          { title: "Workloads", detail: "Pods Kubernetes" },
        ],
        missionsLabel: "MISSIONS RÉALISÉES",
        missions: [
          "Automatisation IaC du VPC, des sous-réseaux privés, de la NAT Gateway et du cluster avec Terraform, pour des environnements reproductibles.",
          "Déploiement d’un cluster EKS isolé : AWS gère le Control Plane tandis que les nœuds de calcul sont sécurisés dans le réseau privé.",
          "Intégration d’instances EC2 Spot pour réduire les coûts de calcul jusqu’à 76 % par rapport aux instances On-Demand.",
          "Configuration de l’Auto Scaling et du self-healing Kubernetes pour ajuster les ressources et replanifier les pods après une interruption Spot.",
        ],
        impactLabel: "RÉSULTATS & IMPACT",
        impact: [
          { value: "-70 %", label: "de coûts Cloud" },
          { value: "100 %", label: "automatisé avec Terraform" },
          { value: "Self-healing", label: "haute disponibilité" },
        ],
        stackLabel: "STACK TECHNIQUE",
        stack: [
          { category: "Cloud provider", technologies: "Amazon Web Services · AWS" },
          { category: "Infrastructure as Code", technologies: "Terraform" },
          { category: "Orchestration", technologies: "Kubernetes · Amazon EKS" },
          { category: "Réseau & compute", technologies: "AWS VPC · EC2 Spot · Auto Scaling Group" },
        ],
        action: "DISCUTER D’UN PROJET SIMILAIRE",
        close: "Fermer la fenêtre Cloud EKS",
      },
      processMiningDetails: {
        eyebrow: "PROCESS MINING & TRANSFORMATION DIGITALE",
        title:
          "Process Mining & Simulation E-Commerce : Optimisation du Cycle de Commande",
        objectiveLabel: "L’OBJECTIF BUSINESS & TECHNIQUE",
        objective:
          "Comment conjuguer Process Mining et Business Intelligence pour transformer des logs d’événements bruts en outil de pilotage stratégique, identifier les goulots d’étranglement logistiques et simuler le ROI d’une digitalisation ?",
        architectureLabel: "ARCHITECTURE DU SYSTÈME",
        architecture: [
          { title: "LOGS COMMANDES", detail: "Données brutes" },
          { title: "PYTHON & PM4PY", detail: "Inductive Miner" },
          { title: "POWER BI & DAX", detail: "KPIs & carte du Maroc" },
          { title: "SIMULATION ROI", detail: "Scénarios OTIF" },
          { title: "PILOTAGE TRELLO", detail: "Gouvernance agile" },
        ],
        missionsLabel: "MISSIONS RÉALISÉES",
        missions: [
          "Process Discovery & conformité : nettoyage des logs sous Python et découverte du processus réel avec l’algorithme Inductive Miner (réseaux de Petri, arbre de processus et DFG) pour localiser précisément les goulots d’étranglement.",
          "Business Intelligence & géospatial : modélisation des données, création de mesures DAX (Lead Time, taux de service OTIF, anomalies) et cartographie des flux logistiques par ville au Maroc sous Power BI.",
          "Simulation managériale (What-If) : intégration de paramètres dynamiques pour simuler l’impact de l’automatisation des workflows sur les délais de livraison et le taux de commandes à temps.",
          "Stratégie & pilotage agile (PMO) : diagnostics SWOT, PESTEL (Maroc Digital 2030, loi 09-08) et 5 forces de Porter, traduits en dispositif de pilotage opérationnel et gouvernance par rôles sur Trello.",
        ],
        impactLabel: "RÉSULTATS & IMPACT",
        impact: [
          { value: "100 %", label: "fitness · conformité" },
          { value: "-15 %", label: "Lead Time projeté" },
          { value: "32,5 min", label: "goulot critique isolé" },
        ],
        stackLabel: "STACK TECHNIQUE DU PROJET",
        stack: [
          {
            category: "Process Mining & Data",
            technologies: "Python 3.10 · PM4Py · Inductive Miner · Petri Nets · DFG · Pandas",
          },
          {
            category: "Business Intelligence",
            technologies: "Power BI Desktop · Power Query · DAX · Cartographie",
          },
          {
            category: "Gouvernance & PMO",
            technologies: "Trello · Miro · BPMN · SWOT · PESTEL · Porter",
          },
        ],
        action: "DISCUTER D’UN PROJET SIMILAIRE",
        close: "Fermer la fenêtre Process Mining",
      },
      governanceDetails: {
        eyebrow: "GOUVERNANCE IT & RISK MANAGEMENT",
        title:
          "Gouvernance des Risques IT & IA : Workflows Automatisés & Conformité",
        objectiveLabel: "L’OBJECTIF BUSINESS & TECHNIQUE",
        objective:
          "Comment automatiser la détection, l’évaluation et la mitigation des risques IT critiques (par exemple, l’exposition publique d’un bucket AWS S3), tout en alignant la gestion de projet assistée par IA sur COBIT APO13 et le cadre réglementaire ?",
        architectureLabel: "ARCHITECTURE DU SYSTÈME",
        architecture: [
          { title: "AWS S3 / IA CLOUD", detail: "Détection du risque" },
          { title: "CLICKUP (APO13)", detail: "Ticket & champs" },
          { title: "ANALYSE IA", detail: "Score & plan" },
          { title: "ZAPIER", detail: "Orchestration" },
          { title: "SLACK & SHEETS", detail: "Alerte & audit" },
        ],
        missionsLabel: "MISSIONS RÉALISÉES",
        missions: [
          "Gestion des risques COBIT APO13 : simulation d’un incident critique (bucket AWS S3 mal configuré exposant des données clients) et structuration du cycle de traitement sous ClickUp.",
          "Évaluation & mitigation assistées par IA : paramétrage de champs personnalisés (impact 5/5, probabilité 3/5), calcul automatique du score de risque (15/25) à partir des historiques et génération du plan d’atténuation.",
          "Automatisation & traçabilité No-Code : interconnexion via Zapier pour diffuser des alertes en temps réel sur Slack (#risques-it) et alimenter un registre des risques d’audit dans Google Sheets.",
          "Cadrage réglementaire & benchmark IA : comparaison d’Asana, Monday.com et ClickUp, avec recommandations de gouvernance fondées sur la loi 09-08, l’EU AI Act et les recommandations du CESE.",
        ],
        impactLabel: "RÉSULTATS & IMPACT",
        impact: [
          { value: "COBIT APO13", label: "alignement de la gouvernance" },
          { value: "Temps réel", label: "alertes · #risques-it" },
          { value: "Automatique", label: "registre d’audit" },
        ],
        stackLabel: "STACK TECHNIQUE DU PROJET",
        stack: [
          {
            category: "Gouvernance & référentiels",
            technologies: "COBIT APO13 · Loi 09-08 · EU AI Act · PMBOK",
          },
          {
            category: "Gestion de projet & IA",
            technologies: "ClickUp · Asana · Monday.com",
          },
          {
            category: "Automatisation & alerting",
            technologies: "Zapier · Slack · Google Sheets",
          },
          {
            category: "Cloud & sécurité",
            technologies: "AWS S3 · Simulation de risque d’exposition",
          },
        ],
        action: "DISCUTER D’UN PROJET SIMILAIRE",
        close: "Fermer la fenêtre Gouvernance IT",
      },
      financialAnalysisDetails: {
        eyebrow: "BUSINESS INTELLIGENCE & FINANCE",
        title:
          "Analyse Financière avec Power BI : Suivi & Pilotage Temps Réel",
        objectiveLabel: "L’OBJECTIF BUSINESS & TECHNIQUE",
        objective:
          "Comment concevoir un tableau de bord interactif et dynamique pour suivre en temps réel les indicateurs financiers clés (revenus, marges, coûts et ventes) du secteur automobile et soutenir une prise de décision stratégique ?",
        architectureLabel: "ARCHITECTURE DU SYSTÈME",
        architecture: [
          { title: "SCRIPT PYTHON", detail: "Génération automatique" },
          { title: "SQL SERVER / MYSQL", detail: "Stockage structuré" },
          { title: "DIRECT QUERY", detail: "Flux en temps réel" },
          { title: "POWER BI", detail: "Tableaux de bord" },
          { title: "PILOTAGE", detail: "Aide à la décision" },
        ],
        missionsLabel: "MISSIONS RÉALISÉES",
        missions: [
          "Automatisation & simulation (Python) : développement de scripts Python avec Pandas et NumPy pour générer et injecter en continu des données financières réalistes (revenus, bénéfices nets, cash-flow, dettes et coûts publicitaires).",
          "Stockage & modélisation SQL : structuration des données financières et commerciales dans une base relationnelle SQL Server / MySQL pour assurer une extraction fluide et organisée.",
          "Connexion temps réel (Direct Query) : mise en place du mode Direct Query dans Power BI pour actualiser les visuels sans dépendre de caches locaux.",
          "Conception DataViz & analyse ROI : création d’un tableau de bord interactif filtrable par région au Maroc et par année/mois, notamment pour analyser le lien entre dépenses publicitaires et acquisition de clients.",
        ],
        impactLabel: "RÉSULTATS & IMPACT · DONNÉES SIMULÉES",
        impact: [
          { value: "33 M MAD", label: "de revenus suivis" },
          { value: "6 897", label: "véhicules · 3 106 clients" },
          { value: "Temps réel", label: "actualisation Direct Query" },
        ],
        stackLabel: "STACK TECHNIQUE DU PROJET",
        stack: [
          {
            category: "Business Intelligence",
            technologies: "Microsoft Power BI · Direct Query · Cartographie · KPIs",
          },
          {
            category: "Bases de données",
            technologies: "SQL Server · MySQL",
          },
          {
            category: "Scripting & automatisation",
            technologies: "Python · Pandas · NumPy",
          },
        ],
        action: "DISCUTER D’UN PROJET SIMILAIRE",
        close: "Fermer la fenêtre Analyse Financière",
      },
      items: [
        {
          name: "Speech2Form",
          category: "IA Souveraine & On-Premise",
          desc: "Plateforme IA de remplissage automatique de formulaires par dictée vocale sans fuite de données (Whisper local, RAG déterministe, Ollama/LLaMA 3.2, FastAPI, Angular). 97% d'exactitude et 9,7 ms/caractère sur CPU standard.",
          stack: ["Whisper", "LLaMA 3.2", "Ollama", "RAG", "FastAPI", "Angular", "Docker"],
          badge: "IA Souveraine",
          highlights: "97% exactitude · Zéro fuite de données · Déploiement sans GPU",
          href: "#contact",
        },
        {
          name: "Optimisation Cloud EKS & FinOps",
          category: "Cloud Computing & DevOps",
          desc: "Déploiement IaC via Terraform d'un cluster Amazon EKS multi-AZ hautement résilient dans un VPC isolé avec sous-réseaux privés et NAT Gateway. Jusqu'à -70% de coûts Cloud via EC2 Spot, Auto Scaling dynamique et résilience Self-Healing sous Kubernetes.",
          stack: ["AWS EKS", "Terraform", "Kubernetes", "AWS VPC", "EC2 Spot", "Auto Scaling", "FinOps"],
          badge: "Cloud & FinOps",
          highlights: "-70% de coûts Cloud · IaC Terraform · Self-Healing EKS",
          href: "#contact",
        },
        {
          name: "Supervision Énergétique Big Data",
          category: "Big Data & Streaming Analytics",
          desc: "Architecture Lambda temps réel pour la supervision télémétrique de réseaux électriques. Ingestion Kafka/Zookeeper sous Docker, stockage hybride TimescaleDB & Data Lakehouse médaillon (Delta Lake ACID, Parquet), jobs Spark distribués et Grafana IaC.",
          stack: ["Apache Kafka", "Apache Spark", "PySpark", "Delta Lake", "TimescaleDB", "Grafana", "Docker"],
          badge: "Big Data & Streaming",
          highlights: "Architecture Lambda · Ingestion Kafka · Delta Lake ACID",
          href: "#contact",
        },
        {
          name: "Process Mining & Simulation\nE-Commerce",
          category: "Process Mining & Business Intelligence",
          desc: "Diagnostic des goulots d'étranglement logistiques par Process Mining (Python pm4py, Inductive Miner, Réseaux de Petri, DFG). Tableau de bord Power BI (DAX, cartographie géospatiale Maroc, simulation Lead Time & OTIF) et pilotage agile Trello.",
          stack: ["Python pm4py", "Power BI", "DAX", "Process Mining", "Petri Nets", "Trello PMO"],
          badge: "Transformation Digitale",
          highlights: "Inductive Miner · Simulation Power BI · Cartographie Maroc",
          href: "#contact",
        },
        {
          name: "Gouvernance des Risques IT & IA",
          category: "Gouvernance IT & Risk Management",
          desc: "Cadre automatisé de gestion des risques IT critiques et conformité IA aligné sur COBIT APO13. Workflows automatisés d'alerte et de mitigation via ClickUp, Zapier, Google Sheets et Slack, simulation de risques Cloud (S3) et cadrage réglementaire (CNDP, EU AI Act).",
          stack: ["COBIT APO13", "ClickUp", "Zapier", "Slack API", "AWS S3", "Gouvernance IA", "Power BI"],
          badge: "Gouvernance & Risques",
          highlights: "Framework COBIT · Workflows automatisés · Régulation IA & CNDP",
          href: "#contact",
        },
        {
          name: "Analyse financière avec Power BI",
          category: "Business Intelligence & Finance",
          desc: "Tableau de bord interactif pour analyser les ventes, revenus, marges et coûts opérationnels d'une entreprise du secteur automobile, avec des filtres par région et période. Les données financières sont simulées et générées avec Python.",
          stack: ["Power BI", "Python", "SQL Server", "MySQL"],
          badge: "Analyse financière",
          highlights: "KPI financiers · Analyse régionale · Données simulées",
          href: "#contact",
        },
      ],
      ctaTitle: "Un projet d'architecture ou de transformation digitale ?",
      ctaDesc:
        "Intelligence artificielle, Big Data, Cloud Kubernetes ou gouvernance IT : échangeons sur vos objectifs stratégiques.",
      ctaBtn: "DISCUTER DE MON PROJET →",
    },
    diagnostic: {
      tag: "Consultation & Cadrage",
      titleStart: "Échangez sur votre vision",
      titleHighlight: "technologique",
      desc: "Bénéficiez d'une analyse préliminaire de vos enjeux d'architecture logicielle, de modernisation cloud et d'intégration de modèles d'IA adaptés à vos cas d'usage.",
      levelLabel: "Type d’intervention",
      emailLabel: "Adresse Email professionnelle",
      btnStart: "PRENDRE RDV →",
      needsBadge: "DÉCOUVREZ VOS BESOINS",
      objectiveTitle: "Quel est l'objectif de votre projet ?",
      interventions: [
        {
          id: "web-cloud",
          label: "Architecture Web & Cloud (Angular, Node.js, Docker)",
          topic: "Architecture Web & Cloud",
          goals: [
            { id: "scalable", label: "Concevoir une architecture web/cloud scalable et sécurisée" },
            { id: "modernize", label: "Moderniser mes applications avec Angular, Node.js et Docker" },
            { id: "deploy", label: "Déployer une infrastructure cloud fiable et automatisée" },
          ],
        },
        {
          id: "ai-llm",
          label: "Intégration Intelligence Artificielle & LLMs",
          topic: "IA & LLMs",
          goals: [
            { id: "llms", label: "Intégrer des LLMs locaux ou via API" },
            { id: "agents", label: "Automatiser mes processus avec des agents IA" },
            { id: "sovereign", label: "Exploiter mes données avec une IA souveraine" },
          ],
        },
        {
          id: "systems-audit",
          label: "Audit & Optimisation de Systèmes",
          topic: "Audit de systèmes",
          goals: [
            { id: "performance", label: "Auditer la performance et la scalabilité de mes systèmes" },
            { id: "costs", label: "Réduire les coûts et optimiser les ressources" },
            { id: "security", label: "Renforcer la sécurité et la fiabilité de l'infrastructure" },
          ],
        },
        {
          id: "strategic-advisory",
          label: "Accompagnement & Conseil Stratégique",
          topic: "Conseil stratégique",
          goals: [
            { id: "roadmap", label: "Définir une feuille de route technologique claire" },
            { id: "choices", label: "Choisir les architectures et technologies adaptées" },
            { id: "transformation", label: "Piloter la transformation digitale de mon organisation" },
          ],
        },
      ],
    },
    certs: {
      tag: "Accréditations & Titres",
      titleStart: "Certifications & Formations",
      titleHighlight: "Professionnelles",
      subtitle:
        "Certifications obtenues et formations en cours en Python, Deep Learning, IA générative et Excel.",
      c1Org: "University of Michigan · Coursera",
      c1Title: "Python for Everybody Specialization",
      c1Desc: "Spécialisation complète en programmation Python.",
      c1Foot: "Certificat obtenu · 5 septembre 2024",
      c2Org: "DeepLearning.AI",
      c2Title: "Machine Learning Specialization",
      c2Desc:
        "Parcours de formation en Machine Learning : apprentissage supervisé, algorithmes avancés et apprentissage non supervisé.",
      c2Foot: "Certificat obtenu · 10 janvier 2026",
      c3Org: "DeepLearning.AI",
      c3Title: "Generative AI with Large Language Models",
      c3Desc:
        "Formation sur les modèles de langage de grande taille et l'architecture Transformer.",
      c3Foot: "Formation en cours",
      c4Org: "LinkedIn Learning",
      c4Title: "L'essentiel d'Excel (Microsoft 365)",
      c4Desc: "Formation aux fonctionnalités essentielles de Microsoft Excel.",
      c4Foot: "Certificat obtenu · juillet 2024",
    },
    contact: {
      titleStart: "Parlons de votre projet ou de vos",
      titleHighlight: "objectifs",
      subtitle:
        "Pour une mission d'architecture, un audit de données, le déploiement d'une IA souveraine ou le pilotage de votre transformation digitale.",
      nameLabel: "Nom & Prénom",
      emailLabel: "Adresse Email",
      natureLabel: "Domaine d'intervention",
      detailsPlaceholder:
        "Décrivez brièvement votre contexte, vos enjeux techniques ou vos délais...",
      opt1: "Data Analyse, Big Data & Aide à la Décision",
      opt2: "IA Souveraine (On-Premise) & Automatisation",
      opt3: "Ingénierie Cloud, DevOps & FinOps",
      opt4: "Développement Full-Stack, Mobile & IoT",
      opt5: "Gouvernance IT, PMO & Transformation Digitale",
      optOther: "Autre projet ou conseil",
      detailsLabel: "Précisez vos besoins ou objectifs techniques...",
      btnSend: "ENVOYER LA DEMANDE →",
      postureTitle: "Posture Professionnelle",
      postureDesc:
        "Une démarche d'ingénierie rigoureuse, orientée valeur métier, respect des contraintes de souveraineté et excellence d'exécution.",
      loc: "Maroc & International",
      status: "Digital Solutions Architect & AI Consultant • Systèmes distribués, Cloud & IA",
      responseTime: "Réponse sous 24 h ouvrées",
      networks: "Réseaux & Plateformes",
      copy: "Oussama Haddouche • Digital Solutions & AI Consulting.",
    },
  },
  EN: {
    hero: {
      tag: "Digital Solutions & AI Consulting",
      titleStart: "Design the system.",
      titleHighlight: "Architect",
      titleEnd: " the transformation.",
      desc: "From designing robust infrastructures to integrating sovereign AI. A hybrid approach between engineering and governance to drive your digital strategy.",
      badgeTitle: "Strategic Consultation",
      badgeDesc: "Discuss your roadmap in 15 minutes",
      ctaPrimary: "BOOK A CALL →",
      ctaSecondary: "EXPLORE SERVICES",
    },
    metrics: {
      titleStart: "Intelligent, robust and",
      titleHighlight: "well-governed solutions",
      subtitle:
        "The combination of artificial intelligence, software engineering, and IT governance.",
      m1Val: "IT Governance",
      m1Label: "Digital transformation & strategy",
      m1Desc:
        "Master's degree in Computer Science, Governance, and Digital Transformation. Leading technology projects, aligning information systems with business strategy, and driving change.",
      m2Val: "100% AI & Data",
      m2Label: "Academic research & modeling",
      m2Desc:
        "PhD researcher at Mohammed V University. Developing intelligent systems and integrating advanced AI models (local LLMs, RAG, and NLP architectures).",
      m3Val: "Full-Stack & DevOps",
      m3Label: "Cloud architecture & infrastructure",
      m3Desc:
        "Designing high-performance software architectures (FastAPI, Angular) and automating cloud deployments (Docker, Terraform, AWS, Kafka).",
    },
    pillars: {
      tag: "Fields of Intervention",
      titleStart: "A method of excellence grounded in",
      titleHighlight: "rigor",
      subtitle:
        "Bridging formal mathematical abstraction with modern software engineering.",
      cards: [
        {
          num: "01",
          tag: "Didactics",
          title: "High School & Prep Maths",
          desc: "Methodical mentoring focusing on formal proofs, logical consistency, and rigorous exam preparation.",
        },
        {
          num: "02",
          tag: "Algorithms",
          title: "Computing Sciences",
          desc: "In-depth coaching in data structures, boolean logic, discrete mathematics, and graph algorithms.",
        },
        {
          num: "03",
          tag: "Engineering",
          title: "Full-Stack Development",
          desc: "Architecting resilient and scalable web systems using Next.js, TypeScript, MariaDB, and Docker.",
        },
        {
          num: "04",
          tag: "Artificial Intelligence",
          title: "AI & LLM Integration",
          desc: "Architecting intelligent agents, on-device neural model inference, and automated data processing workflows.",
        },
      ],
    },
    services: {
      tag: "Services & Solutions",
      titleStart: "From strategic vision to",
      titleHighlight: "technical implementation.",
      subtitle:
        "I support your technology projects end to end, with a strong specialization in distributed architectures and sovereign AI.",
      cards: [
        {
          id: "cloud-devops",
          num: "01",
          badge: "Cloud & DevOps",
          title: "1. Cloud Engineering, DevOps & FinOps",
          subtitle:
            "« Industrialize deployments, secure production, and optimize Cloud infrastructure costs. »",
          deliverables: [
            "Docker containerization & Kubernetes orchestration (EKS)",
            "IaC (Terraform) & CI/CD pipelines",
            "Cloud cost optimization (FinOps, Spot instances)",
          ],
          cta: "Optimize your Cloud",
          featured: false,
        },
        {
          id: "ia-onpremise",
          num: "02",
          badge: "Sovereign AI",
          title: "2. Sovereign AI (On-Premise) & Automation",
          subtitle:
            "« Automate your core business processes with AI while keeping 100% of your data on-premise. »",
          deliverables: [
            "On-premise deployment of local LLMs & offline Speech-to-Text",
            "Document extraction (OCR) & automated form processing",
            "AI logic integrated with custom business rules",
          ],
          cta: "Deploy on-premise AI",
          featured: true,
        },
        {
          id: "data-bi",
          num: "03",
          badge: "Big Data & BI",
          title: "3. Data Analytics, Big Data & Decision Support",
          subtitle:
            "« Turn raw data into predictive dashboards and actionable performance drivers. »",
          deliverables: [
            "Interactive dashboards & real-time KPIs (Streamlit)",
            "ETL pipelines, anomaly detection & SQL optimization",
            "Distributed Big Data processing & simulations (Monte Carlo)",
          ],
          cta: "Discuss your data",
          featured: false,
        },
        {
          id: "fullstack-mobile",
          num: "04",
          badge: "Web & Mobile",
          title: "4. Full-Stack & Mobile Development",
          subtitle:
            "« Web and mobile applications tailored to your operational needs. »",
          deliverables: [
            "Web & Microservices architectures (Angular, React, FastAPI, Go)",
            "Intelligent cross-platform mobile apps (Flutter)",
          ],
          cta: "Launch your application",
          featured: false,
        },
        {
          id: "governance-pmo",
          num: "05",
          badge: "IT Governance & PMO",
          title: "5. IT Governance, PMO & Digital Transformation",
          subtitle:
            "« Structure technological initiatives and align information systems with business goals. »",
          deliverables: [
            "Digital maturity audit & business process mapping",
            "IT project management (PMO) & technical leadership",
            "R&D Proof of Concept (PoC) design & implementation",
          ],
          cta: "Structure your projects",
          featured: false,
        },
      ],
      deliverablesTitle: "Deliverables & Concrete Use Cases",
      assurance: [
        {
          title: "Sovereignty & Security",
          desc: "Strict data isolation and hardened on-premise architectures.",
        },
        {
          title: "Production Standards",
          desc: "Modular, containerized, rigorously tested code built for scale.",
        },
        {
          title: "Agile Leadership",
          desc: "Fast-paced coordination, ROI-focused methodology, and on-time delivery.",
        },
      ],
      ctaTitle: "Ready to elevate your digital solutions?",
      ctaDesc:
        "Let's discuss your architecture, software engineering, and AI integration needs.",
      ctaPrimary: "BOOK A CALL →",
      ctaSecondary: "GET IN TOUCH",
    },
    parcours: {
      tag: "Academic Journey & Trajectory",
      titleStart: "A trajectory bridging formal",
      titleHighlight: "rigor & future technologies",
      subtitle:
        "From fundamental mathematical proofs to digital enterprise governance and doctoral research in computer science.",
      stat1Val: "2020 ➔ 2026+",
      stat1Label: "Years of Academic Excellence",
      stat2Val: "Bac ➔ Doctorate",
      stat2Label: "Unbroken Progression",
      stat3Val: "Maths & Computing",
      stat3Label: "Dual Scientific Culture",
      cvButton: "View Detailed Resume / CV",
      steps: [
        {
          year: "2020",
          period: "Class of 2020",
          badge: "Scientific Foundations",
          title: "Baccalaureate in Mathematical Sciences",
          institution: "Excellence High School Track",
          desc: "Intensive selective curriculum focusing on pure mathematical proofs, real analysis, abstract algebra, and theoretical physics. Cultivated deductive methodology, discipline, and systematic reasoning.",
          tags: ["Mathematical Sciences", "Algebra & Calculus", "Deductive Reasoning", "Fundamental Physics"],
          icon: "math",
          status: "completed",
        },
        {
          year: "2024",
          period: "2020 — 2024",
          badge: "Dual Scientific Core",
          title: "Bachelor's Degree in Mathematics & Computer Science",
          institution: "Faculty of Sciences",
          desc: "Rigorous convergence between pure mathematics and computer science fundamentals: advanced algorithmics, abstract data structures, graph theory, numerical computing, and software engineering.",
          tags: ["Fundamental Mathematics", "Algorithms & Complexity", "Data Structures", "Numerical Computing", "Databases"],
          icon: "code",
          status: "completed",
        },
        {
          year: "2026",
          period: "2024 — 2026",
          badge: "Graduate Specialization",
          title: "Master's in Computer Science, Governance & Digital Transformation",
          institution: "Master Graduate Program",
          desc: "Executive training in enterprise IT architecture, strategic project office management (PMO), cloud DevOps operations, security frameworks, and AI-driven organizational transformation.",
          tags: ["IT Architecture & Cloud", "IT Governance & PMO", "Digital Transformation", "Sovereign AI", "DevOps & FinOps"],
          icon: "governance",
          status: "completed",
        },
        {
          year: "In Progress",
          period: "Since 2026 • In Progress",
          badge: "Advanced Research & R&D",
          title: "Ph.D. in Governance and Digital Transformation",
          institution: "Mohammed V University",
          desc: "Doctoral research on governance of agentic AI systems: modeling sovereign architectures with human oversight, operational risk control, and autonomous-agent compliance.",
          tags: ["Agentic AI Governance", "Multi-Agent Systems", "Auditability & Control", "AI Safety & Compliance", "R&D Publications"],
          icon: "phd",
          status: "current",
          isCurrent: true,
        },
      ],
    },
    computing: {
      tag: "Engineering & R&D",
      titleStart: "The impact at the intersection of science and",
      titleHighlight: "code",
      subtitle:
        "More than lines of code: a rigorous methodology for designing resilient, intelligent systems.",
      pathsTitle: "My engineering mindset",
      paths: [
        {
          badge: "Methodology",
          title: "Academic Rigor",
          desc: "Apply the scientific method to analyze complex problems, document solutions, and establish solid theoretical foundations before coding.",
        },
        {
          badge: "Production-ready",
          title: "Practicality in the Field",
          desc: "Turn theory into concrete, secure, production-ready applications while respecting real-world business constraints.",
        },
        {
          badge: "Efficiency",
          title: "Performance Obsession",
          desc: "Optimize every resource (CPU, RAM) and every millisecond, whether for distributed architectures (Kafka) or local AI.",
        },
        {
          badge: "Local AI",
          title: "Technological Autonomy",
          desc: "Design systems without costly external dependencies, built on local AI (Ollama) and open source.",
        },
        {
          badge: "Governance",
          title: "Global Perspective",
          desc: "Go beyond coding: understand a system's impact across an organization and anticipate its long-term digital transformation.",
        },
        {
          badge: "Research / PhD",
          title: "Continuous Evolution",
          desc: "Stay at the forefront of innovation through ongoing scientific research and active doctoral work at Mohammed V University.",
        },
      ],
      terminalTitle: "Profile in action",
      edgeBadge: "My commitment",
      edgeTitle: "Why does this hybrid profile make a difference?",
      edgeDesc:
        "With one foot in research and the other in code, I bring you more than a technical solution: a long-term vision. I don't apply recipes; I build intelligent architectures designed to last.",
    },
    projects: {
      tag: "Projects",
      titleStart: "From idea to production:",
      titleHighlight: "proven solutions",
      subtitle:
        "A decade of complex projects, from web architecture to sovereign artificial intelligence deployments.",
      timelineTitle: "Featured Projects & Architectures",
      visit: "Details & Architecture",
      speech2formDetails: {
        eyebrow: "SOVEREIGNTY & ON-PREMISE AI",
        title: "Speech2Form: automated form filling with local voice dictation",
        objectiveLabel: "BUSINESS & TECHNICAL GOAL",
        objective:
          "Automate complex form filling by voice, fully on-premise, with no data leaks and no costly GPUs.",
        architectureLabel: "SYSTEM ARCHITECTURE",
        architecture: [
          { title: "Voice input", detail: "Microphone or audio file" },
          { title: "Local Whisper", detail: "Transcription" },
          { title: "LLaMA 3.2 (3B)", detail: "Structured extraction" },
          { title: "RAG & Levenshtein", detail: "Validation and matching" },
          { title: "API & database", detail: "Final form filling" },
        ],
        missionsLabel: "WHAT I DELIVERED",
        missions: [
          "Designed the audio-to-structured-JSON processing pipeline.",
          "Optimized and quantized LLaMA with Ollama for fast inference on standard CPUs, without a GPU.",
          "Built deterministic RAG and Levenshtein-based correction for reliable matching against business reference data.",
          "Delivered the FastAPI backend, Angular interface, and secure Docker On-Premise deployment.",
        ],
        impactLabel: "RESULTS & IMPACT",
        impact: [
          { value: "9.7 ms", label: "per character" },
          { value: "97%", label: "accuracy" },
          { value: "100%", label: "sovereign · zero cloud" },
        ],
        stackLabel: "TECH STACK",
        stack: [
          { category: "AI & NLP", technologies: "Whisper · LLaMA 3.2 · Ollama · RAG" },
          { category: "Backend", technologies: "FastAPI · Python · Docker" },
          { category: "Frontend", technologies: "Angular" },
          { category: "Algorithms", technologies: "Levenshtein · advanced regex" },
        ],
        action: "DISCUSS A SIMILAR PROJECT",
        close: "Close Speech2Form dialog",
      },
      bigDataDetails: {
        eyebrow: "BIG DATA & STREAMING ANALYTICS",
        title: "Big Data Energy Monitoring: Real-Time Processing & Storage",
        objectiveLabel: "BUSINESS & TECHNICAL GOAL",
        objective:
          "Ingest, process, and archive millions of energy consumption events in real time, with both live and historical visibility and no data loss.",
        architectureLabel: "SYSTEM ARCHITECTURE",
        architecture: [
          { title: "Data streams", detail: "Sensors or CSV files" },
          { title: "Apache Kafka", detail: "Distributed ingestion" },
          { title: "TimescaleDB & Lakehouse", detail: "Hot and cold storage" },
          { title: "Apache Spark", detail: "ETL and medallion layers" },
          { title: "Grafana", detail: "Visualization and alerting" },
        ],
        missionsLabel: "WHAT I DELIVERED",
        missions: [
          "Deployed a resilient Kafka cluster with 7-day retention to secure ingestion and prevent data loss.",
          "Implemented a Lambda architecture with dual writes to TimescaleDB (real-time) and a Data Lakehouse (historical).",
          "Built PySpark ETL jobs across Bronze, Silver, and Gold layers using Delta Lake, Parquet, and ACID transactions.",
          "Provisioned Grafana dashboards as IaC for KPI monitoring and alerting.",
        ],
        impactLabel: "RESULTS & IMPACT",
        impact: [
          { value: "1,400+", label: "measurements per cycle" },
          { value: "7 days", label: "retention · zero data loss" },
          { value: "100%", label: "ACID transactions" },
        ],
        stackLabel: "TECH STACK",
        stack: [
          { category: "Ingestion & streaming", technologies: "Apache Kafka · Zookeeper · Python" },
          { category: "Distributed processing", technologies: "Apache Spark · PySpark · Delta Lake · Parquet" },
          { category: "Database", technologies: "TimescaleDB · PostgreSQL" },
          { category: "DevOps & dataviz", technologies: "Docker · Docker Compose · Grafana · IaC" },
        ],
        action: "DISCUSS A SIMILAR PROJECT",
        close: "Close Big Data dialog",
      },
      cloudDetails: {
        eyebrow: "CLOUD COMPUTING & DEVOPS",
        title: "Cloud EKS & FinOps Optimization",
        objectiveLabel: "BUSINESS & TECHNICAL GOAL",
        objective:
          "Deploy highly resilient Kubernetes infrastructure that absorbs traffic spikes while reducing operating costs by up to 70% through full automation.",
        architectureLabel: "SYSTEM ARCHITECTURE",
        architecture: [
          { title: "Terraform code", detail: "Infrastructure as Code" },
          { title: "AWS VPC", detail: "Isolated network" },
          { title: "Amazon EKS", detail: "Kubernetes control plane" },
          { title: "EC2 Spot instances", detail: "Cost-optimized compute" },
          { title: "Workloads", detail: "Kubernetes pods" },
        ],
        missionsLabel: "WHAT I DELIVERED",
        missions: [
          "Automated the VPC, private subnets, NAT Gateway, and cluster with Terraform for reproducible environments.",
          "Deployed an isolated EKS cluster: AWS manages the control plane while worker nodes run securely in a private network.",
          "Integrated EC2 Spot instances to reduce compute costs by up to 76% compared with On-Demand instances.",
          "Configured Auto Scaling and Kubernetes self-healing to adjust capacity and reschedule pods after Spot interruptions.",
        ],
        impactLabel: "RESULTS & IMPACT",
        impact: [
          { value: "-70%", label: "cloud costs" },
          { value: "100%", label: "automated with Terraform" },
          { value: "Self-healing", label: "high availability" },
        ],
        stackLabel: "TECH STACK",
        stack: [
          { category: "Cloud provider", technologies: "Amazon Web Services · AWS" },
          { category: "Infrastructure as Code", technologies: "Terraform" },
          { category: "Orchestration", technologies: "Kubernetes · Amazon EKS" },
          { category: "Networking & compute", technologies: "AWS VPC · EC2 Spot · Auto Scaling Group" },
        ],
        action: "DISCUSS A SIMILAR PROJECT",
        close: "Close Cloud EKS dialog",
      },
      processMiningDetails: {
        eyebrow: "PROCESS MINING & DIGITAL TRANSFORMATION",
        title: "Process Mining & E-Commerce Simulation: Order Cycle Optimization",
        objectiveLabel: "BUSINESS & TECHNICAL GOAL",
        objective:
          "How can Process Mining and Business Intelligence turn raw event logs into a strategic decision-making tool, identify logistics bottlenecks, and simulate the ROI of digitalization?",
        architectureLabel: "SYSTEM ARCHITECTURE",
        architecture: [
          { title: "ORDER LOGS", detail: "Raw data" },
          { title: "PYTHON & PM4PY", detail: "Inductive Miner" },
          { title: "POWER BI & DAX", detail: "KPIs & Morocco map" },
          { title: "ROI SIMULATION", detail: "OTIF scenarios" },
          { title: "TRELLO GOVERNANCE", detail: "Agile governance" },
        ],
        missionsLabel: "WHAT I DELIVERED",
        missions: [
          "Process discovery & conformance: cleaned event logs with Python and discovered the actual process using the Inductive Miner algorithm (Petri nets, process tree, and DFG) to pinpoint bottlenecks.",
          "Business intelligence & geospatial analytics: modeled data, created DAX measures (Lead Time, OTIF service rate, anomalies), and mapped logistics flows by city in Morocco with Power BI.",
          "Management simulation (What-If): integrated dynamic parameters to simulate how workflow automation affects delivery times and on-time order rates.",
          "Strategy & agile PMO: conducted SWOT, PESTEL (Morocco Digital 2030, Law 09-08), and Porter's Five Forces analyses, translating them into operational oversight and role-based governance in Trello.",
        ],
        impactLabel: "RESULTS & IMPACT",
        impact: [
          { value: "100%", label: "fitness · conformance" },
          { value: "-15%", label: "projected Lead Time" },
          { value: "32.5 min", label: "critical bottleneck isolated" },
        ],
        stackLabel: "PROJECT TECH STACK",
        stack: [
          {
            category: "Process Mining & Data",
            technologies: "Python 3.10 · PM4Py · Inductive Miner · Petri Nets · DFG · Pandas",
          },
          {
            category: "Business Intelligence",
            technologies: "Power BI Desktop · Power Query · DAX · Mapping",
          },
          {
            category: "Governance & PMO",
            technologies: "Trello · Miro · BPMN · SWOT · PESTEL · Porter",
          },
        ],
        action: "DISCUSS A SIMILAR PROJECT",
        close: "Close Process Mining dialog",
      },
      governanceDetails: {
        eyebrow: "IT GOVERNANCE & RISK MANAGEMENT",
        title: "IT & AI Risk Governance: Automated Workflows & Compliance",
        objectiveLabel: "BUSINESS & TECHNICAL GOAL",
        objective:
          "How can critical IT risks (such as a publicly exposed AWS S3 bucket) be detected, assessed, and mitigated automatically, while aligning AI-assisted project management with COBIT APO13 and regulatory requirements?",
        architectureLabel: "SYSTEM ARCHITECTURE",
        architecture: [
          { title: "AWS S3 / CLOUD AI", detail: "Risk detection" },
          { title: "CLICKUP (APO13)", detail: "Ticket & fields" },
          { title: "AI ANALYSIS", detail: "Score & action plan" },
          { title: "ZAPIER", detail: "Orchestration" },
          { title: "SLACK & SHEETS", detail: "Alert & audit" },
        ],
        missionsLabel: "WHAT I DELIVERED",
        missions: [
          "COBIT APO13 risk management: simulated a critical incident involving a misconfigured AWS S3 bucket exposing customer data, then structured the response lifecycle in ClickUp.",
          "AI-assisted assessment & mitigation: configured custom impact (5/5) and likelihood (3/5) fields, automatically calculated a risk score (15/25) from historical data, and generated a mitigation plan.",
          "No-code automation & traceability: connected tools with Zapier to send real-time alerts to Slack (#risques-it) and automatically maintain an audit risk register in Google Sheets.",
          "Regulatory scoping & AI benchmark: compared Asana, Monday.com, and ClickUp, and developed governance recommendations covering Law 09-08, the EU AI Act, and CESE guidance.",
        ],
        impactLabel: "RESULTS & IMPACT",
        impact: [
          { value: "COBIT APO13", label: "governance alignment" },
          { value: "Real time", label: "alerts · #risques-it" },
          { value: "Automated", label: "audit register" },
        ],
        stackLabel: "PROJECT TECH STACK",
        stack: [
          {
            category: "Governance & frameworks",
            technologies: "COBIT APO13 · Law 09-08 · EU AI Act · PMBOK",
          },
          {
            category: "Project management & AI",
            technologies: "ClickUp · Asana · Monday.com",
          },
          {
            category: "Automation & alerting",
            technologies: "Zapier · Slack · Google Sheets",
          },
          {
            category: "Cloud & security",
            technologies: "AWS S3 · Exposure risk simulation",
          },
        ],
        action: "DISCUSS A SIMILAR PROJECT",
        close: "Close IT Governance dialog",
      },
      financialAnalysisDetails: {
        eyebrow: "BUSINESS INTELLIGENCE & FINANCE",
        title:
          "Financial Analysis with Power BI: Real-Time Monitoring & Decision Support",
        objectiveLabel: "BUSINESS & TECHNICAL GOAL",
        objective:
          "How can an interactive, dynamic dashboard track key automotive financial indicators (revenue, margins, costs, and sales) in real time to support strategic decision-making?",
        architectureLabel: "SYSTEM ARCHITECTURE",
        architecture: [
          { title: "PYTHON SCRIPT", detail: "Automated generation" },
          { title: "SQL SERVER / MYSQL", detail: "Structured storage" },
          { title: "DIRECT QUERY", detail: "Real-time data flow" },
          { title: "POWER BI", detail: "Dashboards" },
          { title: "DECISION SUPPORT", detail: "Business stakeholders" },
        ],
        missionsLabel: "WHAT I DELIVERED",
        missions: [
          "Automation & simulation (Python): developed Python scripts with Pandas and NumPy to continuously generate and ingest realistic financial data (revenue, net profit, cash flow, debt, and advertising costs).",
          "SQL storage & modeling: structured financial and commercial data in a relational SQL Server / MySQL database for organized, efficient extraction.",
          "Real-time connection (Direct Query): configured Power BI DirectQuery to refresh visuals without relying on local caches.",
          "Data visualization & ROI analysis: created an interactive dashboard filterable by Moroccan region and year/month, including analysis of the relationship between advertising spend and customer acquisition.",
        ],
        impactLabel: "RESULTS & IMPACT · SIMULATED DATA",
        impact: [
          { value: "33M MAD", label: "revenue monitored" },
          { value: "6,897", label: "vehicles · 3,106 customers" },
          { value: "Real time", label: "DirectQuery refresh" },
        ],
        stackLabel: "PROJECT TECH STACK",
        stack: [
          {
            category: "Business Intelligence",
            technologies: "Microsoft Power BI · DirectQuery · Mapping · KPIs",
          },
          {
            category: "Databases",
            technologies: "SQL Server · MySQL",
          },
          {
            category: "Scripting & automation",
            technologies: "Python · Pandas · NumPy",
          },
        ],
        action: "DISCUSS A SIMILAR PROJECT",
        close: "Close Financial Analysis dialog",
      },
      items: [
        {
          name: "Speech2Form",
          category: "Sovereign AI & On-Premise",
          desc: "On-Premise AI web platform for voice-driven automated form filling with zero cloud data leak (Whisper, deterministic RAG, Ollama/LLaMA 3.2, FastAPI, Angular). 97% accuracy and 9.7 ms/character on a standard CPU.",
          stack: ["Whisper", "LLaMA 3.2", "Ollama", "RAG", "FastAPI", "Angular", "Docker"],
          badge: "Sovereign AI",
          highlights: "97% accuracy · Zero data leak · GPU-less deployment",
          href: "#contact",
        },
        {
          name: "AWS EKS Cluster & Spot Optimization",
          category: "Cloud Architecture & DevOps FinOps",
          desc: "Full Terraform IaC deploying a resilient multi-AZ Amazon EKS cluster in an isolated VPC. Up to 70% cloud cost reduction leveraging AWS Spot Instances, automated autoscaling, and verified Kubernetes self-healing under stress workloads.",
          stack: ["AWS EKS", "Terraform", "Kubernetes", "AWS VPC", "EC2 Spot", "Auto Scaling", "FinOps"],
          badge: "Cloud & FinOps",
          highlights: "-70% Cloud Costs · Terraform IaC · Kubernetes Self-Healing",
          href: "#contact",
        },
        {
          name: "Real-Time Big Data Telemetry",
          category: "Big Data & Streaming Analytics",
          desc: "Lambda architecture for real-time electrical grid telemetry. Continuous multi-source Kafka ingestion under Docker, hybrid TimescaleDB and Medallion Lakehouse storage (Delta Lake ACID, Parquet), distributed PySpark ETL, and Grafana IaC.",
          stack: ["Apache Kafka", "Apache Spark", "PySpark", "Delta Lake", "TimescaleDB", "Grafana", "Docker"],
          badge: "Big Data & Streaming",
          highlights: "Lambda Architecture · Kafka Ingestion · Delta Lake ACID",
          href: "#contact",
        },
        {
          name: "Process Mining & Flow Optimization",
          category: "Process Mining & Business Intelligence",
          desc: "Logistics process discovery and bottleneck identification using Process Mining (Python pm4py, Inductive Miner, Petri Nets). Interactive Power BI executive dashboards (DAX, Morocco geospatial, Lead Time simulation) and agile Trello PMO.",
          stack: ["Python pm4py", "Power BI", "DAX", "Process Mining", "Petri Nets", "Trello PMO"],
          badge: "Digital Transformation",
          highlights: "Inductive Miner · Power BI Simulation · Geospatial Analytics",
          href: "#contact",
        },
        {
          name: "IT Risk Governance & AI Strategy",
          category: "IT Governance & Risk Management",
          desc: "Automated IT risk governance and AI compliance framework aligned with COBIT APO13. Automated incident remediation workflows via ClickUp, Zapier, and Slack, cloud risk simulation (S3), and regulatory compliance (CNDP, EU AI Act).",
          stack: ["COBIT APO13", "ClickUp", "Zapier", "Slack API", "AWS S3", "AI Compliance", "Power BI"],
          badge: "IT Governance",
          highlights: "COBIT Framework · Automated Workflows · AI Sovereignty",
          href: "#contact",
        },
        {
          name: "Financial Analysis with Power BI",
          category: "Business Intelligence & Finance",
          desc: "Interactive dashboard for analyzing sales, revenue, profit margins, and operating costs for an automotive company, with regional and time-period filters. Financial data is simulated and generated with Python.",
          stack: ["Power BI", "Python", "SQL Server", "MySQL"],
          badge: "Financial Analysis",
          highlights: "Financial KPIs · Regional analysis · Simulated data",
          href: "#contact",
        },
      ],
      ctaTitle: "Have an architecture or digital transformation project?",
      ctaDesc:
        "Artificial Intelligence, Big Data, Cloud Kubernetes, or IT Governance: let's discuss your strategic goals.",
      ctaBtn: "DISCUSS MY PROJECT →",
    },
    diagnostic: {
      tag: "Scoping & Advisory",
      titleStart: "Discuss your technology",
      titleHighlight: "roadmap",
      desc: "Get an initial assessment of your software architecture challenges, cloud migration plans, and pragmatic AI model integration tailored to your operations.",
      levelLabel: "Intervention Type",
      emailLabel: "Professional Email Address",
      btnStart: "BOOK A STRATEGY CALL →",
      needsBadge: "DISCOVER YOUR NEEDS",
      objectiveTitle: "What is the goal of your project?",
      interventions: [
        {
          id: "web-cloud",
          label: "Web & Cloud Architecture (Angular, Node.js, Docker)",
          topic: "Web & Cloud Architecture",
          goals: [
            { id: "scalable", label: "Design a scalable, secure web/cloud architecture" },
            { id: "modernize", label: "Modernize applications with Angular, Node.js, and Docker" },
            { id: "deploy", label: "Deploy reliable, automated cloud infrastructure" },
          ],
        },
        {
          id: "ai-llm",
          label: "Artificial Intelligence & LLM Integration",
          topic: "AI & LLMs",
          goals: [
            { id: "llms", label: "Integrate local or API-based LLMs" },
            { id: "agents", label: "Automate business workflows with AI agents" },
            { id: "sovereign", label: "Leverage my data with sovereign AI" },
          ],
        },
        {
          id: "systems-audit",
          label: "Systems Audit & Optimization",
          topic: "Systems Audit",
          goals: [
            { id: "performance", label: "Assess system performance and scalability" },
            { id: "costs", label: "Reduce costs and optimize resource use" },
            { id: "security", label: "Strengthen infrastructure security and reliability" },
          ],
        },
        {
          id: "strategic-advisory",
          label: "Strategic Advisory & Support",
          topic: "Strategic Advisory",
          goals: [
            { id: "roadmap", label: "Define a clear technology roadmap" },
            { id: "choices", label: "Choose the right architectures and technologies" },
            { id: "transformation", label: "Lead my organization's digital transformation" },
          ],
        },
      ],
    },
    certs: {
      tag: "Accreditations & Badges",
      titleStart: "Professional Certifications &",
      titleHighlight: "Training",
      subtitle:
        "Completed certificates and ongoing training in Python, Deep Learning, Generative AI, and Excel.",
      c1Org: "University of Michigan · Coursera",
      c1Title: "Python for Everybody Specialization",
      c1Desc: "Completed specialization in Python programming.",
      c1Foot: "Certificate earned · September 5, 2024",
      c2Org: "DeepLearning.AI",
      c2Title: "Machine Learning Specialization",
      c2Desc:
        "Machine learning program covering supervised learning, advanced algorithms, and unsupervised learning.",
      c2Foot: "Certificate earned · January 10, 2026",
      c3Org: "DeepLearning.AI",
      c3Title: "Generative AI with Large Language Models",
      c3Desc: "Course on large language models and Transformer architecture.",
      c3Foot: "In progress",
      c4Org: "LinkedIn Learning",
      c4Title: "Excel Essential Training (Microsoft 365)",
      c4Desc: "Training in the essential features of Microsoft Excel.",
      c4Foot: "Certificate earned · July 2024",
    },
    contact: {
      titleStart: "Let's discuss your next project or",
      titleHighlight: "goals",
      subtitle:
        "Inquire about architecture consulting, big data pipelines, on-premise AI deployments, or technical transformation leadership.",
      nameLabel: "Full Name",
      emailLabel: "Email Address",
      natureLabel: "Area of Expertise",
      detailsPlaceholder:
        "Briefly describe your context, technical challenges, or timeline...",
      opt1: "Data Analytics, Big Data & Decision Support",
      opt2: "Sovereign AI (On-Premise) & Automation",
      opt3: "Cloud Engineering, DevOps & FinOps",
      opt4: "Full-Stack, Mobile & IoT Development",
      opt5: "IT Governance, PMO & Digital Transformation",
      optOther: "Other inquiry or advisory",
      detailsLabel: "Details regarding your technical requirements...",
      btnSend: "SEND INQUIRY →",
      postureTitle: "Professional Ethos",
      postureDesc:
        "Rigorous engineering focused on tangible business impact, data sovereignty, and technical excellence.",
      loc: "Morocco & Global",
      status: "Digital Solutions Architect & AI Consultant • Distributed Systems, Cloud & AI",
      responseTime: "Response within 24 business hours",
      networks: "Networks & Profiles",
      copy: "Oussama Haddouche • Digital Solutions & AI Consulting.",
    },
  },
};

const LEVELS = [
  { value: "Tronc commun", label: "Tronc Commun Scientifique" },
  { value: "1bac SM", label: "1ère Bac Sciences Mathématiques" },
  { value: "1bac S", label: "1ère Bac Sciences Expérimentales" },
  { value: "2bac SM", label: "2ème Bac Sciences Mathématiques" },
  { value: "2bac S", label: "2ème Bac Sciences Expérimentales" },
  { value: "3AC", label: "3ème Année Collégiale (3AC)" },
];

const PILLAR_LINKS = ["#services", "#computing", "#projects", "#about"];

const CERT_STYLES = [
  {
    badge: "PY",
    chip: "bg-[#eff6ff] border-[#bfdbfe] text-[#1d4ed8] dark:bg-[#3b82f6]/10 dark:border-[#60a5fa]/30 dark:text-[#93c5fd]",
  },
  {
    badge: "DL",
    chip: "bg-red-50 border-red-200 text-red-700 dark:bg-red-500/10 dark:border-red-400/30 dark:text-red-300",
  },
  {
    badge: "AI",
    chip: "bg-[#fff7ed] border-[#fed7aa] text-[#c2410c] dark:bg-[#f97316]/10 dark:border-[#fb923c]/30 dark:text-[#fdba74]",
  },
  {
    badge: "Σ",
    chip: "bg-green-50 border-green-200 text-green-700 dark:bg-green-500/10 dark:border-green-400/30 dark:text-green-300",
  },
];

function CertificationLogo({ badge }: { badge: string }) {
  if (badge === "PY") {
    return (
      <div
        className="mb-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/25 bg-blue-500/10"
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
          <path
            d="M11.9 2C8.7 2 7.1 2.9 7.1 4.7V6.2H11.9V7.1H4.5C2.9 7.1 2 8.8 2 11.9C2 15 2.9 16.8 4.5 16.8H6.2V14.2C6.2 12.6 7 11.6 8.5 11.6H14.5C15.9 11.6 16.9 10.6 16.9 9.2V4.7C16.9 2.9 15.3 2 11.9 2Z"
            fill="#3776AB"
          />
          <circle cx="9.4" cy="4.4" r="0.9" fill="#FFFFFF" />
          <g transform="rotate(180 12 12)">
            <path
              d="M11.9 2C8.7 2 7.1 2.9 7.1 4.7V6.2H11.9V7.1H4.5C2.9 7.1 2 8.8 2 11.9C2 15 2.9 16.8 4.5 16.8H6.2V14.2C6.2 12.6 7 11.6 8.5 11.6H14.5C15.9 11.6 16.9 10.6 16.9 9.2V4.7C16.9 2.9 15.3 2 11.9 2Z"
              fill="#FFD43B"
            />
            <circle cx="9.4" cy="4.4" r="0.9" fill="#FFFFFF" />
          </g>
        </svg>
      </div>
    );
  }

  if (badge === "DL") {
    return (
      <div
        className="mb-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-pink-500/25 bg-pink-500/10 text-pink-600 dark:text-pink-400"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-7 w-7"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <g strokeOpacity="0.55">
            <line x1="6.3" y1="7.2" x2="10.2" y2="5.7" />
            <line x1="6.1" y1="9" x2="10.4" y2="11.1" />
            <line x1="5.7" y1="9.5" x2="10.8" y2="17.5" />
            <line x1="5.7" y1="14.5" x2="10.8" y2="6.5" />
            <line x1="6.1" y1="15" x2="10.4" y2="12.9" />
            <line x1="6.3" y1="16.8" x2="10.2" y2="18.3" />
            <line x1="13.8" y1="5.7" x2="17.7" y2="7.2" />
            <line x1="13.2" y1="6.5" x2="18.3" y2="14.5" />
            <line x1="13.6" y1="11.1" x2="17.9" y2="9" />
            <line x1="13.6" y1="12.9" x2="17.9" y2="15" />
            <line x1="13.2" y1="17.5" x2="18.3" y2="9.5" />
            <line x1="13.8" y1="18.3" x2="17.7" y2="16.8" />
          </g>
          <circle cx="4.5" cy="8" r="1.9" fill="currentColor" fillOpacity="0.2" />
          <circle cx="4.5" cy="16" r="1.9" fill="currentColor" fillOpacity="0.2" />
          <circle cx="12" cy="5" r="1.9" fill="currentColor" fillOpacity="0.2" />
          <circle cx="12" cy="12" r="1.9" fill="currentColor" fillOpacity="0.25" />
          <circle cx="12" cy="19" r="1.9" fill="currentColor" fillOpacity="0.2" />
          <circle cx="19.5" cy="8" r="1.9" fill="currentColor" fillOpacity="0.2" />
          <circle cx="19.5" cy="16" r="1.9" fill="currentColor" fillOpacity="0.2" />
        </svg>
      </div>
    );
  }

  if (badge === "AI") {
    return (
      <div
        className="mb-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 text-amber-600 dark:text-amber-400"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-7 w-7"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
          <path d="M9 13a4.5 4.5 0 0 0 3-4" />
          <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5" />
          <path d="M3.477 10.896a4 4 0 0 1 .585-.396" />
          <path d="M6 18a4 4 0 0 1-1.967-.516" />
          <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18" />
          <path d="M12 8h2l1.5-1.5" />
          <path d="M12 11.5h4.5" />
          <path d="M12 15h2.5l1.5 1.5" />
          <circle cx="16.4" cy="5.6" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="17.5" cy="11.5" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="16.8" cy="17.3" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className="mb-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10"
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
        <rect x="7.5" y="3" width="14.5" height="18" rx="1.8" fill="#185C37" />
        <path d="M9.3 3H14.75V7.5H7.5V4.8C7.5 3.8 8.3 3 9.3 3Z" fill="#21A366" />
        <path d="M14.75 3H20.2C21.2 3 22 3.8 22 4.8V7.5H14.75V3Z" fill="#33C481" />
        <rect x="7.5" y="7.5" width="7.25" height="4.5" fill="#107C41" />
        <rect x="14.75" y="7.5" width="7.25" height="4.5" fill="#21A366" />
        <rect x="7.5" y="12" width="7.25" height="4.5" fill="#185C37" />
        <rect x="14.75" y="12" width="7.25" height="4.5" fill="#107C41" />
        <rect x="12.5" y="7.2" width="1.3" height="11" rx="0.4" fill="#000000" fillOpacity="0.18" />
        <rect x="2" y="6.5" width="11" height="11" rx="1.6" fill="#107C41" />
        <path
          d="M4.9 9.1H6.35L7.5 11.1L8.65 9.1H10.1L8.28 12L10.2 14.9H8.72L7.5 12.82L6.28 14.9H4.8L6.72 12L4.9 9.1Z"
          fill="#FFFFFF"
        />
      </svg>
    </div>
  );
}

const PATH_STYLES = [
  "bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-500/10 dark:border-blue-500/30 dark:text-blue-300",
  "bg-orange-50 border-orange-200 text-orange-800 dark:bg-orange-500/10 dark:border-orange-500/30 dark:text-orange-300",
  "bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-500/10 dark:border-blue-500/30 dark:text-blue-300",
  "bg-orange-50 border-orange-200 text-orange-800 dark:bg-orange-500/10 dark:border-orange-500/30 dark:text-orange-300",
  "bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-500/10 dark:border-blue-500/30 dark:text-blue-300",
  "bg-orange-50 border-orange-200 text-orange-800 dark:bg-orange-500/10 dark:border-orange-500/30 dark:text-orange-300",
];

const TERMINAL_LINES: Record<"FR" | "EN", { text: string; color: string }[]> = {
  FR: [
    { text: ">>> from profil import Oussama", color: "text-violet-300" },
    {
      text: '>>> moi = Oussama(role="Architecte Solutions & IA")',
      color: "text-violet-300",
    },
    { text: "", color: "text-slate-200" },
    {
      text: '>>> moi.creer_solution(contexte="Transformation Digitale")',
      color: "text-violet-300",
    },
    {
      text: "[En cours] Conception de l'architecture hybride...",
      color: "text-slate-200",
    },
    {
      text: "[En cours] Déploiement d'architectures IA (Cloud & Local)...",
      color: "text-slate-200",
    },
    {
      text: "✅ Résultat : 'Système performant et prêt pour la production.'",
      color: "text-lime-400",
    },
  ],
  EN: [
    { text: ">>> from profile import Oussama", color: "text-violet-300" },
    {
      text: '>>> me = Oussama(role="Solutions Architect & AI")',
      color: "text-violet-300",
    },
    { text: "", color: "text-slate-200" },
    {
      text: '>>> me.create_solution(context="Digital Transformation")',
      color: "text-violet-300",
    },
    {
      text: "[In progress] Designing the hybrid architecture...",
      color: "text-slate-200",
    },
    {
      text: "[In progress] Deploying AI architectures (Cloud & Local)...",
      color: "text-slate-200",
    },
    {
      text: "✅ Result: 'High-performing system, ready for production.'",
      color: "text-lime-400",
    },
  ],
};

export default function ProfessionalLandingPage() {
  const router = useRouter();

  // 👉 On consomme la langue globale partagée avec le Header
  const { lang } = useLanguage();

  const [qcmEmail, setQcmEmail] = useState("");
  const [openService, setOpenService] = useState<string | null>(null);
  const [interventionId, setInterventionId] = useState("web-cloud");
  const [goalId, setGoalId] = useState("scalable");
  const [activeProjectModal, setActiveProjectModal] = useState<
    | "speech2form"
    | "bigData"
    | "cloud"
    | "processMining"
    | "governance"
    | "financialAnalysis"
    | null
  >(null);
  const projectDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = projectDialogRef.current;
    if (!dialog) return;

    if (activeProjectModal && !dialog.open) {
      dialog.showModal();
    } else if (!activeProjectModal && dialog.open) {
      dialog.close();
    }
  }, [activeProjectModal]);

  const t = content[lang];
  const projectDetails =
    activeProjectModal === "speech2form"
      ? t.projects.speech2formDetails
      : activeProjectModal === "bigData"
        ? t.projects.bigDataDetails
        : activeProjectModal === "cloud"
          ? t.projects.cloudDetails
          : activeProjectModal === "processMining"
            ? t.projects.processMiningDetails
            : activeProjectModal === "governance"
              ? t.projects.governanceDetails
              : activeProjectModal === "financialAnalysis"
                ? t.projects.financialAnalysisDetails
                : null;
  const selectedIntervention =
    t.diagnostic.interventions.find(
      (intervention) => intervention.id === interventionId,
    ) ?? t.diagnostic.interventions[0];
  const selectedGoal =
    selectedIntervention.goals.find((goal) => goal.id === goalId) ??
    selectedIntervention.goals[0];

  // Formulaire de contact
  const [contactForm, setContactForm] = useState({
    fullName: "",
    email: "",
    category: t.contact.opt1,
    message: "",
  });
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const message = params.get("message");
    if (!message) return;

    const frame = window.requestAnimationFrame(() => {
      setContactForm((current) => ({
        ...current,
        category: t.contact.optOther,
        message,
      }));
    });
    return () => window.cancelAnimationFrame(frame);
  }, [t.contact.optOther]);
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactStatus, setContactStatus] = useState<{
    type: "success" | "error" | null;
    text: string;
  }>({ type: null, text: "" });

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitting(true);
    setContactStatus({ type: null, text: "" });

    const res = await submitContactMessage(contactForm);

    if (res.success) {
      setContactStatus({
        type: "success",
        text:
          lang === "FR"
            ? "Demande transmise avec succès ! Oussama vous recontactera rapidement."
            : "Your inquiry has been successfully sent! Oussama will get back to you shortly.",
      });
      setContactForm({
        fullName: "",
        email: "",
        category: t.contact.opt1,
        message: "",
      });
    } else {
      setContactStatus({
        type: "error",
        text:
          res.error ||
          (lang === "FR" ? "Erreur d'envoi." : "Submission error."),
      });
    }

    setContactSubmitting(false);
  };

  const certsText = t.certs as Record<string, string>;
  const certs = [1, 2, 3, 4].map((n, i) => ({
    org: certsText[`c${n}Org`],
    title: certsText[`c${n}Title`],
    desc: certsText[`c${n}Desc`],
    foot: certsText[`c${n}Foot`],
    ...CERT_STYLES[i],
  }));

  const metricsText = t.metrics as Record<string, string>;
  const metrics = [1, 2, 3].map((n) => ({
    val: metricsText[`m${n}Val`],
    label: metricsText[`m${n}Label`],
    desc: metricsText[`m${n}Desc`],
  }));

  return (
    <div className="min-h-screen bg-transparent text-ink flex flex-col justify-between selection:bg-brand-red selection:text-white antialiased font-sans">
      {/* ========================= HERO ========================= */}
      <section className="relative order-1 flex min-h-[calc(100svh-6rem)] items-center overflow-hidden bg-transparent text-ink">
        <div aria-hidden className="np-hero-glow pointer-events-none absolute inset-0" />
        <div className="relative w-full py-10 sm:py-12 px-4 max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-100/70 dark:bg-white/[0.04] border border-violet-200 dark:border-white/10 text-violet-800 dark:text-violet-300 font-semibold text-[10px] uppercase tracking-wide mb-3">
            {t.hero.tag}
          </div>

          <h1 className="max-w-3xl mx-auto text-3xl sm:text-4xl lg:text-[42px] font-black text-ink tracking-tight leading-[1.08]">
            {t.hero.titleStart}{" "}
            <span className="bg-gradient-to-r from-violet-700 to-fuchsia-700 dark:from-violet-400 dark:to-fuchsia-400 bg-clip-text text-transparent">
              {t.hero.titleHighlight}
            </span>
            {t.hero.titleEnd}
          </h1>

          <p className="mt-4 text-xs sm:text-sm text-muted max-w-xl mx-auto leading-relaxed">
            {t.hero.desc}
          </p>

          <div className="mt-6 max-w-[390px] mx-auto flex flex-col sm:flex-row items-center gap-2 p-2 rounded-xl border border-violet-500/30 dark:border-violet-500/40 bg-white/70 dark:bg-white/[0.04] backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.12)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.22)]">
            <div className="flex-1 px-2 py-1 text-left w-full">
              <span className="block text-[9px] font-black uppercase text-violet-700 dark:text-violet-300">
                {t.hero.badgeTitle}
              </span>
              <span className="text-[10px] sm:text-[11px] font-semibold text-ink">
                {t.hero.badgeDesc}
              </span>
            </div>
            <Link
              href="/#contact"
              className="inline-flex w-full sm:w-auto shrink-0 items-center justify-center rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-2.5 text-[10px] font-black uppercase tracking-wide text-white shadow-[0_6px_20px_rgba(168,85,247,0.32)] transition hover:brightness-110"
            >
              {t.hero.ctaPrimary}
            </Link>
          </div>

          <div className="mt-4">
            <Link
              href="/#services"
              className="text-[10px] font-bold text-ink hover:text-violet-300 transition underline underline-offset-4"
            >
              {t.hero.ctaSecondary}
            </Link>
          </div>
        </div>
      </section>

      {/* ========================= METRICS ========================= */}
      <section
        id="about"
        className="order-7 py-20 bg-band text-ink border-y-4 border-brand-red"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-[clamp(1.4rem,6vw,1.85rem)] leading-[1.2] tracking-tight text-balance font-black sm:text-4xl">
              {t.metrics.titleStart}{" "}
              <span className="text-brand-orange">
                {t.metrics.titleHighlight}
              </span>
              .
            </h2>
            <p className="text-muted text-xs sm:text-sm mt-3 leading-relaxed">
              {t.metrics.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {metrics.map((m, i) => (
              <div
                key={i}
                className="rounded-2xl border border-purple-300/70 bg-purple-100/75 p-8 transition-all duration-300 hover:border-purple-500/60 hover:-translate-y-0.5 dark:border-[#C084FC]/30 dark:bg-gradient-to-br dark:from-[#4C2A6E] dark:via-[#3A1E57] dark:to-[#2A1540] dark:shadow-[inset_0_1px_0_0_rgba(233,213,255,0.22),0_12px_32px_-12px_rgba(42,21,64,0.55)] dark:hover:border-[#D8B4FE]/55 dark:hover:from-[#57317D] dark:hover:via-[#422363] dark:hover:to-[#31184A]"
              >
                <span className="block text-2xl font-black text-purple-700 sm:text-3xl dark:text-white">
                  {m.val}
                </span>
                <p className="mt-2 text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-[#E9D5FF]">
                  {m.label}
                </p>
                <p className="mt-4 text-xs leading-relaxed text-zinc-700 dark:text-[#E4E4E7]/90">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= EXPERTISE OVERVIEW ========================= */}
     

      {/* ========================= SERVICES ========================= */}
      <section id="services" className="order-3 w-full scroll-mt-20 relative bg-background py-10 sm:py-12 md:py-20">
        <span id="coaching" className="absolute -top-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl text-left md:mx-auto md:text-center">
            <span className="np-eyebrow text-[11px] tracking-[0.12em]">{t.services.tag}</span>
            <h2 className="mb-6 text-[clamp(1.45rem,6.4vw,1.95rem)] leading-[1.18] tracking-tight text-balance font-black text-ink sm:text-5xl md:mb-0 md:text-5xl md:leading-[1.1]">
              {t.services.titleStart}{"\u00a0"}
              <span className="np-highlight box-decoration-clone">{t.services.titleHighlight}</span>
            </h2>
          </div>

          <div className="mt-5 space-y-2 md:hidden">
            {t.services.cards.map((s) => {
              const isOpen = openService === s.id;
              const anchor =
                s.id === "ia-onpremise" ? "ia-souveraine" :
                s.id === "data-bi" ? "big-data-bi" :
                s.id === "fullstack-mobile" ? "web-mobile" :
                s.id === "governance-pmo" ? "gouvernance-pmo" : "cloud-devops";
              return (
                <div key={s.id} className="rounded-xl border border-purple-300/70 bg-purple-100/75 transition-colors hover:border-purple-500/60 dark:border-purple-500/25 dark:bg-[#221433]/90 dark:hover:border-purple-400/50 dark:hover:bg-[#2c1a42]/95">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`service-${s.id}`}
                    onClick={() => setOpenService(isOpen ? null : s.id)}
                    className="flex w-full items-center gap-3 px-3 py-3 text-left"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-purple-300/70 bg-purple-50 text-purple-700 font-mono text-xs font-black dark:border-purple-400/20 dark:bg-white/[0.05] dark:text-purple-300">
                      {s.num}
                    </span>
                    <span className="min-w-0 flex-1 text-[15px] font-black text-zinc-900 sm:text-base dark:text-white">{s.badge}</span>
                    <span aria-hidden="true" className="text-muted">{isOpen ? "−" : "+"}</span>
                  </button>
                  {isOpen && (
                    <div id={`service-${s.id}`} className="px-3 pb-3 pl-14">
                      <p className="text-xs leading-relaxed text-zinc-700 line-clamp-2 dark:text-zinc-200">{s.subtitle}</p>
                      <Link href={`/services#${anchor}`} className="mt-2 inline-flex text-xs font-bold text-violet-700 underline underline-offset-4 dark:text-violet-300">
                        {lang === "FR" ? "Voir la fiche détaillée" : "View service details"} →
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 hidden w-full gap-4 md:grid lg:grid-cols-5 xl:gap-6">
            {t.services.cards.map((s) => {
              const anchor =
                s.id === "ia-onpremise" ? "ia-souveraine" :
                s.id === "data-bi" ? "big-data-bi" :
                s.id === "fullstack-mobile" ? "web-mobile" :
                s.id === "governance-pmo" ? "gouvernance-pmo" : "cloud-devops";
              return (
                <Link
                  key={s.id}
                  href={`/services#${anchor}`}
                  className="np-card np-card-hover min-w-0 border border-purple-300/70 bg-purple-100/75 p-5 transition-colors hover:border-purple-500/60 sm:p-6 dark:border-purple-500/25 dark:bg-[#221433]/90 dark:hover:border-purple-400/50 dark:hover:bg-[#2c1a42]/95"
                >
                  <span className="text-xs font-mono font-black text-purple-700 dark:text-purple-300">{s.num}</span>
                  <h3 className="mt-2 text-sm font-black leading-snug text-zinc-900 dark:text-white">{s.badge}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-700 line-clamp-2 dark:text-zinc-200">{s.subtitle}</p>
                </Link>
              );
            })}
          </div>

          <Link href="/services" className="relative z-10 mt-5 inline-flex cursor-pointer items-center gap-2 text-xs font-bold text-ink transition hover:text-violet-700 md:mx-auto md:flex md:justify-center">
            <span className="underline underline-offset-4">{lang === "FR" ? "Voir tous les services" : "View all services"}</span>
            <span aria-hidden="true">→</span>
          </Link>

          <div className="mt-14 hidden grid-cols-1 md:grid md:grid-cols-3 gap-4">
            {t.services.assurance.map((a) => (
              <div key={a.title} className="flex items-start gap-3 p-5 rounded-2xl bg-surface2 border border-line">
                <span className="shrink-0 flex h-7 w-7 items-center justify-center rounded-full bg-brand-red/10 border border-brand-red/30 text-brand-red text-xs font-black">✓</span>
                <div>
                  <div className="text-sm font-black text-ink">{a.title}</div>
                  <div className="text-xs text-muted mt-0.5 leading-relaxed">{a.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 hidden np-card border-t-4 border-t-brand-red p-8 sm:p-10 md:flex md:flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h3 className="text-2xl font-black text-ink tracking-tight">{t.services.ctaTitle}</h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">{t.services.ctaDesc}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <Link href="/#contact" className="np-btn-primary">{t.services.ctaPrimary}</Link>
              <Link href="/#contact" className="inline-flex items-center justify-center rounded-xl border-2 border-brand-orange bg-transparent px-7 py-3.5 text-xs font-black uppercase tracking-widest text-brand-orange transition hover:bg-brand-orange hover:text-white">
                {t.services.ctaSecondary}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================= PARCOURS & CHRONOLOGIE ========================= */}
      <section
        id="parcours"
        className="order-8 py-24 w-full scroll-mt-20 relative bg-surface border-t border-line overflow-hidden"
      >
        {/* Subtle decorative glow in background */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-b from-brand-orange/10 via-brand-red/5 to-transparent blur-3xl opacity-60"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          {/* En-tête de section */}
          <div className="text-center max-w-3xl mx-auto">
            <span className="np-eyebrow text-[11px] tracking-[0.12em]">{t.parcours.tag}</span>
            <h2 className="text-[clamp(1.25rem,5.2vw,1.65rem)] leading-[1.2] tracking-tight text-balance text-center font-black text-ink sm:text-5xl">
              {t.parcours.titleStart}{" "}
              <span className="np-highlight box-decoration-clone">{t.parcours.titleHighlight}</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base sm:mt-5 text-muted leading-relaxed">
              {t.parcours.subtitle}
            </p>
          </div>

          {/* Métriques clés de synthèse du parcours */}
          <div className="mt-12 max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-surface2 border border-line text-center flex flex-col items-center justify-center">
              <span className="font-mono text-xl sm:text-2xl font-black bg-gradient-to-r from-brand-orange to-brand-red bg-clip-text text-transparent">
                {t.parcours.stat1Val}
              </span>
              <span className="text-[11px] font-bold text-muted uppercase tracking-wider mt-1">
                {t.parcours.stat1Label}
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-surface2 border border-line text-center flex flex-col items-center justify-center">
              <span className="font-mono text-xl sm:text-2xl font-black text-brand-blue">
                {t.parcours.stat2Val}
              </span>
              <span className="text-[11px] font-bold text-muted uppercase tracking-wider mt-1">
                {t.parcours.stat2Label}
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-surface2 border border-line text-center flex flex-col items-center justify-center">
              <span className="font-mono text-xl sm:text-2xl font-black text-ink">
                {t.parcours.stat3Val}
              </span>
              <span className="text-[11px] font-bold text-muted uppercase tracking-wider mt-1">
                {t.parcours.stat3Label}
              </span>
            </div>
          </div>

          {/* Dessin Chronologie Dynamique */}
          <div className="mt-16 relative">
            {/* Ligne de vie centrale lumineuse */}
            <div
              aria-hidden
              className="absolute left-6 md:left-1/2 top-4 bottom-8 -translate-x-1/2 w-1 rounded-full bg-gradient-to-b from-brand-orange via-brand-red to-blue-600 shadow-[0_0_15px_rgba(242,92,39,0.35)]"
            />

            <div className="space-y-12 md:space-y-16">
              {t.parcours.steps.map((step, idx) => {
                const isEven = idx % 2 === 0;
                const alignTextLeft =
                  isEven || step.year === "2024" || step.isCurrent;
                return (
                  <div
                    key={step.year}
                    className={`relative flex flex-col md:flex-row items-start ${
                      isEven ? "md:flex-row-reverse" : ""
                    } gap-8 md:gap-0`}
                  >
                    {/* Carte de jalon */}
                    <div
                      className={`w-full md:w-1/2 pl-14 md:pl-0 ${
                        isEven ? "md:pl-12" : "md:pr-12"
                      } ${alignTextLeft ? "text-left" : "md:text-right"}`}
                    >
                      <div
                        className={`np-card np-card-hover relative p-7 sm:p-8 border ${
                          step.isCurrent
                            ? "border-brand-red ring-2 ring-brand-red/30 shadow-xl shadow-blue-500/10"
                            : "border-line"
                        }`}
                      >
                        {/* Indicateur pulsant d'étape actuelle pour le Doctorat */}
                        {step.isCurrent && (
                          <div
                            className={`absolute -top-3.5 ${
                              isEven
                                ? "left-6"
                                : "left-6 md:left-auto md:right-6"
                            } flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-brand-red text-white text-[10px] font-black uppercase tracking-wider shadow-md`}
                          >
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75" />
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-red" />
                            </span>
                            <span>
                              {lang === "FR"
                                ? "Étape Actuelle • Recherche Doctorale"
                                : "Current Milestone • Active PhD"}
                            </span>
                          </div>
                        )}

                        {/* En-tête de carte */}
                        <div
                          className={`flex items-center gap-2 mb-3 flex-wrap ${
                            alignTextLeft
                              ? "justify-start"
                              : "justify-start md:justify-end"
                          }`}
                        >
                          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-orange bg-brand-orange/10 px-2.5 py-1 rounded-md">
                            {step.badge}
                          </span>
                          <span className="text-[11px] font-mono font-semibold text-muted">
                            {step.period}
                          </span>
                        </div>

                        {/* Titre & Diplôme */}
                        <h3 className="text-lg sm:text-xl font-black text-ink leading-snug">
                          {step.title}
                        </h3>

                        {/* Établissement / Cadre */}
                        <p className="mt-1 text-xs font-bold text-brand-blue uppercase tracking-wider">
                          {step.institution}
                        </p>

                        {/* Description */}
                        <p className="mt-4 text-xs sm:text-sm text-muted leading-relaxed">
                          {step.desc}
                        </p>

                        {/* Badges de compétences */}
                        <div
                          className={`mt-5 pt-4 border-t border-line flex flex-wrap gap-1.5 ${
                            alignTextLeft
                              ? "justify-start"
                              : "justify-start md:justify-end"
                          }`}
                        >
                          {step.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-surface2 text-ink border border-line"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Point d'ancrage central avec l'année */}
                    <div className="absolute left-6 md:left-1/2 -translate-x-1/2 top-6 z-10 inline-flex items-center justify-center">
                      <div
                        className={`relative z-10 w-auto min-w-[3.5rem] px-3.5 py-1.5 inline-flex items-center justify-center whitespace-nowrap text-center leading-none rounded-xl font-mono font-bold text-xs shadow-lg transition-transform hover:scale-110 ${
                          step.isCurrent
                            ? "bg-gradient-to-br from-[#7c3aed] to-[#d946ef] text-white ring-4 ring-purple-500/25"
                            : "min-h-12 bg-surface text-ink border-2 border-brand-orange shadow-brand-orange/20"
                        }`}
                      >
                        {step.year.replace(" →", "")}
                      </div>
                    </div>

                    {/* Espace miroir pour équilibrer la grille sur desktop */}
                    <div className="hidden md:block w-1/2" />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Call to action de bas de section */}
          <div className="mt-16 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={`/cv?lang=${lang.toLowerCase()}`}
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xl border-2 border-ink text-ink hover:bg-brand-red hover:border-brand-red hover:text-white text-xs font-black uppercase tracking-wider transition shadow-sm"
            >
              <FileText aria-hidden="true" size={16} strokeWidth={2.25} className="mr-2 shrink-0" />
              {t.parcours.cvButton}
            </Link>
            <Link
              href="/#contact"
              className="w-full sm:w-auto np-btn-primary"
            >
              {lang === "FR" ? "Échanger sur un projet →" : "Discuss a project →"}
            </Link>
          </div>
        </div>
      </section>

      {/* ========================= COMPUTING SCIENCES ========================= */}
      <section
        id="computing"
        className="order-4 relative overflow-hidden py-20 bg-band text-ink border-y-4 border-brand-red"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            background:
              "radial-gradient(45% 50% at 12% 0%, rgba(168,85,247,0.12), transparent 70%), radial-gradient(40% 45% at 92% 100%, rgba(217,70,239,0.1), transparent 70%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto">
            <span className="np-eyebrow">{t.computing.tag}</span>
            <h2 className="text-[clamp(1.25rem,5.2vw,1.7rem)] leading-[1.2] tracking-tight text-balance font-black sm:text-5xl sm:leading-[1.1]">
              {t.computing.titleStart}{" "}
              <span className="text-brand-orange">
                {t.computing.titleHighlight}
              </span>
            </h2>
            <p className="mt-5 text-sm sm:text-base text-muted leading-relaxed">
              {t.computing.subtitle}
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7">
              <h3 className="text-xl font-black mb-6 flex items-center gap-3">
                <span className="h-0.5 w-6 bg-brand-red rounded" />
                {t.computing.pathsTitle}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {t.computing.paths.map((p, i) => (
                  <div
                    key={p.badge}
                    className="bg-surface dark:bg-white/[0.04] p-6 rounded-2xl border border-line hover:border-brand-red/60 hover:-translate-y-1 transition-all"
                  >
                    <div className="flex items-center">
                      <span
                        className={`min-h-12 max-w-full px-3 rounded-xl border flex items-center justify-center font-mono font-bold text-sm leading-tight ${PATH_STYLES[i]}`}
                      >
                        {p.badge}
                      </span>
                    </div>
                    <h4 className="mt-4 text-sm font-black">{p.title}</h4>
                    <p className="mt-2 text-xs text-muted leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="rounded-2xl border border-slate-700 bg-slate-950 overflow-hidden shadow-2xl">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/[0.03]">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span className="ml-3 text-xs font-mono text-slate-300">
                    {t.computing.terminalTitle}
                  </span>
                </div>
                <pre className="!bg-transparent !border-0 !rounded-none !p-6 text-sm leading-7 font-mono whitespace-pre-wrap break-words">
                  {TERMINAL_LINES[lang].map((l, i) => (
                    <div key={i} className={l.color}>
                      {l.text}
                    </div>
                  ))}
                </pre>
              </div>

              <div className="rounded-2xl border border-brand-red/40 bg-gradient-to-br from-brand-orange/10 to-brand-red/10 p-6">
                <span className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-brand-orange to-brand-red text-white text-[10px] font-black uppercase tracking-wider">
                  {t.computing.edgeBadge}
                </span>
                <h4 className="mt-4 text-lg font-black leading-snug">
                  {t.computing.edgeTitle}
                </h4>
                <p className="mt-2 text-xs text-muted leading-relaxed">
                  {t.computing.edgeDesc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================= PROJECTS ========================= */}
      <section id="projects" className="order-6 py-10 sm:py-12 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto">
            <span className="np-eyebrow text-[11px] tracking-[0.12em]">{t.projects.tag}</span>
            <h2 className="text-[clamp(1.45rem,6.4vw,1.95rem)] leading-[1.18] tracking-tight text-balance font-black text-ink sm:text-5xl md:text-5xl md:leading-[1.1]">
              {t.projects.titleStart}{" "}
              <span className="np-highlight">{t.projects.titleHighlight}</span>.
            </h2>
            <p className="mt-5 text-sm sm:text-base text-muted leading-relaxed">
              {t.projects.subtitle}
            </p>
          </div>

          <div className="mt-16">
            <h3 className="text-center text-xl sm:text-2xl font-black text-ink mb-10 flex items-center justify-center gap-3">
              <span className="h-0.5 w-8 bg-brand-red rounded" />
              {t.projects.timelineTitle}
              <span className="h-0.5 w-8 bg-brand-red rounded" />
            </h3>

            <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible">
              {t.projects.items.slice(0, 3).map((item) => (
                <div
                  key={item.name}
                  className="np-card np-card-hover min-w-[85%] snap-center p-5 sm:p-6 md:min-w-0 flex flex-col justify-between border border-line hover:border-brand-red/50 transition-all group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-orange bg-brand-orange/10 px-2.5 py-1 rounded-md">
                        {item.category}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-muted group-hover:text-brand-red transition">
                        {item.badge}
                      </span>
                    </div>

                    <h4 className="whitespace-pre-line text-lg sm:text-xl font-black text-ink leading-snug tracking-tight">
                      {item.name}
                    </h4>

                    {item.highlights && (
                      <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface2 border border-line text-[11px] font-mono font-bold text-brand-blue">
                        <span>✦</span>
                        <span>{item.highlights}</span>
                      </div>
                    )}

                    <p className="mt-4 text-xs sm:text-[13px] text-muted leading-relaxed line-clamp-2">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-line">
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {item.stack.slice(0, 2).map((s, index) => (
                        <span
                          key={s}
                          className={`px-2 py-0.5 rounded bg-surface2 border border-line text-[10px] font-mono font-bold text-ink ${index === 1 ? "hidden sm:inline-flex" : "inline-flex"}`}
                        >
                          {s}
                        </span>
                      ))}
                    </div>

                    {item.name === "Speech2Form" ||
                    item.name === "Supervision Énergétique Big Data" ||
                    item.name === "Real-Time Big Data Telemetry" ||
                    item.name === "Optimisation Cloud EKS & FinOps" ||
                    item.name === "AWS EKS Cluster & Spot Optimization" ||
                    item.name === "Process Mining & Simulation\nE-Commerce" ||
                    item.name === "Process Mining & Flow Optimization" ||
                    item.name === "Gouvernance des Risques IT & IA" ||
                    item.name === "IT Risk Governance & AI Strategy" ||
                    item.name === "Analyse financière avec Power BI" ||
                    item.name === "Financial Analysis with Power BI" ? (
                      <button
                        type="button"
                        aria-haspopup="dialog"
                        aria-controls="project-details"
                        onClick={() =>
                          setActiveProjectModal(
                            item.name === "Speech2Form"
                              ? "speech2form"
                              : item.name === "Supervision Énergétique Big Data" ||
                                  item.name === "Real-Time Big Data Telemetry"
                                ? "bigData"
                                : item.name === "Process Mining & Simulation\nE-Commerce" ||
                                    item.name === "Process Mining & Flow Optimization"
                                  ? "processMining"
                                  : item.name === "Gouvernance des Risques IT & IA" ||
                                      item.name === "IT Risk Governance & AI Strategy"
                                    ? "governance"
                                    : item.name === "Analyse financière avec Power BI" ||
                                        item.name === "Financial Analysis with Power BI"
                                      ? "financialAnalysis"
                                      : "cloud",
                          )
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-brand-orange group-hover:text-brand-red transition"
                      >
                        <span>{t.projects.visit}</span>
                        <span aria-hidden="true">&rarr;</span>
                      </button>
                    ) : (
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-brand-orange group-hover:text-brand-red transition"
                      >
                        <span>{t.projects.visit}</span>
                        <span aria-hidden="true">&rarr;</span>
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Link href="/projects" className="mt-5 inline-flex cursor-pointer items-center gap-2 text-xs font-bold text-ink underline underline-offset-4 transition hover:text-violet-700 md:mx-auto md:flex md:justify-center">
            {lang === "FR" ? "Voir tous les projets" : "View all projects"} <span aria-hidden="true">→</span>
          </Link>

          <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-5 p-8 rounded-3xl border border-line bg-surface">
            <div>
              <h3 className="text-xl font-black text-ink">
                {t.projects.ctaTitle}
              </h3>
              <p className="mt-1 text-sm text-muted">{t.projects.ctaDesc}</p>
            </div>
            <Link
              href="#contact"
              onClick={(event) => {
                event.preventDefault();
                router.push("#contact", { scroll: false });
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "instant" });
              }}
              className="np-btn-blue shrink-0"
            >
              {t.projects.ctaBtn}
            </Link>
          </div>
        </div>
      </section>

      {/* ========================= DIAGNOSTIC ========================= */}
      <section
        id="diagnostic"
        className="order-5 max-w-7xl mx-auto px-4 sm:px-6 py-20 w-full"
      >
        <div className="np-card rounded-3xl p-8 sm:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="np-eyebrow">{t.diagnostic.tag}</span>
              <h2 className="text-[clamp(1.25rem,5.2vw,1.7rem)] leading-[1.2] tracking-tight text-balance font-black text-ink sm:text-3xl">
                {t.diagnostic.titleStart}{" "}
                <span className="np-highlight">
                  {t.diagnostic.titleHighlight}
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                {t.diagnostic.desc}
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (qcmEmail.trim()) {
                    setContactForm((prev) => ({
                      ...prev,
                      email: qcmEmail,
                      category: t.contact.optOther,
                      message: `${selectedIntervention.label}\n${selectedGoal.label}`,
                    }));
                    router.push("/#contact");
                  }
                }}
                className="space-y-4 pt-3"
              >
                <div>
                  <label className="np-label" htmlFor="qcm-level">
                    {t.diagnostic.levelLabel}
                  </label>
                  <select
                    id="qcm-level"
                    value={interventionId}
                    onChange={(e) => {
                      const nextIntervention = t.diagnostic.interventions.find(
                        (intervention) => intervention.id === e.target.value,
                      );
                      if (nextIntervention) {
                        setInterventionId(nextIntervention.id);
                        setGoalId(nextIntervention.goals[0].id);
                      }
                    }}
                    className="np-input font-semibold"
                  >
                    {t.diagnostic.interventions.map((intervention) => (
                      <option key={intervention.id} value={intervention.id}>
                        {intervention.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="np-label" htmlFor="qcm-email">
                    {t.diagnostic.emailLabel}
                  </label>
                  <input
                    id="qcm-email"
                    required
                    type="email"
                    value={qcmEmail}
                    onChange={(e) => setQcmEmail(e.target.value)}
                    placeholder="contact.pro@entreprise.com"
                    className="np-input"
                  />
                </div>

                <button type="submit" className="np-btn-primary w-full">
                  {t.diagnostic.btnStart}
                </button>
              </form>
            </div>

            <div className="lg:col-span-6 bg-surface2 border border-line rounded-2xl p-6 sm:p-8 space-y-4">
              <div className="flex flex-col gap-1 text-xs text-muted font-mono pb-3 border-b border-line sm:flex-row sm:items-center sm:justify-between">
                <span>{t.diagnostic.needsBadge}</span>
                <span className="text-brand-red font-bold sm:text-right">
                  {selectedIntervention.topic}
                </span>
              </div>

              <h3 className="text-sm font-bold text-ink leading-relaxed">
                {t.diagnostic.objectiveTitle}
              </h3>

              <div
                role="radiogroup"
                aria-label={t.diagnostic.objectiveTitle}
                className="space-y-2.5 pt-2"
              >
                {selectedIntervention.goals.map((goal) => {
                  const isSelected = goal.id === selectedGoal.id;

                  return (
                    <label
                      key={goal.id}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 text-xs transition ${
                        isSelected
                          ? "border-emerald-500/50 bg-emerald-500/10 font-bold text-emerald-700 dark:text-emerald-300"
                          : "border-line bg-surface text-muted hover:border-brand-orange/50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="project-goal"
                        value={goal.id}
                        checked={isSelected}
                        onChange={() => setGoalId(goal.id)}
                        className="h-4 w-4 shrink-0 accent-emerald-500"
                      />
                      <span>{goal.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================= CERTIFICATIONS ========================= */}
      <section
        id="certs"
        className="order-9 max-w-7xl mx-auto px-4 sm:px-6 py-20 w-full border-t border-line"
      >
        <div className="text-center mb-14">
          <span className="np-eyebrow">{t.certs.tag}</span>
          <h2 className="text-[clamp(1.25rem,5.2vw,1.7rem)] leading-[1.2] tracking-tight text-balance font-black text-ink sm:text-3xl">
            {t.certs.titleStart}{" "}
            <span className="np-highlight">{t.certs.titleHighlight}</span>
          </h2>
          <p className="text-xs sm:text-sm text-muted mt-2 max-w-xl mx-auto">
            {t.certs.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certs.map((c, i) => (
            <div
              key={i}
              className="np-card np-card-hover p-7 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <CertificationLogo badge={c.badge} />
                <span className="text-[10px] font-black uppercase text-muted block">
                  {c.org}
                </span>
                <h3 className="text-sm font-black text-ink leading-snug">
                  {c.title}
                </h3>
                <p className="text-xs text-muted leading-relaxed">{c.desc}</p>
              </div>
              <div className="mt-6 pt-3 border-t border-line text-[11px] font-mono text-muted">
                {c.foot}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================= CONTACT ========================= */}
      <footer
        id="contact"
        className="order-11 bg-band text-ink pt-20 pb-12 border-t-4 border-brand-red"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 bg-surface dark:bg-white/[0.04] border border-line rounded-3xl p-8 sm:p-10">
            <h3 className="text-2xl font-black text-ink mb-2">
              {t.contact.titleStart}{" "}
              <span className="text-brand-orange">
                {t.contact.titleHighlight}
              </span>
              .
            </h3>
            <p className="text-xs sm:text-sm text-muted mb-8 leading-relaxed">
              {t.contact.subtitle}
            </p>

            <form
              onSubmit={handleContactSubmit}
              className="space-y-4 text-xs font-medium"
            >
              {contactStatus.type && (
                <div
                  role="alert"
                  className={`p-4 rounded-xl text-xs font-bold border transition ${
                    contactStatus.type === "success"
                      ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-700 dark:text-emerald-300"
                      : "bg-red-500/15 border-red-500/30 text-red-700 dark:text-red-300"
                  }`}
                >
                  {contactStatus.text}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="np-label">
                    {t.contact.nameLabel}
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Nom complet"
                    value={contactForm.fullName}
                    onChange={(e) =>
                      setContactForm((prev) => ({
                        ...prev,
                        fullName: e.target.value,
                      }))
                    }
                    className="np-input"
                  />
                </div>
                <div>
                  <label className="np-label">
                    {t.contact.emailLabel}
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="email@domaine.com"
                    value={contactForm.email}
                    onChange={(e) =>
                      setContactForm((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }))
                    }
                    className="np-input"
                  />
                </div>
              </div>

              <div>
                <label className="np-label">
                  {t.contact.natureLabel}
                </label>
                <select
                  value={contactForm.category}
                  onChange={(e) =>
                    setContactForm((prev) => ({
                      ...prev,
                      category: e.target.value,
                    }))
                  }
                  className="np-input"
                >
                  <option value={t.contact.opt1}>{t.contact.opt1}</option>
                  <option value={t.contact.opt2}>{t.contact.opt2}</option>
                  <option value={t.contact.opt3}>{t.contact.opt3}</option>
                  <option value={t.contact.opt4}>{t.contact.opt4}</option>
                  <option value={t.contact.opt5}>{t.contact.opt5}</option>
                  <option value={t.contact.optOther}>
                    {t.contact.optOther}
                  </option>
                </select>
              </div>

              <div>
                <label className="np-label">
                  {t.contact.detailsLabel}
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder={t.contact.detailsPlaceholder}
                  value={contactForm.message}
                  onChange={(e) =>
                    setContactForm((prev) => ({
                      ...prev,
                      message: e.target.value,
                    }))
                  }
                  className="np-input"
                />
              </div>

              <button
                type="submit"
                disabled={contactSubmitting}
                className="np-btn-blue w-full !py-4 disabled:opacity-50 disabled:pointer-events-none"
              >
                {contactSubmitting
                  ? lang === "FR"
                    ? "ENVOI EN COURS..."
                    : "SENDING..."
                  : t.contact.btnSend}
              </button>
            </form>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <h4 className="text-xl font-black text-ink">
                {t.contact.postureTitle}
              </h4>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                {t.contact.postureDesc}
              </p>
              <div className="pt-3 flex flex-col gap-3 text-xs font-mono text-muted">
                <div className="flex items-start gap-2.5">
                  <MapPin
                    aria-hidden="true"
                    size={16}
                    strokeWidth={1.75}
                    className="mt-0.5 shrink-0 text-violet-500 dark:text-violet-300"
                  />
                  <span>{t.contact.loc}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Briefcase
                    aria-hidden="true"
                    size={16}
                    strokeWidth={1.75}
                    className="mt-0.5 shrink-0 text-violet-500 dark:text-violet-300"
                  />
                  <span>{t.contact.status}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Mail
                    aria-hidden="true"
                    size={16}
                    strokeWidth={1.75}
                    className="mt-0.5 shrink-0 text-violet-500 dark:text-violet-300"
                  />
                  <a
                    href="mailto:oussama.haddouche013@gmail.com"
                    className="break-all hover:text-violet-700 dark:hover:text-violet-300 transition"
                  >
                    oussama.haddouche013@gmail.com
                  </a>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock3
                    aria-hidden="true"
                    size={16}
                    strokeWidth={1.75}
                    className="mt-0.5 shrink-0 text-violet-500 dark:text-violet-300"
                  />
                  <span>{t.contact.responseTime}</span>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-line">
              <div className="text-[11px] font-black uppercase text-muted tracking-wider mb-3">
                {t.contact.networks}
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-muted">
                <a
                  href="https://www.linkedin.com/in/oussama-haddouche-/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-brand-orange transition"
                >
                  LinkedIn
                </a>
                <span>•</span>
                <a
                  href="https://github.com/Ousshadd"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-brand-orange transition"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 w-full border-t border-line bg-surface2/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 text-center text-[11px] font-mono text-slate-500">
            &copy; {new Date().getFullYear()} {t.contact.copy}
          </div>
        </div>
      </footer>

      <dialog
        ref={projectDialogRef}
        id="project-details"
        aria-labelledby="project-details-title"
        onClose={() => setActiveProjectModal(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setActiveProjectModal(null);
          }
        }}
        className="fixed inset-0 m-0 h-dvh w-screen max-h-none max-w-none bg-transparent p-4 text-ink backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        <div className="flex h-full items-center justify-center">
          {projectDetails && (
            <div className="relative my-auto max-h-full w-full max-w-5xl overflow-y-auto rounded-3xl border border-line bg-surface p-5 shadow-2xl sm:p-8">
              <div className="flex items-start justify-between gap-6 border-b border-line pb-5">
                <div>
                  <p className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-orange">
                    {projectDetails.eyebrow}
                  </p>
                  <h2
                    id="project-details-title"
                    className="mt-2 text-2xl font-black leading-tight tracking-tight text-ink sm:text-3xl"
                  >
                    {projectDetails.title}
                  </h2>
                </div>
                <button
                  type="button"
                  autoFocus
                  aria-label={projectDetails.close}
                  onClick={() => setActiveProjectModal(null)}
                  className="shrink-0 rounded-full border border-line px-3 py-2 text-sm font-bold text-muted transition hover:border-brand-orange hover:text-brand-orange"
                >
                  ✕
                </button>
              </div>

              <section className="mt-6 rounded-2xl border border-brand-orange/20 bg-brand-orange/5 p-5">
                <h3 className="text-[11px] font-black uppercase tracking-widest text-brand-orange">
                  {projectDetails.objectiveLabel}
                </h3>
                <p className="mt-2 text-sm font-semibold leading-relaxed text-ink sm:text-base">
                  {projectDetails.objective}
                </p>
              </section>

              <section className="mt-7">
                <h3 className="text-[11px] font-black uppercase tracking-widest text-muted">
                  {projectDetails.architectureLabel}
                </h3>
                <ol className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
                  {projectDetails.architecture.map((step, index) => (
                    <li
                      key={step.title}
                      className="relative rounded-xl border border-line bg-surface2 p-3"
                    >
                      <span className="font-mono text-[10px] font-bold text-brand-orange">
                        0{index + 1}
                      </span>
                      <h4 className="mt-1 text-xs font-black leading-snug text-ink">
                        {step.title}
                      </h4>
                      <p className="mt-1 text-[11px] leading-snug text-muted">
                        {step.detail}
                      </p>
                      {index < projectDetails.architecture.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-surface px-0.5 text-brand-orange lg:block"
                        >
                          →
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
              </section>

              <div className="mt-7 grid gap-7 lg:grid-cols-2">
                <section>
                  <h3 className="text-[11px] font-black uppercase tracking-widest text-muted">
                    {projectDetails.missionsLabel}
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {projectDetails.missions.map((mission) => (
                      <li
                        key={mission}
                        className="flex gap-2.5 text-xs leading-relaxed text-ink sm:text-sm"
                      >
                        <span className="font-black text-brand-orange" aria-hidden="true">
                          ✓
                        </span>
                        <span>{mission}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h3 className="text-[11px] font-black uppercase tracking-widest text-muted">
                    {projectDetails.impactLabel}
                  </h3>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {projectDetails.impact.map((metric) => (
                      <div
                        key={metric.value}
                        className="rounded-xl border border-line bg-surface2 p-3 text-center"
                      >
                        <p className="text-base font-black leading-tight tracking-tight text-brand-orange sm:text-lg">
                          {metric.value}
                        </p>
                        <p className="mt-1 text-[10px] font-bold leading-snug text-muted sm:text-xs">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>
                  <h3 className="mt-6 text-[11px] font-black uppercase tracking-widest text-muted">
                    {projectDetails.stackLabel}
                  </h3>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {projectDetails.stack.map((group) => (
                      <div
                        key={group.category}
                        className="rounded-xl border border-line px-3 py-2.5"
                      >
                        <p className="text-[10px] font-black uppercase tracking-wider text-brand-orange">
                          {group.category}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-ink">
                          {group.technologies}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              <div className="mt-7 flex justify-end border-t border-line pt-5">
                <Link
                  href="#contact"
                  onClick={() => setActiveProjectModal(null)}
                  className="np-btn-blue text-center"
                >
                  {projectDetails.action} →
                </Link>
              </div>
            </div>
          )}
        </div>
      </dialog>

      {/* ========================= WHATSAPP ========================= */}
      <a
        href="https://wa.me/212691885701?text=Bonjour%20Oussama%2C%20votre%20approche%20autour%20de%20l%27architecture%20digitale%20et%20de%20l%27IA%20m%27a%20interpell%C3%A9.%20J%27ai%20un%20projet%20en%20t%C3%AAte%20et%20j%27aimerais%20voir%20comment%20nous%20pourrions%20collaborer."
        target="_blank"
        rel="noreferrer"
        title="WhatsApp Direct"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-3 rounded-full shadow-2xl font-black text-xs transition-all hover:scale-105 border border-emerald-400/40"
      >
        <svg
          className="w-4 h-4 fill-current shrink-0"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
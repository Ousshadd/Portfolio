"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Database,
  FileCheck2,
  Gauge,
  Layers3,
  LockKeyhole,
  Network,
  Printer,
  Server,
  ShieldCheck,
  Timer,
} from "lucide-react";
import ThemeToggle from "@/components/theme/ThemeToggle";

type SectorId = "health" | "legal" | "industry" | "services";
type InfrastructureId = "cpu" | "private" | "none";
type Axis = "data" | "sovereignty" | "compliance" | "agentic";

interface SectorInsight {
  label: string;
  priority: string;
  architecture: string;
}

interface Answer {
  choice: number;
  score: number;
}

type CrashTestAxis = "shadow-ai" | "hallucination" | "finops" | "audit";
type CrashTestScore = 0 | 1 | 2;

interface CrashTestOption {
  label: string;
  score: CrashTestScore;
  impact: string;
  reflex: string;
}

type CrashTestOptionContent = Omit<CrashTestOption, "score">;

interface CrashTestScenario {
  axis: CrashTestAxis;
  title: string;
  question: string;
  options: [CrashTestOption, CrashTestOption, CrashTestOption];
}

type ScenarioForAxis<TAxis extends CrashTestAxis> = CrashTestScenario & {
  axis: TAxis;
};

type SectorCrashTests = [
  ScenarioForAxis<"shadow-ai">,
  ScenarioForAxis<"hallucination">,
  ScenarioForAxis<"finops">,
  ScenarioForAxis<"audit">,
];

function defineCrashTest<TAxis extends CrashTestAxis>(
  axis: TAxis,
  title: string,
  question: string,
  options: [
    CrashTestOptionContent,
    CrashTestOptionContent,
    CrashTestOptionContent,
  ],
): ScenarioForAxis<TAxis> {
  const [weak, partial, optimal] = options;
  return {
    axis,
    title,
    question,
    options: [
      { ...weak, score: 0 },
      { ...partial, score: 1 },
      { ...optimal, score: 2 },
    ],
  };
}

const sectors: {
  id: SectorId;
  name: string;
  description: string;
}[] = [
  {
    id: "health",
    name: "Santé & Médical",
    description: "Cliniques, laboratoires, centres de soins",
  },
  {
    id: "legal",
    name: "Juridique & Finance",
    description: "Fiduciaires, cabinets, courtiers, fintechs",
  },
  {
    id: "industry",
    name: "Logistique & Industrie",
    description: "Usines, transport, distribution, import/export",
  },
  {
    id: "services",
    name: "PME & Services B2B",
    description: "Agences, immobilier, e-commerce, services",
  },
];

const infrastructures: {
  id: InfrastructureId;
  name: string;
  description: string;
}[] = [
  {
    id: "cpu",
    name: "Serveurs CPU internes",
    description: "Sans GPU",
  },
  {
    id: "private",
    name: "Serveur interne GPU / Cloud privé",
    description: "Environnement dédié",
  },
  {
    id: "none",
    name: "Aucune infra dédiée",
    description: "Approche clé en main",
  },
];

const CRASH_TESTS_BY_SECTOR: Record<SectorId, SectorCrashTests> = {
  health: [
    defineCrashTest(
      "shadow-ai",
      "Fuite de données & Shadow AI",
      "Un soignant colle une dictée vocale ou un dossier patient dans un LLM public. Que se passe-t-il aujourd'hui ?",
      [
        {
          label: "Aucun contrôle sur les dossiers patients",
          impact:
            "Le secret médical et des données de santé peuvent sortir de l'organisation sans maîtrise.",
          reflex:
            "Cartographier les usages, classifier les données et fournir une alternative locale sécurisée.",
        },
        {
          label: "Accès public bloqué, sans outil de dictée sécurisé",
          impact:
            "Le blocage réduit l'exposition, mais peut pousser les équipes à contourner la règle.",
          reflex:
            "Proposer un parcours de dictée vocale interne avec accès par rôle et consignes claires.",
        },
        {
          label: "Dictée vocale et LLM internes cloisonnés",
          impact:
            "Les dossiers restent dans un environnement contrôlé, sans flux vers un LLM public.",
          reflex:
            "Tracer les accès, limiter la conservation et vérifier les exigences Loi 09-08 / RGPD.",
        },
      ],
    ),
    defineCrashTest(
      "hallucination",
      "Hallucination dans un dossier patient",
      "Un assistant résume une dictée médicale et invente un symptôme ou une posologie. Quel garde-fou intervient ?",
      [
        {
          label: "Aucune vérification du résumé médical",
          impact:
            "Une information inventée peut altérer un dossier patient ou influencer une décision de soin.",
          reflex:
            "Séparer transcription et interprétation, puis imposer une validation par un professionnel.",
        },
        {
          label: "Relecture manuelle de chaque dictée",
          impact:
            "Le contrôle existe, mais la charge de relecture peut ralentir la prise en charge.",
          reflex:
            "Signaler les passages incertains et conserver le lien vers l'audio ou la dictée d'origine.",
        },
        {
          label: "RAG clinique sourcé et validation obligatoire",
          impact:
            "Les éléments sont rapprochés de sources approuvées et les incertitudes restent visibles.",
          reflex:
            "Citer les sources médicales autorisées et refuser toute conclusion non étayée.",
        },
      ],
    ),
    defineCrashTest(
      "finops",
      "Charge des dictées & FinOps",
      "Un service traite les dictées vocales de 50 soignants chaque jour. Comment l'architecture absorbe-t-elle les pics ?",
      [
        {
          label: "Chaque dictée part vers une API facturée au volume",
          impact:
            "Les minutes audio et les tokens peuvent faire croître la facture sans budget par service.",
          reflex:
            "Mesurer le coût par dictée, fixer des quotas et évaluer une transcription locale.",
        },
        {
          label: "La file de transcription bloque les équipes",
          impact:
            "Une latence élevée retarde la saisie des dossiers et perturbe les consultations.",
          reflex:
            "Dimensionner les workers, prioriser les demandes urgentes et suivre les délais de traitement.",
        },
        {
          label: "Modèle vocal léger local avec files maîtrisées",
          impact:
            "Le traitement local et le dimensionnement des files aident à contenir coût et latence.",
          reflex:
            "Mesurer la qualité des transcriptions et adapter les ressources aux périodes de pointe.",
        },
      ],
    ),
    defineCrashTest(
      "audit",
      "Audit & traçabilité médicale",
      "Un auditeur demande en 10 minutes quelles sources ont contribué au résumé d'un dossier patient. Pouvez-vous les restituer ?",
      [
        {
          label: "Impossible de relier le résumé à ses sources",
          impact:
            "L'établissement ne peut pas expliquer rapidement l'origine d'une information générée.",
          reflex:
            "Journaliser la version du modèle, la dictée source, les références et la validation humaine.",
        },
        {
          label: "Historique partiel des dossiers et des modèles",
          impact:
            "Des traces existent, mais elles ne permettent pas toujours de reconstituer le parcours complet.",
          reflex:
            "Définir un journal commun avec identifiant de dossier et règles d'accès conformes.",
        },
        {
          label: "Sources, versions et validations consultables",
          impact:
            "Le parcours du résumé peut être vérifié avec des permissions et une conservation définies.",
          reflex:
            "Tester régulièrement l'export de preuve et protéger les journaux de toute altération.",
        },
      ],
    ),
  ],
  legal: [
    defineCrashTest(
      "shadow-ai",
      "Fuite de données & Shadow AI",
      "Un juriste colle un contrat confidentiel ou un bilan comptable dans un LLM public pour le résumer. Que se passe-t-il ?",
      [
        {
          label: "Aucun contrôle sur les contrats et bilans",
          impact:
            "Des clauses, données financières ou informations client peuvent quitter le périmètre de confiance.",
          reflex:
            "Classifier les documents confidentiels et mesurer les usages d'IA non approuvés.",
        },
        {
          label: "LLM publics bloqués, sans assistant métier",
          impact:
            "Le risque est réduit, mais les équipes peuvent utiliser des comptes personnels en urgence.",
          reflex:
            "Fournir un assistant privé accessible avec des règles adaptées aux dossiers clients.",
        },
        {
          label: "Assistant privé avec accès documentaires cloisonnés",
          impact:
            "Les contrats et bilans restent dans un espace contrôlé selon les habilitations.",
          reflex:
            "Tracer les consultations et appliquer des politiques de rétention aux pièces sensibles.",
        },
      ],
    ),
    defineCrashTest(
      "hallucination",
      "Clause ou référence juridique inventée",
      "Votre assistant cite un article de loi inexistant ou invente une clause contractuelle. Quel garde-fou s'applique ?",
      [
        {
          label: "Aucune citation ni vérification des sources",
          impact:
            "Une référence erronée peut fragiliser un conseil, un contrat ou une analyse financière.",
          reflex:
            "Exiger une réponse fondée sur le corpus autorisé et distinguer faits et hypothèses.",
        },
        {
          label: "Relecture manuelle de toutes les réponses",
          impact:
            "La relecture limite certains risques, mais reste lente et dépend de chaque utilisateur.",
          reflex:
            "Pré-remonter les sources candidates et signaler les passages sans preuve documentaire.",
        },
        {
          label: "RAG privé avec citation stricte et refus sur doute",
          impact:
            "Chaque affirmation peut être rapprochée d'un article, d'une clause ou d'une pièce source.",
          reflex:
            "N'autoriser la réponse qu'avec citations vérifiables et un seuil de confiance explicite.",
        },
      ],
    ),
    defineCrashTest(
      "finops",
      "Charge des recherches RAG & FinOps",
      "Un cabinet lance des recherches documentaires sur des contrats et bilans pour 50 collaborateurs. Comment maîtrisez-vous le coût ?",
      [
        {
          label: "Toutes les requêtes partent vers une API premium",
          impact:
            "Les coûts de tokens et d'embeddings augmentent avec les volumes documentaires.",
          reflex:
            "Suivre le coût par dossier, réduire les contextes inutiles et fixer un budget d'API.",
        },
        {
          label: "Les recherches RAG deviennent trop lentes",
          impact:
            "Les délais de recherche ralentissent l'analyse des dossiers et l'expérience des équipes.",
          reflex:
            "Optimiser l'indexation, le filtrage des pièces et la mise en cache des recherches répétées.",
        },
        {
          label: "Routage de modèles, cache et budget par dossier",
          impact:
            "Les tâches simples coûtent moins cher tandis que les analyses complexes gardent le modèle adapté.",
          reflex:
            "Suivre coût et qualité par type de document puis ajuster les seuils de routage.",
        },
      ],
    ),
    defineCrashTest(
      "audit",
      "Audit & traçabilité des dossiers",
      "Un auditeur demande les articles et documents précis qui ont soutenu une analyse contractuelle. Pouvez-vous les fournir en 10 minutes ?",
      [
        {
          label: "Aucune trace des sources citées",
          impact:
            "Le cabinet ne peut pas justifier l'origine d'une analyse ou d'une clause proposée.",
          reflex:
            "Enregistrer les sources récupérées, leurs versions et les réponses associées au dossier.",
        },
        {
          label: "Historique partiel des requêtes RAG",
          impact:
            "Certaines recherches sont visibles, mais les versions ou citations exactes peuvent manquer.",
          reflex:
            "Relier requête, utilisateur, corpus, articles cités et validation au même identifiant de dossier.",
        },
        {
          label: "Journal complet des sources et validations",
          impact:
            "Les citations et décisions peuvent être reconstituées dans un historique contrôlé.",
          reflex:
            "Tester l'export d'audit et protéger les journaux contenant des informations confidentielles.",
        },
      ],
    ),
  ],
  industry: [
    defineCrashTest(
      "shadow-ai",
      "Fuite de données & Shadow AI",
      "Un acheteur colle un bon de commande ou une facture fournisseur dans un LLM public. Que se passe-t-il aujourd'hui ?",
      [
        {
          label: "Aucun contrôle sur les documents fournisseurs",
          impact:
            "Prix négociés, coordonnées et volumes peuvent sortir de l'entreprise.",
          reflex:
            "Recenser les usages et proposer un traitement documentaire interne autorisé.",
        },
        {
          label: "Sites IA bloqués sans outil pour les équipes terrain",
          impact:
            "Les équipes peuvent contourner le blocage pour traiter rapidement les bons et factures.",
          reflex:
            "Fournir un canal simple pour déposer et extraire les documents dans un espace maîtrisé.",
        },
        {
          label: "Flux documentaires internes avec accès par rôle",
          impact:
            "Les bons de commande et factures restent dans un circuit contrôlé et traçable.",
          reflex:
            "Limiter les données par rôle et isoler les environnements de test des données fournisseurs.",
        },
      ],
    ),
    defineCrashTest(
      "hallucination",
      "Erreur d'extraction ou d'anomalie",
      "L'IA lit une facture fournisseur et invente un prix ou un niveau de stock. Quel contrôle protège l'ERP ?",
      [
        {
          label: "Les données extraites sont écrites sans contrôle",
          impact:
            "Une valeur erronée peut fausser une commande, un stock ou un rapprochement fournisseur.",
          reflex:
            "Ne jamais écrire directement dans l'ERP sans validation et contrôles de cohérence.",
        },
        {
          label: "Vérification manuelle après chaque extraction",
          impact:
            "Le contrôle existe, mais son volume peut créer un goulot d'étranglement opérationnel.",
          reflex:
            "Comparer aux règles de gestion et ne remonter à l'humain que les écarts détectés.",
        },
        {
          label: "Rapprochement ERP/SQL avec seuils et validation",
          impact:
            "Les anomalies de prix, de stock et de flux sont détectées avant la mise à jour métier.",
          reflex:
            "Conserver les valeurs sources, appliquer des seuils explicites et valider les exceptions.",
        },
      ],
    ),
    defineCrashTest(
      "finops",
      "Charge documentaire & FinOps",
      "Un pic de bons de commande et factures arrive en même temps que les requêtes de stock. Comment réagit votre architecture ?",
      [
        {
          label: "OCR et IA cloud facturés pour chaque document",
          impact:
            "Le coût API varie avec les volumes et devient difficile à prévoir lors des pics.",
          reflex:
            "Mesurer le coût par document et réserver le traitement cloud aux cas qui le nécessitent.",
        },
        {
          label: "La file ralentit les échanges ERP/SQL",
          impact:
            "Les retards d'extraction rendent les stocks et les commandes moins fiables en temps réel.",
          reflex:
            "Séparer ingestion et traitements, prioriser les flux critiques et suivre les files.",
        },
        {
          label: "Traitement par lots, cache et modèles adaptés",
          impact:
            "Les volumes sont absorbés plus régulièrement sans surdimensionner chaque traitement.",
          reflex:
            "Dimensionner les workers sur les pics et instrumenter coût, débit et erreurs ERP.",
        },
      ],
    ),
    defineCrashTest(
      "audit",
      "Audit des flux & traçabilité",
      "Un responsable veut savoir quelles lignes ERP/SQL ont déclenché une alerte de stock. Pouvez-vous le démontrer en 10 minutes ?",
      [
        {
          label: "Impossible de retrouver les données sources",
          impact:
            "Une anomalie de stock ou de flux ne peut pas être expliquée ni reproduite.",
          reflex:
            "Journaliser la requête, l'horodatage, la version de règle et les données de référence.",
        },
        {
          label: "Logs techniques sans lien avec les bons et factures",
          impact:
            "Les événements existent, mais les équipes peinent à relier l'alerte au document fournisseur.",
          reflex:
            "Propager un identifiant de flux commun entre ingestion, ERP/SQL et alerte.",
        },
        {
          label: "Traçabilité complète du document à l'alerte",
          impact:
            "La source, l'extraction, la règle et la décision opérationnelle sont consultables.",
          reflex:
            "Contrôler l'accès aux journaux et tester régulièrement la reconstitution d'un flux.",
        },
      ],
    ),
  ],
  services: [
    defineCrashTest(
      "shadow-ai",
      "Fuite de données & Shadow AI",
      "Un chargé de compte colle des données CRM ou un ticket de support dans un LLM public. Que se passe-t-il ?",
      [
        {
          label: "Aucun contrôle sur le CRM et le support client",
          impact:
            "Les données personnelles, échanges clients et notes de vente peuvent sortir du CRM.",
          reflex:
            "Définir les données interdites et déployer un assistant connecté avec des accès limités.",
        },
        {
          label: "IA publique bloquée sans alternative pour les équipes",
          impact:
            "Le support et la qualification de leads peuvent basculer vers des comptes non maîtrisés.",
          reflex:
            "Proposer un outil approuvé intégré au CRM et expliquer les règles d'utilisation.",
        },
        {
          label: "Agents métier connectés au CRM avec permissions",
          impact:
            "Les données restent dans un parcours autorisé, limité aux tâches et rôles prévus.",
          reflex:
            "Tracer les actions des agents et exiger une validation pour les opérations sensibles.",
        },
      ],
    ),
    defineCrashTest(
      "hallucination",
      "Hallucination en support ou qualification",
      "Un agent IA promet une remise inexistante ou qualifie mal un lead. Quel garde-fou s'applique ?",
      [
        {
          label: "L'agent répond et modifie le CRM sans contrôle",
          impact:
            "Une fausse promesse client ou une mauvaise qualification peut dégrader la relation commerciale.",
          reflex:
            "Limiter les actions autonomes et protéger les écritures CRM par des règles métier.",
        },
        {
          label: "Un collaborateur relit manuellement chaque échange",
          impact:
            "La qualité est surveillée, mais le délai de réponse et la charge d'équipe augmentent.",
          reflex:
            "Réserver la validation humaine aux cas sensibles, nouveaux ou jugés incertains.",
        },
        {
          label: "RAG sur l'offre et validation des actions CRM",
          impact:
            "Les réponses s'appuient sur les offres à jour et les changements restent contrôlés.",
          reflex:
            "Citer les règles commerciales et demander confirmation avant toute action engageante.",
        },
      ],
    ),
    defineCrashTest(
      "finops",
      "Coûts tokens/API des agents",
      "50 collaborateurs utilisent des agents de support et de qualification de leads chaque jour. Comment maîtrisez-vous les coûts ?",
      [
        {
          label: "Toutes les tâches utilisent le modèle API le plus coûteux",
          impact:
            "Les tokens et appels API croissent avec les conversations sans lien direct au ROI.",
          reflex:
            "Mesurer le coût par ticket et lead, poser des budgets et réduire le contexte inutile.",
        },
        {
          label: "Quotas atteints et réponses ralenties aux heures de pointe",
          impact:
            "Le support client et le suivi commercial deviennent irréguliers lors des pics.",
          reflex:
            "Définir des limites par équipe, mettre en file les traitements non urgents et surveiller la latence.",
        },
        {
          label: "Routage léger, cache et budget par agent métier",
          impact:
            "Les demandes simples coûtent moins tout en réservant les modèles avancés aux cas complexes.",
          reflex:
            "Suivre tokens, coût par résultat et qualité, puis ajuster le routage des agents.",
        },
      ],
    ),
    defineCrashTest(
      "audit",
      "Audit & traçabilité des agents",
      "Un manager demande pourquoi un lead a été qualifié ou comment une réponse support a été produite. Pouvez-vous le montrer ?",
      [
        {
          label: "Aucun historique des actions de l'agent",
          impact:
            "Une décision commerciale ou une réponse client ne peut pas être expliquée après coup.",
          reflex:
            "Journaliser les entrées, règles, sorties et actions CRM avec un identifiant de conversation.",
        },
        {
          label: "Historique des conversations, sans sources ni versions",
          impact:
            "Les échanges sont visibles, mais les informations ayant guidé l'agent restent inconnues.",
          reflex:
            "Enregistrer les sources CRM, la version du prompt et les validations humaines.",
        },
        {
          label: "Traçabilité des sources, actions et validations",
          impact:
            "Le parcours de qualification ou de support peut être reconstitué et contrôlé.",
          reflex:
            "Restreindre l'accès aux traces et auditer les actions agentiques à intervalles réguliers.",
        },
      ],
    ),
  ],
};

const SECTOR_INSIGHTS: Record<SectorId, SectorInsight> = {
  health: {
    label: "Santé & Médical",
    priority:
      "Priorité à la conformité Loi 09-08 / RGPD et à la protection du secret médical.",
    architecture:
      "Inférence 100 % On-Premise sans GPU, par exemple pour structurer des dictées vocales et des dossiers patients sans flux sortant vers le cloud.",
  },
  legal: {
    label: "Juridique & Finance",
    priority:
      "Priorité à l'élimination du Shadow AI sur les contrats, pièces clients et bilans.",
    architecture:
      "Assistant RAG documentaire privé avec citation stricte des articles et sources, et refus de répondre en cas d'incertitude.",
  },
  industry: {
    label: "Logistique & Industrie",
    priority:
      "Priorité à la connexion sécurisée aux ERP et bases SQL déjà en place.",
    architecture:
      "Automatisation des flux documentaires (bons de commande, factures) et détection d'anomalies opérationnelles avec validation métier.",
  },
  services: {
    label: "PME & Services B2B",
    priority:
      "Priorité à un ROI rapide (2 à 6 semaines) et à une maîtrise FinOps mesurable.",
    architecture:
      "Agents IA connectés aux APIs internes, au CRM et au support client, avec contrôle des coûts et validation humaine.",
  },
};

const EXECUTIVE_ROADMAP: PrintableRoadmapStep[] = [
  { period: "01 · SEMAINE 1", phase: "Cadrage & Sécurisation" },
  { period: "02 · MOIS 1", phase: "Pilote & RAG Souverain" },
  {
    period: "03 · TRIMESTRE 1",
    phase: "Industrialisation & Gouvernance",
  },
];

const axisLabels: Record<Axis, string> = {
  data: "Maturité Data",
  sovereignty: "Souveraineté",
  compliance: "Conformité",
  agentic: "IA Agentique",
};

interface PrintableStackRow {
  layer: string;
  recommended: string;
  role: string;
  guarantees: string;
}

interface PrintableRoadmapStep {
  period: string;
  phase: string;
}

interface PrintableExecutiveReportProps {
  sector: string;
  infra: string;
  score: number;
  statusLabel: string;
  shadowRisk: string;
  insight: SectorInsight;
  stack: PrintableStackRow[];
  roadmap: PrintableRoadmapStep[];
  radarScores: { label: string; score: number }[];
}

function PrintableExecutiveReport({
  sector,
  infra,
  score,
  statusLabel,
  shadowRisk,
  insight,
  stack,
  roadmap,
  radarScores,
}: PrintableExecutiveReportProps) {
  const [reportDate] = useState(() =>
    new Intl.DateTimeFormat("fr-FR").format(new Date()),
  );

  return (
    <article
      aria-label="Dossier exécutif imprimable"
      className="diagnostic-print-report hidden bg-white text-slate-900 print:block"
    >
      <header className="flex items-center justify-between gap-5 border-b border-slate-300 pb-3">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#7c3aed] text-lg font-black text-white">
            OH
          </div>
          <div>
            <p className="text-sm font-black tracking-wide">
              OUSSAMA HADDOUCHE
            </p>
            <p className="mt-0.5 text-[8px] font-bold uppercase tracking-[0.12em] text-slate-600">
              Digital Solutions Architect • AI Consultant
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-[9px] font-black uppercase tracking-[0.1em]">
            Diagnostic B2B • IA souveraine
          </p>
          <p className="mt-1 text-[9px] font-medium text-slate-600">
            {reportDate}
          </p>
        </div>
      </header>

      <section className="mt-3 grid grid-cols-[1.7fr_1fr] items-center gap-4">
        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.16em] text-violet-700">
            Dossier exécutif personnalisé
          </p>
          <h1 className="mt-1 text-2xl font-black leading-tight tracking-tight">
            Synthèse — {sector}
          </h1>
          <p className="mt-1 text-[10px] text-slate-600">
            Infrastructure : <strong className="text-slate-900">{infra}</strong>
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
          <p className="text-[9px] font-semibold text-slate-600">
            Score de résilience
          </p>
          <p className="mt-0.5 text-xl font-black text-slate-900">
            {score}
            <span className="ml-1 text-xs font-bold text-slate-500">/100</span>
          </p>
          <span className="mt-1 inline-flex rounded-full border border-violet-200 bg-violet-100 px-2 py-0.5 text-[8px] font-bold text-violet-800">
            {statusLabel}
          </span>
          <p className="mt-1.5 text-[9px] text-slate-700">
            Exposition Shadow AI : <strong>{shadowRisk}</strong>
          </p>
        </div>
      </section>

      <div className="mt-2 grid grid-cols-4 gap-2" aria-label="Scores du radar">
        {radarScores.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-1 border-t border-slate-200 pt-1.5 text-[8px]"
          >
            <span className="font-medium text-slate-600">{item.label}</span>
            <strong className="text-slate-900">{item.score}</strong>
          </div>
        ))}
      </div>

      <section className="mt-3 grid grid-cols-2 gap-3">
        <article className="rounded-r-lg border border-slate-200 border-l-4 border-l-[#7c3aed] bg-violet-50/50 p-2.5">
          <h2 className="text-[10px] font-black">Enjeu Critique &amp; Conformité</h2>
          <p className="mt-1 text-[9px] leading-snug text-slate-700">
            {insight.priority}
          </p>
        </article>
        <article className="rounded-r-lg border border-slate-200 border-l-4 border-l-[#7c3aed] bg-violet-50/50 p-2.5">
          <h2 className="text-[10px] font-black">
            Architecture Cible Recommandée
          </h2>
          <p className="mt-1 text-[9px] leading-snug text-slate-700">
            {insight.architecture}
          </p>
        </article>
      </section>

      <section className="mt-3">
        <h2 className="mb-1.5 text-[10px] font-black uppercase tracking-wide">
          Architecture &amp; Stack Technique Recommandée
        </h2>
        <table className="diagnostic-report-table w-full table-fixed border-collapse text-left text-[8px] leading-snug">
          <thead>
            <tr className="bg-slate-100">
              <th className="w-[18%] border border-slate-300 px-2 py-1.5 font-black">
                Couche
              </th>
              <th className="w-[34%] border border-slate-300 px-2 py-1.5 font-black">
                Brique recommandée
              </th>
              <th className="w-[48%] border border-slate-300 px-2 py-1.5 font-black">
                Rôle &amp; Garanties en Production
              </th>
            </tr>
          </thead>
          <tbody>
            {stack.map((row) => (
              <tr key={row.layer}>
                <th className="border border-slate-300 px-2 py-1.5 align-top font-bold">
                  {row.layer}
                </th>
                <td className="border border-slate-300 px-2 py-1.5 align-top font-semibold">
                  {row.recommended}
                </td>
                <td className="border border-slate-300 px-2 py-1.5 align-top text-slate-700">
                  {row.role} {row.guarantees}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="mt-3">
        <h2 className="mb-1.5 text-[10px] font-black uppercase tracking-wide">
          Feuille de Route Opérationnelle
        </h2>
        <div className="grid grid-cols-3 gap-2">
          {roadmap.map((step) => (
            <article
              key={step.period}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2"
            >
              <p className="text-[8px] font-black uppercase tracking-wide text-violet-800">
                {step.period}
              </p>
              <p className="mt-0.5 text-[9px] font-bold">{step.phase}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="mt-3 flex items-center justify-between gap-4 border-t border-slate-300 pt-2.5 text-[8px] text-slate-600">
        <span>Prochaine étape : Session de cadrage architecture (15 min)</span>
        <span className="text-right">
          Oussama Haddouche • Architecte Solutions Digitales &amp; IA
        </span>
      </footer>
    </article>
  );
}

function clamp(value: number) {
  return Math.max(0, Math.min(100, value));
}

function radarPoint(value: number, index: number, radius = 78) {
  const angle = -Math.PI / 2 + index * (Math.PI / 2);
  const distance = (radius * value) / 100;
  return `${120 + Math.cos(angle) * distance},${120 + Math.sin(angle) * distance}`;
}

function DiagnosticRadar({
  values,
  answeredCount,
}: {
  values: number[];
  answeredCount: number;
}) {
  const axes = values.map((value, index) => radarPoint(value, index)).join(" ");
  const ghostAxes = [18, 18, 18, 18]
    .map((value, index) => radarPoint(value, index))
    .join(" ");
  const hasAnswered = answeredCount > 0;

  return (
    <svg
      viewBox="-32 -32 304 304"
      role="img"
      aria-label={
        hasAnswered
          ? `Radar de résilience : Maturité Data, Souveraineté, Conformité Loi 09-08 / RGPD et IA Agentique. Scores : ${values.join(", ")} sur 100`
          : "Radar de résilience en attente des réponses aux crash-tests."
      }
      className="mx-auto w-full max-w-[280px]"
    >
      {[25, 50, 75, 100].map((level) => (
        <polygon
          key={level}
          points={Array.from({ length: 4 }, (_, index) =>
            radarPoint(level, index),
          ).join(" ")}
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.14"
        />
      ))}
      {Array.from({ length: 4 }, (_, index) => (
        <line
          key={index}
          x1="120"
          y1="120"
          x2={radarPoint(100, index).split(",")[0]}
          y2={radarPoint(100, index).split(",")[1]}
          stroke="currentColor"
          strokeOpacity="0.18"
        />
      ))}
      <polygon
        points={hasAnswered ? axes : ghostAxes}
        fill={hasAnswered ? "rgba(168,85,247,0.2)" : "rgba(148,163,184,0.035)"}
        stroke={hasAnswered ? "#a855f7" : "currentColor"}
        strokeOpacity={hasAnswered ? 1 : 0.12}
        strokeDasharray={hasAnswered ? undefined : "3 4"}
        strokeWidth={hasAnswered ? "2.5" : "1"}
        className="transition-all duration-500"
      />
      {values.map((_, index) => {
        const label = Object.values(axisLabels)[index];
        const labelCoordinates = radarPoint(118, index, 96).split(",");
        const [cx, cy] = radarPoint(values[index], index).split(",");
        return (
          <g key={label}>
            {hasAnswered && <circle cx={cx} cy={cy} r="4" fill="#d946ef" />}
            <text
              x={labelCoordinates[0]}
              y={labelCoordinates[1]}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-current text-[9px] font-medium"
            >
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function DiagnosticB2BPageClient() {
  const [sector, setSector] = useState<SectorId | null>(null);
  const [infrastructure, setInfrastructure] =
    useState<InfrastructureId | null>(null);
  const scenarios = CRASH_TESTS_BY_SECTOR[sector ?? "health"];
  const [answers, setAnswers] = useState<Record<number, Answer>>({});
  const [now, setNow] = useState(0);
  const [scenarioStartedAt, setScenarioStartedAt] = useState<number | null>(
    null,
  );
  const [copyStatus, setCopyStatus] = useState("");

  const currentScenarioIndex = scenarios.findIndex(
    (_, index) => answers[index] === undefined,
  );
  const answeredCount = Object.keys(answers).length;
  const secondsLeft =
    scenarioStartedAt === null
      ? 30
      : Math.max(
          0,
          Math.min(
            30,
            30 - Math.floor((now - scenarioStartedAt) / 1000),
          ),
        );
  const allAnswered = currentScenarioIndex === -1;
  const selectedSector = sector ? SECTOR_INSIGHTS[sector] : null;
  const hasStarted =
    answeredCount > 0 || sector !== null || infrastructure !== null;

  const radarValues = useMemo(() => {
    const infraBase =
      infrastructure === "cpu" ? 22 : infrastructure === "private" ? 30 : 6;
    const scores = scenarios.map((_, index) => answers[index]?.score ?? 0);
    return [
      clamp(18 + infraBase + scores[1] * 12 + scores[3] * 10),
      clamp(
        15 +
          infraBase +
          (infrastructure === "cpu" ? 8 : 0) +
          scores[0] * 20 +
          scores[2] * 10,
      ),
      clamp(20 + scores[0] * 10 + scores[1] * 15 + scores[3] * 15),
      clamp(15 + scores[1] * 10 + scores[2] * 15 + scores[3] * 15),
    ];
  }, [answers, infrastructure, scenarios]);
  const resilienceScore = Math.round(
    radarValues.reduce((total, value) => total + value, 0) /
      radarValues.length,
  );
  const status =
    resilienceScore < 40
      ? "Phase Fondation"
      : resilienceScore < 70
        ? "Prêt pour Pilote Souverain"
        : "Prêt pour l'Industrialisation";
  const displayedStatus = hasStarted ? status : "En attente";
  const isSensitiveSector = sector === "health" || sector === "legal";
  const shadowExposure =
    answers[0]?.score === 2
      ? isSensitiveSector
        ? "Modéré"
        : "Faible"
      : answers[0]?.score === 1
        ? isSensitiveSector
          ? "Critique"
          : "Modéré"
        : isSensitiveSector
          ? "Critique"
          : "Modéré";

  const blueprint = useMemo(() => {
    const sensitive = sector === "health" || sector === "legal";
    const model =
      infrastructure === "cpu"
        ? "LLM quantifié local (Ollama 3B)"
        : infrastructure === "private"
          ? "LLM privé optimisé (GPU / vLLM)"
          : "LLM managé en cloud privé souverain";

    return [
      {
        icon: Server,
        label: "Inférence",
        value: model,
      },
      {
        icon: Database,
        label: "Connaissance",
        value: sensitive
          ? "RAG déterministe, sources citées et accès cloisonnés"
          : "RAG métier avec citations et contrôle de confiance",
      },
      {
        icon: Layers3,
        label: "Orchestration",
        value: "FastAPI · Docker · contrôle humain",
      },
      {
        icon: LockKeyhole,
        label: "Accès & audit",
        value: "Nginx Reverse Proxy · TLS · journalisation",
      },
    ];
  }, [infrastructure, sector]);
  const infraLabel =
    infrastructures.find((item) => item.id === infrastructure)?.name ??
    "Non renseignée";
  const printableStack = useMemo<PrintableStackRow[]>(
    () => [
      {
        layer: "Inférence",
        recommended: blueprint[0].value,
        role: "Exécute le modèle adapté aux usages métier.",
        guarantees:
          infrastructure === "cpu"
            ? "LLM quantifié, exécution locale sans GPU et aucun flux sortant."
            : infrastructure === "private"
              ? "Ressources GPU ou cloud privé dédiées et supervisées."
              : "Environnement privé managé avec accès et secrets contrôlés.",
      },
      {
        layer: "Connaissance RAG",
        recommended: blueprint[1].value,
        role: "Indexe les contenus métier et retrouve les passages utiles.",
        guarantees:
          "Citations obligatoires, seuil de confiance et refus sans source fiable.",
      },
      {
        layer: "Orchestration",
        recommended: blueprint[2].value,
        role: "Expose les services et applique les règles métier.",
        guarantees:
          "Conteneurs isolés, validation humaine et séparation des environnements.",
      },
      {
        layer: "Accès & Audit",
        recommended: blueprint[3].value,
        role: "Sécurise les entrées et conserve les événements utiles à l'audit.",
        guarantees:
          "TLS, contrôle d'accès, journalisation et suivi des actions.",
      },
    ],
    [blueprint, infrastructure],
  );
  const radarScores = radarValues.map((score, index) => ({
    label: Object.values(axisLabels)[index],
    score,
  }));

  useEffect(() => {
    if (
      !sector ||
      !infrastructure ||
      currentScenarioIndex < 0 ||
      answers[currentScenarioIndex] ||
      scenarioStartedAt === null
    ) {
      return;
    }

    const scenarioIndex = currentScenarioIndex;
    const timer = window.setInterval(() => {
      const currentTime = performance.now();
      const remaining =
        30 - Math.floor((currentTime - scenarioStartedAt) / 1000);
      setNow(currentTime);
      if (remaining <= 0) {
        window.clearInterval(timer);
        setAnswers((current) => ({
          ...current,
          [scenarioIndex]: { choice: -1, score: 0 },
        }));
        setScenarioStartedAt(currentTime);
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, [
    answers,
    currentScenarioIndex,
    infrastructure,
    scenarioStartedAt,
    sector,
  ]);

  const reportSummary = useMemo(() => {
    if (!selectedSector) return "";
    return [
      "DIAGNOSTIC B2B — IA SOUVERAINE",
      `Secteur : ${selectedSector.label}`,
      `Score de résilience : ${resilienceScore}/100 (${status})`,
      `Infrastructure : ${infrastructures.find((item) => item.id === infrastructure)?.name ?? "Non renseignée"}`,
      `Exposition Shadow AI : ${shadowExposure}`,
      `Enjeu critique : ${selectedSector.priority}`,
      `Architecture cible : ${selectedSector.architecture}`,
      `Stack recommandée : ${blueprint.map((layer) => `${layer.label}: ${layer.value}`).join(" | ")}`,
      "Feuille de route : Semaine 1 — Cadrage & Sécurisation ; Mois 1 — Pilote & RAG Souverain ; Trimestre 1 — Industrialisation & Gouvernance.",
    ].join("\n");
  }, [
    blueprint,
    infrastructure,
    resilienceScore,
    selectedSector,
    shadowExposure,
    status,
  ]);

  const contactHref = useMemo(() => {
    const params = new URLSearchParams({
      secteur: selectedSector?.label ?? "",
      score: String(resilienceScore),
      stack: blueprint.map((layer) => layer.value).join(", "),
      message: [
        "Bonjour, je souhaite discuter de mon diagnostic B2B IA souveraine (15 min).",
        `Secteur : ${selectedSector?.label ?? "à préciser"}`,
        `Score de résilience : ${resilienceScore}/100 (${status})`,
        `Infrastructure : ${infrastructures.find((item) => item.id === infrastructure)?.name ?? "à préciser"}`,
        `Stack recommandée : ${blueprint.map((layer) => layer.value).join(", ")}`,
      ].join("\n"),
    });
    return `/?${params.toString()}#contact`;
  }, [blueprint, infrastructure, resilienceScore, selectedSector, status]);

  function chooseAnswer(
    scenarioIndex: number,
    choiceIndex: number,
    startedAt: number,
  ) {
    const option = scenarios[scenarioIndex].options[choiceIndex];
    setAnswers((current) => ({
      ...current,
      [scenarioIndex]: { choice: choiceIndex, score: option.score },
    }));
    setScenarioStartedAt(startedAt);
  }

  function chooseSector(value: SectorId, startedAt: number) {
    setSector(value);
    setScenarioStartedAt(startedAt);
  }

  function chooseInfrastructure(
    value: InfrastructureId,
    startedAt: number,
  ) {
    setInfrastructure(value);
    setScenarioStartedAt(startedAt);
  }

  async function copyReport() {
    try {
      await navigator.clipboard.writeText(reportSummary);
      setCopyStatus("Synthèse copiée dans le presse-papiers.");
    } catch (error) {
      console.error("[DiagnosticB2B] Clipboard copy failed:", error);
      setCopyStatus(
        "Copie impossible dans ce navigateur. Sélectionnez et copiez le rapport.",
      );
    }
  }

  function printReport() {
    window.print();
  }

  return (
    <div className="diagnostic-page min-h-screen bg-[#f6f5f9] text-[#111827] transition-colors duration-200 dark:bg-[#0f0d15] dark:text-white">
      <header className="diagnostic-print-hidden print:hidden border-b border-gray-200 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-[#181520]/85">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/"
              aria-label="Oussama Haddouche, accueil"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#7c3aed] to-[#d946ef] text-sm font-black text-white shadow-lg shadow-violet-500/20"
            >
              OH
            </Link>
            <div className="min-w-0">
              <p className="truncate text-xs font-black uppercase tracking-[0.12em] sm:text-sm">
                Diagnostic B2B
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-violet-700 dark:text-violet-300">
                IA souveraine
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <ThemeToggle className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-700 transition hover:border-violet-400 dark:border-white/10 dark:bg-[#181520] dark:text-gray-200" />
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-xs font-semibold text-[#4b5563] transition hover:border-violet-400 hover:text-violet-700 dark:border-white/10 dark:text-[#9ca3af] dark:hover:text-violet-300 sm:px-4 sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Retour au Blog</span>
              <span className="sm:hidden">Blog</span>
            </Link>
          </div>
        </div>
        </header>

      <main className="diagnostic-print-hidden print:hidden mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <p className="mb-3 inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            Audit interactif · 4 crash-tests · 2 étapes
          </p>
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
            Votre entreprise est-elle prête pour une{" "}
            <span className="bg-gradient-to-r from-[#7c3aed] to-[#d946ef] bg-clip-text text-transparent">
              IA souveraine ?
            </span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#4b5563] dark:text-[#9ca3af] sm:text-base">
            Choisissez votre contexte, éprouvez vos réflexes face à quatre
            situations métier et obtenez un diagnostic d&apos;architecture en direct.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-12">
          <section className="space-y-6 lg:col-span-7" aria-label="Audit interactif">
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#181520] sm:p-6">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                  <span className="text-sm font-black">01</span>
                </span>
                <div>
                  <h2 className="font-bold">Contexte de l&apos;entreprise</h2>
                  <p className="text-xs text-[#4b5563] dark:text-[#9ca3af]">
                    Sélectionnez un secteur et une infrastructure.
                  </p>
                </div>
              </div>

              <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-[#4b5563] dark:text-[#9ca3af]">
                Secteur d&apos;activité
              </h3>
              <div className="grid gap-2 sm:grid-cols-2">
                {sectors.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={sector === option.id}
                    onClick={(event) =>
                      chooseSector(option.id, event.timeStamp)
                    }
                    className={`rounded-xl border p-3 text-left transition ${
                      sector === option.id
                        ? "border-violet-500 bg-violet-50 ring-2 ring-violet-500/15 dark:bg-violet-500/10"
                        : "border-gray-200 bg-white hover:border-violet-300 dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-violet-500/50"
                    }`}
                  >
                    <span className="block text-sm font-bold">{option.name}</span>
                    <span className="mt-1 block text-xs text-[#4b5563] dark:text-[#9ca3af]">
                      {option.description}
                    </span>
                  </button>
                ))}
              </div>

              <h3 className="mb-2 mt-5 text-xs font-bold uppercase tracking-wide text-[#4b5563] dark:text-[#9ca3af]">
                Infrastructure actuelle
              </h3>
              <div className="grid gap-2">
                {infrastructures.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={infrastructure === option.id}
                    onClick={(event) =>
                      chooseInfrastructure(option.id, event.timeStamp)
                    }
                    className={`flex items-center justify-between gap-3 rounded-xl border p-3 text-left transition ${
                      infrastructure === option.id
                        ? "border-violet-500 bg-violet-50 ring-2 ring-violet-500/15 dark:bg-violet-500/10"
                        : "border-gray-200 bg-white hover:border-violet-300 dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-violet-500/50"
                    }`}
                  >
                    <span>
                      <span className="block text-sm font-bold">{option.name}</span>
                      <span className="text-xs text-[#4b5563] dark:text-[#9ca3af]">
                        {option.description}
                      </span>
                    </span>
                    {infrastructure === option.id && (
                      <CheckCircle2
                        className="h-5 w-5 shrink-0 text-violet-600 dark:text-violet-300"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#181520] sm:p-6">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                  <span className="text-sm font-black">02</span>
                </span>
                <div>
                  <h2 className="font-bold">Crash-tests métier</h2>
                  <p className="text-xs text-[#4b5563] dark:text-[#9ca3af]">
                    30 secondes par scénario · choisissez la situation actuelle.
                  </p>
                </div>
              </div>

              {!sector || !infrastructure ? (
                <div className="rounded-xl border border-dashed border-gray-300 p-6 text-center text-sm text-[#4b5563] dark:border-white/15 dark:text-[#9ca3af]">
                  Choisissez d&apos;abord votre secteur et votre infrastructure pour
                  démarrer les scénarios.
                </div>
              ) : (
                <div className="space-y-4">
                  {scenarios.map((scenario, index) => {
                    const answer = answers[index];
                    const answeredOption =
                      answer && answer.choice >= 0
                        ? scenario.options[answer.choice]
                        : null;
                    const isCurrent = currentScenarioIndex === index;

                    return (
                      <article
                        key={scenario.title}
                        className={`rounded-xl border p-4 transition ${
                          isCurrent
                            ? "border-violet-400 bg-violet-50/60 dark:border-violet-500/40 dark:bg-violet-500/[0.06]"
                            : "border-gray-200 bg-white dark:border-white/10 dark:bg-white/[0.02]"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-sm font-bold">
                            <span className="mr-2 font-mono text-violet-600 dark:text-violet-300">
                              0{index + 1}
                            </span>
                            {scenario.title}
                          </h3>
                          {isCurrent ? (
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold ${
                                secondsLeft <= 10
                                  ? "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300"
                                  : "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300"
                              }`}
                            >
                              <Timer className="h-3.5 w-3.5" aria-hidden="true" />
                              00:{String(secondsLeft).padStart(2, "0")}
                            </span>
                          ) : answer ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              Répondu
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-[#4b5563] dark:text-[#c4c0cc]">
                          {scenario.question}
                        </p>
                        <div className="mt-3 grid gap-2">
                          {scenario.options.map((option, choiceIndex) => (
                            <button
                              key={option.label}
                              type="button"
                              disabled={!isCurrent}
                              aria-pressed={answer?.choice === choiceIndex}
                              onClick={(event) =>
                                chooseAnswer(index, choiceIndex, event.timeStamp)
                              }
                              className={`rounded-lg border px-3 py-2.5 text-left text-xs leading-relaxed transition disabled:cursor-not-allowed ${
                                answer?.choice === choiceIndex
                                  ? "border-violet-500 bg-violet-100 font-semibold text-violet-950 dark:bg-violet-500/15 dark:text-violet-100"
                                  : "border-gray-200 bg-white hover:border-violet-300 disabled:hover:border-gray-200 dark:border-white/10 dark:bg-[#0f0d15]/40 dark:hover:border-violet-500/50 dark:disabled:hover:border-white/10"
                              }`}
                            >
                              {option.label}
                            </button>
                          ))}
                        </div>
                        {answer && (
                          <div
                            className="mt-3 rounded-lg border border-violet-200 bg-violet-50 p-3 text-xs leading-relaxed dark:border-violet-500/20 dark:bg-violet-500/[0.08]"
                            aria-live="polite"
                          >
                            <p className="font-black uppercase tracking-wide text-violet-800 dark:text-violet-200">
                              Diagnostic Flash
                            </p>
                            {answeredOption ? (
                              <>
                                <p className="mt-1 text-[#4b5563] dark:text-[#d1cdd8]">
                                  <strong>Impact business :</strong>{" "}
                                  {answeredOption.impact}
                                </p>
                                <p className="mt-1 text-[#4b5563] dark:text-[#d1cdd8]">
                                  <strong>Réflexe d&apos;architecte :</strong>{" "}
                                  {answeredOption.reflex}
                                </p>
                              </>
                            ) : (
                              <p className="mt-1 text-[#4b5563] dark:text-[#d1cdd8]">
                                Temps écoulé : le risque reste non maîtrisé.
                                Identifiez un propriétaire et un contrôle pour ce
                                scénario.
                              </p>
                            )}
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          <aside
            aria-label="Jumeau numérique"
            className="space-y-5 lg:sticky lg:top-6 lg:col-span-5"
          >
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#181520] sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.16em] text-violet-700 dark:text-violet-300">
                    Digital Twin
                  </p>
                  <h2 className="mt-1 text-lg font-bold">Résilience globale</h2>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50 px-2.5 py-1.5 text-[10px] font-bold text-violet-800 dark:border-violet-500/20 dark:bg-violet-500/10 dark:text-violet-200">
                  <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
                  {displayedStatus}
                </span>
              </div>

              <div className="mt-5 flex items-end justify-center">
                <span
                  className="text-6xl font-black tracking-tighter text-violet-700 transition-all duration-500 dark:text-violet-300"
                  aria-live="polite"
                >
                  {hasStarted ? resilienceScore : "--"}
                </span>
                <span className="mb-2 text-lg font-semibold text-[#4b5563] dark:text-[#9ca3af]">
                  / 100
                </span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#7c3aed] to-[#d946ef] transition-all duration-700"
                  style={{ width: `${hasStarted ? resilienceScore : 0}%` }}
                />
              </div>
              <div className="mt-4 text-[#4b5563] dark:text-[#9ca3af]">
                <DiagnosticRadar
                  values={radarValues}
                  answeredCount={answeredCount}
                />
              </div>
            </section>

            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#181520]">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold">Exposition Shadow AI</p>
                  <p className="mt-1 text-[10px] text-[#4b5563] dark:text-[#9ca3af]">
                    Ajustée selon le scénario 1 et le secteur
                  </p>
                </div>
                <span
                  className={`rounded-full px-3 py-1.5 text-xs font-black ${
                    shadowExposure === "Faible"
                      ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300"
                      : shadowExposure === "Modéré"
                        ? "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300"
                        : "bg-red-100 text-red-800 dark:bg-red-500/15 dark:text-red-300"
                  }`}
                >
                  {shadowExposure}
                </span>
              </div>
            </section>

            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#181520]">
              <div className="mb-4 flex items-center gap-2">
                <Network
                  className="h-4 w-4 text-violet-600 dark:text-violet-300"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="text-sm font-bold">Blueprint d&apos;architecture</h2>
                  <p className="text-[10px] text-[#4b5563] dark:text-[#9ca3af]">
                    Stack adaptée à votre contexte
                  </p>
                </div>
              </div>
              <div className="space-y-2">
                {blueprint.map((layer, index) => {
                  const Icon = layer.icon;
                  return (
                    <div
                      key={layer.label}
                      className="flex items-start gap-3 rounded-xl border border-gray-200 bg-gray-50 p-3 dark:border-white/10 dark:bg-white/[0.025]"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[9px] font-black uppercase tracking-wider text-[#4b5563] dark:text-[#9ca3af]">
                          Couche 0{index + 1} · {layer.label}
                        </p>
                        <p className="mt-0.5 text-xs font-semibold leading-relaxed">
                          {layer.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </aside>
        </div>
      </main>

      {allAnswered && selectedSector && (
        <>
        <section className="diagnostic-print-hidden mx-auto mb-12 max-w-7xl px-4 sm:px-6 lg:px-8 print:hidden">
          <div className="diagnostic-report-card rounded-2xl border border-violet-200 bg-white p-5 shadow-sm dark:border-violet-500/20 dark:bg-[#181520] sm:p-8">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">
                  Dossier exécutif personnalisé
                </p>
                <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
                  Synthèse · {selectedSector.label}
                </h2>
                <p className="mt-2 text-sm text-[#4b5563] dark:text-[#9ca3af]">
                  Score de résilience :{" "}
                  <strong className="text-violet-700 dark:text-violet-300">
                    {resilienceScore}/100
                  </strong>{" "}
                  · {status}
                </p>
              </div>
              <div className="diagnostic-print-hidden flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={printReport}
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-xs font-bold transition hover:border-violet-400 dark:border-white/10"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  Exporter en PDF
                </button>
                <button
                  type="button"
                  onClick={copyReport}
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-xs font-bold transition hover:border-violet-400 dark:border-white/10"
                >
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Copier la synthèse
                </button>
              </div>
            </div>

            {copyStatus && (
              <p
                role="status"
                className="diagnostic-print-hidden mt-3 text-xs font-semibold text-violet-700 dark:text-violet-300"
              >
                {copyStatus}
              </p>
            )}

            <div className="mt-7 grid gap-4 lg:grid-cols-2">
              <article className="rounded-xl border border-gray-200 p-4 dark:border-white/10">
                <h3 className="flex items-center gap-2 text-sm font-bold">
                  <ShieldCheck className="h-4 w-4 text-violet-600 dark:text-violet-300" />
                  Enjeu critique
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4b5563] dark:text-[#c4c0cc]">
                  {selectedSector.priority}
                </p>
              </article>
              <article className="rounded-xl border border-gray-200 p-4 dark:border-white/10">
                <h3 className="flex items-center gap-2 text-sm font-bold">
                  <Layers3 className="h-4 w-4 text-violet-600 dark:text-violet-300" />
                  Architecture cible recommandée
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4b5563] dark:text-[#c4c0cc]">
                  {selectedSector.architecture}
                </p>
              </article>
            </div>

            <div className="mt-7">
              <h3 className="text-sm font-bold">Feuille de route</h3>
              <div className="mt-3 grid gap-3 md:grid-cols-3">
                {[
                  ["Semaine 1", "Cadrage & Sécurisation"],
                  ["Mois 1", "Pilote & RAG Souverain"],
                  ["Trimestre 1", "Industrialisation & Gouvernance"],
                ].map(([period, phase]) => (
                  <div
                    key={period}
                    className="rounded-xl border border-gray-200 p-4 dark:border-white/10"
                  >
                    <p className="text-[10px] font-black uppercase tracking-wider text-violet-700 dark:text-violet-300">
                      {period}
                    </p>
                    <p className="mt-1 text-sm font-bold">{phase}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 border-t border-gray-200 pt-5 dark:border-white/10">
              <h3 className="mb-3 text-sm font-bold">Stack proposée</h3>
              <div className="grid gap-2 sm:grid-cols-2">
                {blueprint.map((layer) => (
                  <p
                    key={layer.label}
                    className="rounded-lg bg-gray-50 px-3 py-2 text-xs text-[#4b5563] dark:bg-white/[0.03] dark:text-[#c4c0cc]"
                  >
                    <strong className="text-[#111827] dark:text-white">
                      {layer.label} :
                    </strong>{" "}
                    {layer.value}
                  </p>
                ))}
              </div>
            </div>

            <div className="diagnostic-print-hidden mt-7 flex flex-col gap-3 border-t border-gray-200 pt-5 dark:border-white/10 sm:flex-row">
              <Link
                href={contactHref}
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#d946ef] px-5 py-3 text-sm font-bold text-white shadow-[0_8px_24px_rgba(168,85,247,0.24)] transition hover:brightness-110"
              >
                Discuter de ce rapport (15 min)
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={printReport}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold transition hover:border-violet-400 dark:border-white/10"
              >
                <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                Exporter en PDF
              </button>
            </div>
          </div>
        </section>
        <PrintableExecutiveReport
          sector={selectedSector.label}
          infra={infraLabel}
          score={resilienceScore}
          statusLabel={status}
          shadowRisk={shadowExposure}
          insight={selectedSector}
          stack={printableStack}
          roadmap={EXECUTIVE_ROADMAP}
          radarScores={radarScores}
        />
        </>
      )}
    </div>
  );
}

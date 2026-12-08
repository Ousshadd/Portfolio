"use client";

import { Fragment, useState, type DragEvent, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Database,
  Gauge,
  Layers3,
  Lightbulb,
  Network,
  RotateCcw,
  Server,
  Shield,
  ShieldCheck,
  X,
  Zap,
} from "lucide-react";

type Language = "FR" | "EN";
type MissionId = 1 | 2 | 3;
type BrickCategory = "security" | "ai" | "storage";
type LocalizedText = Record<Language, string>;

interface TechBrick {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  category: BrickCategory;
  latencyMs: number;
  monthlyCost: number;
  onPremise: boolean;
  badge: LocalizedText;
  icon: string;
}

interface Mission {
  id: MissionId;
  label: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  stages: [LocalizedText, LocalizedText, LocalizedText];
  validBricksByStage: [string[], string[], string[]];
  maxLatencyMs: number;
  maxMonthlyCost: number;
  requiresOnPremise: boolean;
  sovereigntyLabel: LocalizedText;
  hint: LocalizedText;
  lesson: LocalizedText;
}

const bricks: TechBrick[] = [
  {
    id: "nginx-tls",
    title: { FR: "Nginx + TLS & Réseau Isolé", EN: "Nginx + TLS & Isolated Network" },
    description: {
      FR: "Chiffre les échanges et isole les microservices internes.",
      EN: "Encrypts traffic and isolates internal microservices.",
    },
    category: "security",
    latencyMs: 25,
    monthlyCost: 15,
    onPremise: true,
    badge: { FR: "ON-PREM", EN: "ON-PREM" },
    icon: "🛡️",
  },
  {
    id: "api-public",
    title: { FR: "API Publique sans TLS", EN: "Public API without TLS" },
    description: {
      FR: "Expose le backend en HTTP non chiffré.",
      EN: "Exposes the backend over unencrypted HTTP.",
    },
    category: "security",
    latencyMs: 10,
    monthlyCost: 0,
    onPremise: true,
    badge: { FR: "RISQUÉ", EN: "RISKY" },
    icon: "🔒",
  },
  {
    id: "gateway-auth",
    title: { FR: "API Gateway + Authentification", EN: "API Gateway + Authentication" },
    description: {
      FR: "Contrôle les accès et centralise les politiques API.",
      EN: "Controls access and centralizes API policies.",
    },
    category: "security",
    latencyMs: 20,
    monthlyCost: 15,
    onPremise: true,
    badge: { FR: "ON-PREM", EN: "ON-PREM" },
    icon: "🔑",
  },
  {
    id: "waf-edge",
    title: { FR: "WAF & Protection DDoS", EN: "WAF & DDoS Protection" },
    description: {
      FR: "Filtre le trafic malveillant avant l'application.",
      EN: "Filters malicious traffic before it reaches the app.",
    },
    category: "security",
    latencyMs: 20,
    monthlyCost: 35,
    onPremise: false,
    badge: { FR: "CLOUD", EN: "CLOUD" },
    icon: "🧱",
  },
  {
    id: "ollama-3b",
    title: { FR: "Ollama 3B Quantifié (CPU)", EN: "Quantized Ollama 3B (CPU)" },
    description: {
      FR: "Modèle compact conçu pour tourner rapidement sur CPU standard.",
      EN: "Compact model designed to run efficiently on standard CPUs.",
    },
    category: "ai",
    latencyMs: 340,
    monthlyCost: 30,
    onPremise: true,
    badge: { FR: "ON-PREM", EN: "ON-PREM" },
    icon: "🧠",
  },
  {
    id: "llm-7b",
    title: { FR: "LLM 7B Quantifié (CPU)", EN: "Quantized LLM 7B (CPU)" },
    description: {
      FR: "Modèle local plus lourd, avec davantage de qualité et de latence.",
      EN: "Larger local model, with more capability and latency.",
    },
    category: "ai",
    latencyMs: 425,
    monthlyCost: 60,
    onPremise: true,
    badge: { FR: "ON-PREM", EN: "ON-PREM" },
    icon: "⚙️",
  },
  {
    id: "api-llm-cloud",
    title: { FR: "API LLM Cloud Publique", EN: "Public Cloud LLM API" },
    description: {
      FR: "Envoie les données vers un fournisseur cloud externe.",
      EN: "Sends data to an external cloud provider.",
    },
    category: "ai",
    latencyMs: 380,
    monthlyCost: 130,
    onPremise: false,
    badge: { FR: "CLOUD", EN: "CLOUD" },
    icon: "☁️",
  },
  {
    id: "llm-70b",
    title: { FR: "LLM 70B Brut sur CPU", EN: "Unquantized 70B LLM on CPU" },
    description: {
      FR: "Modèle massif non quantifié, inadapté à un serveur sans GPU.",
      EN: "Massive unquantized model, unsuitable for a server without a GPU.",
    },
    category: "ai",
    latencyMs: 42000,
    monthlyCost: 50,
    onPremise: true,
    badge: { FR: "CPU • LENT", EN: "CPU • SLOW" },
    icon: "🦖",
  },
  {
    id: "redis-cache",
    title: { FR: "Redis Cache Distribué", EN: "Distributed Redis Cache" },
    description: {
      FR: "Absorbe les pics de trafic et accélère les lectures répétées.",
      EN: "Absorbs traffic spikes and speeds up repeated reads.",
    },
    category: "storage",
    latencyMs: 5,
    monthlyCost: 45,
    onPremise: false,
    badge: { FR: "HYBRIDE", EN: "HYBRID" },
    icon: "⚡",
  },
  {
    id: "k8s-autoscale",
    title: { FR: "Kubernetes Autoscaling", EN: "Kubernetes Autoscaling" },
    description: {
      FR: "Adapte automatiquement la capacité à la charge.",
      EN: "Automatically scales capacity with demand.",
    },
    category: "storage",
    latencyMs: 50,
    monthlyCost: 200,
    onPremise: false,
    badge: { FR: "CLOUD", EN: "CLOUD" },
    icon: "☸️",
  },
  {
    id: "postgres-encrypted",
    title: { FR: "PostgreSQL Chiffré On-Premise", EN: "Encrypted On-Prem PostgreSQL" },
    description: {
      FR: "Stocke les données localement avec chiffrement au repos.",
      EN: "Stores data locally with encryption at rest.",
    },
    category: "storage",
    latencyMs: 50,
    monthlyCost: 20,
    onPremise: true,
    badge: { FR: "ON-PREM", EN: "ON-PREM" },
    icon: "🗄️",
  },
  {
    id: "vault-backup",
    title: { FR: "Coffre Chiffré & Sauvegardes", EN: "Encrypted Vault & Backups" },
    description: {
      FR: "Protège les secrets et permet une restauration vérifiable.",
      EN: "Protects secrets and enables verifiable recovery.",
    },
    category: "storage",
    latencyMs: 60,
    monthlyCost: 25,
    onPremise: true,
    badge: { FR: "ON-PREM", EN: "ON-PREM" },
    icon: "🔐",
  },
  {
    id: "audit-log",
    title: { FR: "Journal d'Audit Immuable", EN: "Immutable Audit Log" },
    description: {
      FR: "Trace les décisions de l'agent et les actions sensibles.",
      EN: "Tracks agent decisions and sensitive actions.",
    },
    category: "storage",
    latencyMs: 40,
    monthlyCost: 20,
    onPremise: true,
    badge: { FR: "ON-PREM", EN: "ON-PREM" },
    icon: "📜",
  },
  {
    id: "managed-postgres",
    title: { FR: "Base PostgreSQL Managée", EN: "Managed PostgreSQL" },
    description: {
      FR: "Base haute disponibilité opérée dans le cloud.",
      EN: "Highly available database operated in the cloud.",
    },
    category: "storage",
    latencyMs: 30,
    monthlyCost: 90,
    onPremise: false,
    badge: { FR: "CLOUD", EN: "CLOUD" },
    icon: "🗃️",
  },
];

const missions: Mission[] = [
  {
    id: 1,
    label: { FR: "M1  IA Médicale", EN: "M1  Medical AI" },
    title: {
      FR: "Mission 1 : IA Médicale Souveraine (Sans GPU)",
      EN: "Mission 1: Sovereign Medical AI (No GPU)",
    },
    description: {
      FR: "Une clinique souhaite structurer automatiquement ses dossiers patients par dictée vocale sur un serveur interne sans carte graphique (CPU uniquement). Confidentialité absolue exigée : zéro donnée vers le cloud.",
      EN: "A clinic wants to structure patient records from voice dictation on an internal server without a graphics card (CPU only). Absolute confidentiality is required: no data may leave for the cloud.",
    },
    stages: [
      { FR: "ÉTAPE 1 · ENTRÉE & SÉCURITÉ", EN: "STEP 1 · ENTRY & SECURITY" },
      { FR: "ÉTAPE 2 · CŒUR TRAITEMENT / IA", EN: "STEP 2 · PROCESSING / AI" },
      { FR: "ÉTAPE 3 · STOCKAGE & RÉSILIENCE", EN: "STEP 3 · STORAGE & RESILIENCE" },
    ],
    validBricksByStage: [
      ["nginx-tls"],
      ["ollama-3b", "llm-7b"],
      ["postgres-encrypted", "vault-backup"],
    ],
    maxLatencyMs: 500,
    maxMonthlyCost: 100,
    requiresOnPremise: true,
    sovereigntyLabel: { FR: "100% On-Premise", EN: "100% On-Premise" },
    hint: {
      FR: "Commencez par chiffrer et isoler le trafic, choisissez ensuite un modèle quantifié compatible CPU, puis protégez les dossiers avec un stockage local chiffré.",
      EN: "Start by encrypting and isolating traffic, choose a CPU-friendly quantized model, then protect records with encrypted local storage.",
    },
    lesson: {
      FR: "Un modèle plus grand n'est pas toujours meilleur : mesurez la latence, le coût et la confidentialité ensemble.",
      EN: "A larger model is not always better: evaluate latency, cost, and privacy together.",
    },
  },
  {
    id: 2,
    label: { FR: "M2  Black Friday", EN: "M2  Black Friday" },
    title: {
      FR: "Mission 2 : Tenir le pic Black Friday",
      EN: "Mission 2: Survive the Black Friday Peak",
    },
    description: {
      FR: "Une boutique en ligne doit absorber un pic de trafic multiplié par vingt, garder un parcours rapide et éviter une panne pendant les ventes.",
      EN: "An online store must absorb a twenty-fold traffic spike, keep the customer journey fast, and avoid downtime during sales.",
    },
    stages: [
      { FR: "ÉTAPE 1 · PROTECTION DU TRAFIC", EN: "STEP 1 · TRAFFIC PROTECTION" },
      { FR: "ÉTAPE 2 · CACHE & PERFORMANCE", EN: "STEP 2 · CACHE & PERFORMANCE" },
      { FR: "ÉTAPE 3 · SCALING & DONNÉES", EN: "STEP 3 · SCALING & DATA" },
    ],
    validBricksByStage: [
      ["waf-edge", "gateway-auth"],
      ["redis-cache"],
      ["k8s-autoscale", "managed-postgres"],
    ],
    maxLatencyMs: 200,
    maxMonthlyCost: 400,
    requiresOnPremise: false,
    sovereigntyLabel: { FR: "Cloud Hybride", EN: "Hybrid Cloud" },
    hint: {
      FR: "Protégez d'abord le point d'entrée, servez les lectures répétées depuis un cache, puis adaptez la capacité à la demande.",
      EN: "Protect the entry point, serve repeated reads from a cache, then scale capacity with demand.",
    },
    lesson: {
      FR: "Un cache réduit la latence et la pression sur les bases pendant les pics de trafic.",
      EN: "A cache reduces latency and database pressure during traffic spikes.",
    },
  },
  {
    id: 3,
    label: { FR: "M3  Agent Auditable", EN: "M3  Auditable Agent" },
    title: {
      FR: "Mission 3 : Agent IA Auditable",
      EN: "Mission 3: Auditable AI Agent",
    },
    description: {
      FR: "Un agent IA assiste les équipes dans le traitement de demandes sensibles. Chaque accès, décision et action doit rester traçable et hébergé dans l'environnement maîtrisé.",
      EN: "An AI agent assists teams with sensitive requests. Every access, decision, and action must remain traceable and within a controlled environment.",
    },
    stages: [
      { FR: "ÉTAPE 1 · IDENTITÉ & ACCÈS", EN: "STEP 1 · IDENTITY & ACCESS" },
      { FR: "ÉTAPE 2 · AGENT IA LOCAL", EN: "STEP 2 · LOCAL AI AGENT" },
      { FR: "ÉTAPE 3 · PISTE D'AUDIT", EN: "STEP 3 · AUDIT TRAIL" },
    ],
    validBricksByStage: [
      ["gateway-auth"],
      ["ollama-3b", "llm-7b"],
      ["audit-log", "vault-backup"],
    ],
    maxLatencyMs: 700,
    maxMonthlyCost: 300,
    requiresOnPremise: true,
    sovereigntyLabel: { FR: "Traçabilité complète", EN: "Full auditability" },
    hint: {
      FR: "Associez une identité vérifiée à chaque requête, gardez le modèle en local et consignez les actions dans un journal immuable.",
      EN: "Bind every request to a verified identity, keep the model local, and record actions in an immutable log.",
    },
    lesson: {
      FR: "La traçabilité doit couvrir l'identité, les décisions du modèle et les actions exécutées.",
      EN: "Auditability must cover identity, model decisions, and executed actions.",
    },
  },
];

const categories: { id: BrickCategory | "all"; label: LocalizedText }[] = [
  { id: "all", label: { FR: "Toutes", EN: "All" } },
  { id: "security", label: { FR: "Entrée & Sécurité", EN: "Entry & Security" } },
  { id: "ai", label: { FR: "Cœur Traitement / IA", EN: "Processing / AI" } },
  { id: "storage", label: { FR: "Stockage & Résilience", EN: "Storage & Resilience" } },
];

function formatLatency(latencyMs: number) {
  return latencyMs >= 1000
    ? `${(latencyMs / 1000).toLocaleString("fr-FR")}s`
    : `${latencyMs} ms`;
}

export default function TechArenaSimulator({
  lang,
  onClose,
}: {
  lang: Language;
  onClose: () => void;
}) {
  const isFr = lang === "FR";
  const [missionId, setMissionId] = useState<MissionId>(1);
  const [selectedCategory, setSelectedCategory] = useState<
    BrickCategory | "all"
  >("all");
  const [selectedBrickId, setSelectedBrickId] = useState<string | null>(null);
  const [slots, setSlots] = useState<(string | null)[]>([null, null, null]);
  const [attempts, setAttempts] = useState(0);
  const [hintVisible, setHintVisible] = useState(false);
  const [result, setResult] = useState<"success" | "failure" | null>(null);
  const [completedMissions, setCompletedMissions] = useState<MissionId[]>([]);
  const [lessonBookOpen, setLessonBookOpen] = useState(false);

  const mission = missions.find((item) => item.id === missionId) ?? missions[0];
  const placedBricks = slots.map((id) => bricks.find((brick) => brick.id === id) ?? null);
  const activeBricks = placedBricks.filter((brick): brick is TechBrick => brick !== null);
  const totalLatency = activeBricks.reduce((total, brick) => total + brick.latencyMs, 0);
  const totalCost = activeBricks.reduce((total, brick) => total + brick.monthlyCost, 0);
  const isOnPremise = activeBricks.every((brick) => brick.onPremise);
  const allSlotsFilled = slots.every((id) => id !== null);
  const filteredBricks =
    selectedCategory === "all"
      ? bricks
      : bricks.filter((brick) => brick.category === selectedCategory);

  function resetMission() {
    setSlots([null, null, null]);
    setSelectedBrickId(null);
    setAttempts(0);
    setHintVisible(false);
    setResult(null);
  }

  function changeMission(nextMissionId: MissionId) {
    setMissionId(nextMissionId);
    setSelectedCategory("all");
    resetMission();
  }

  function placeBrick(brickId: string, slotIndex: number) {
    setSlots((current) =>
      current.map((slot, index) => (index === slotIndex ? brickId : slot)),
    );
    setSelectedBrickId(null);
    setResult(null);
  }

  function handleDrop(event: DragEvent<HTMLButtonElement>, slotIndex: number) {
    event.preventDefault();
    const brickId = event.dataTransfer.getData("text/plain");
    if (bricks.some((brick) => brick.id === brickId)) {
      placeBrick(brickId, slotIndex);
    }
  }

  function handleSlotClick(slotIndex: number) {
    if (selectedBrickId) {
      placeBrick(selectedBrickId, slotIndex);
      return;
    }
    if (slots[slotIndex]) {
      setSlots((current) =>
        current.map((slot, index) => (index === slotIndex ? null : slot)),
      );
      setResult(null);
    }
  }

  function simulate() {
    if (!allSlotsFilled) return;
    setAttempts((current) => current + 1);
    const correctStages = mission.validBricksByStage.every((validIds, index) =>
      validIds.includes(slots[index] ?? ""),
    );
    const withinLatency = totalLatency <= mission.maxLatencyMs;
    const withinBudget = totalCost <= mission.maxMonthlyCost;
    const sovereigntySatisfied =
      !mission.requiresOnPremise || isOnPremise;
    const isSuccessful =
      correctStages &&
      withinLatency &&
      withinBudget &&
      sovereigntySatisfied;

    setResult(isSuccessful ? "success" : "failure");
    if (isSuccessful) {
      setCompletedMissions((current) =>
        current.includes(mission.id) ? current : [...current, mission.id],
      );
    }
  }

  const categoryIcon = (category: BrickCategory) => {
    if (category === "security") return ShieldCheck;
    if (category === "ai") return Network;
    return Database;
  };

  return (
    <div className="fixed inset-0 z-[120] overflow-y-auto bg-[#0f0d15] text-white">
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#121019]/95 backdrop-blur-xl">
        <div className="mx-auto flex min-h-16 max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-sm font-black text-white shadow-lg shadow-violet-950/40">
              OH
            </div>
            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.16em] text-fuchsia-400">
                Tech Arena · Build &amp; Simulate
              </p>
              <p className="text-xs text-slate-400">
                Oussama Haddouche · Digital Solutions Architect &amp; AI
              </p>
            </div>
          </div>

          <nav
            aria-label={isFr ? "Missions du défi" : "Challenge missions"}
            className="order-3 flex w-full gap-2 overflow-x-auto pb-1 sm:order-none sm:w-auto sm:pb-0"
          >
            {missions.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={missionId === item.id}
                onClick={() => changeMission(item.id)}
                className={`shrink-0 rounded-full border px-3 py-2 text-[10px] font-bold transition ${
                  missionId === item.id
                    ? "border-fuchsia-500 bg-fuchsia-500/15 text-fuchsia-200 shadow-[0_0_16px_rgba(217,70,239,0.15)]"
                    : "border-white/[0.08] bg-[#201b2b] text-slate-400 hover:border-violet-400/50 hover:text-white"
                }`}
              >
                {item.label[lang]}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLessonBookOpen((open) => !open)}
              aria-expanded={lessonBookOpen}
              className="inline-flex items-center gap-2 rounded-xl border border-violet-500/20 bg-violet-500/10 px-3 py-2 text-[10px] font-bold text-violet-200 transition hover:bg-violet-500/20"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isFr ? "Carnet de Leçons" : "Lesson Notebook"}</span>
              <span className="font-mono">
                {completedMissions.length}/3
              </span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={isFr ? "Fermer le défi" : "Close challenge"}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-[#201b2b] text-slate-300 transition hover:border-fuchsia-500/50 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        {lessonBookOpen && (
          <div className="mx-auto max-w-[1440px] px-4 pb-4 sm:px-6">
            <div className="rounded-xl border border-violet-500/20 bg-[#1a1624] p-4">
              <h2 className="text-xs font-bold text-violet-200">
                {isFr ? "Leçons débloquées" : "Lessons unlocked"}
              </h2>
              {completedMissions.length ? (
                <ul className="mt-2 space-y-2 text-xs leading-relaxed text-slate-300">
                  {missions
                    .filter((item) => completedMissions.includes(item.id))
                    .map((item) => (
                      <li key={item.id} className="flex gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-fuchsia-400"
                          aria-hidden="true"
                        />
                        {item.lesson[lang]}
                      </li>
                    ))}
                </ul>
              ) : (
                <p className="mt-2 text-xs text-slate-400">
                  {isFr
                    ? "Validez une mission pour débloquer sa leçon."
                    : "Complete a mission to unlock its lesson."}
                </p>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-[1440px] space-y-5 px-4 py-5 sm:px-6 sm:py-6">
        <section className="rounded-2xl border border-white/[0.08] bg-[#181520] p-4 shadow-xl shadow-black/10 sm:p-5">
          <div className="flex flex-col justify-between gap-4 xl:flex-row">
            <div className="min-w-0 flex-1">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-[10px] font-black uppercase tracking-wide text-violet-200">
                  {isFr
                    ? `Mission ${mission.id} / 3`
                    : `Mission ${mission.id} / 3`}
                </span>
                <span className="rounded-full border border-white/[0.08] bg-[#211d2b] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  {isFr ? "ESSAIS" : "ATTEMPTS"} : {attempts}
                </span>
              </div>
              <h1 className="text-xl font-black tracking-tight sm:text-2xl">
                {mission.title[lang]}
              </h1>
              <p className="mt-2 max-w-4xl text-xs leading-relaxed text-slate-400 sm:text-sm">
                {mission.description[lang]}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-start gap-2 xl:justify-end">
              <button
                type="button"
                onClick={() => setHintVisible((visible) => !visible)}
                aria-expanded={hintVisible}
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#211d2b] px-3 py-2.5 text-[10px] font-bold text-slate-200 transition hover:border-violet-400/40"
              >
                <Lightbulb className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                {isFr ? "Indice d'Architecte" : "Architect Hint"}
              </button>
              <button
                type="button"
                onClick={resetMission}
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#211d2b] px-3 py-2.5 text-[10px] font-bold text-slate-200 transition hover:border-violet-400/40"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                {isFr ? "Réinitialiser" : "Reset"}
              </button>
            </div>
          </div>

          {hintVisible && (
            <div className="mt-4 flex gap-2 rounded-xl border border-amber-400/20 bg-amber-400/[0.06] p-3 text-xs leading-relaxed text-amber-100/90">
              <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
              <p>{mission.hint[lang]}</p>
            </div>
          )}

          <div className="mt-5 grid gap-3 md:grid-cols-3">
            <MetricCard
              icon={<Gauge className="h-3.5 w-3.5" aria-hidden="true" />}
              label={isFr ? "Latence estimée" : "Estimated latency"}
              value={`${formatLatency(totalLatency)}`}
              target={`≤ ${formatLatency(mission.maxLatencyMs)}`}
              progress={Math.min((totalLatency / mission.maxLatencyMs) * 100, 100)}
              status={
                allSlotsFilled
                  ? totalLatency <= mission.maxLatencyMs
                    ? isFr ? "Dans le SLA" : "Within SLA"
                    : isFr ? "SLA dépassé" : "SLA exceeded"
                  : isFr ? "En attente" : "Pending"
              }
              good={totalLatency <= mission.maxLatencyMs}
            />
            <MetricCard
              icon={<span aria-hidden="true">💶</span>}
              label={isFr ? "Budget mensuel" : "Monthly budget"}
              value={`${totalCost} €/m`}
              target={`≤ ${mission.maxMonthlyCost} €/mois`}
              progress={Math.min((totalCost / mission.maxMonthlyCost) * 100, 100)}
              status={
                allSlotsFilled
                  ? totalCost <= mission.maxMonthlyCost
                    ? isFr ? "Budget respecté" : "Within budget"
                    : isFr ? "Budget dépassé" : "Budget exceeded"
                  : isFr ? "En attente" : "Pending"
              }
              good={totalCost <= mission.maxMonthlyCost}
            />
            <div className="rounded-2xl border border-white/[0.06] bg-[#211d2b] p-4">
              <div className="flex items-center justify-between gap-2 text-[10px] font-bold text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                  {isFr ? "Souveraineté" : "Sovereignty"}
                </span>
                <span className="rounded-md bg-[#15121c] px-2 py-1 font-mono text-[9px] text-violet-200">
                  {mission.sovereigntyLabel[lang]}
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between gap-2">
                <strong className="text-xs font-bold">
                  {isFr ? "Assemblez 3 briques" : "Assemble 3 components"}
                </strong>
                <span className="rounded-lg bg-[#15121c] px-2 py-1 font-mono text-[10px] font-bold text-violet-200">
                  {activeBricks.length}/3
                </span>
              </div>
              <p className="mt-2 text-[10px] leading-relaxed text-slate-500">
                {mission.requiresOnPremise
                  ? isOnPremise
                    ? isFr ? "Toutes les briques restent en interne." : "All components remain on-premise."
                    : isFr ? "Une brique cloud compromet la souveraineté." : "A cloud component compromises sovereignty."
                  : isFr ? "Équilibrez performance et résilience." : "Balance performance and resilience."}
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-white/[0.08] bg-[#181520] p-4 sm:p-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="flex items-center gap-2 text-sm font-bold">
                <span className="h-2 w-2 rounded-full bg-fuchsia-500" />
                {isFr ? "Flux d'Architecture en Production" : "Production Architecture Flow"}
              </h2>
              <p className="mt-1 text-[10px] leading-relaxed text-slate-500 sm:text-xs">
                {isFr
                  ? "Glissez une brique depuis la palette vers une étape, ou cliquez pour sélectionner puis placer."
                  : "Drag a component from the palette to a stage, or click to select and then place it."}
              </p>
            </div>
            <button
              type="button"
              onClick={simulate}
              disabled={!allSlotsFilled}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500 px-4 py-3 text-[10px] font-black uppercase tracking-wide text-white shadow-lg shadow-fuchsia-950/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Zap className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              {isFr ? "Simuler en prod" : "Simulate in prod"}
            </button>
          </div>

          <div className="mt-5 grid items-center gap-2 lg:grid-cols-[96px_20px_minmax(0,1fr)_20px_minmax(0,1fr)_20px_minmax(0,1fr)_20px_96px]">
            <FlowEndpoint
              label={isFr ? "CLIENT" : "CLIENT"}
              description={isFr ? "Entrée" : "Input"}
              icon={<Server className="h-5 w-5" aria-hidden="true" />}
              start
            />
            <ArrowRight
              className="hidden h-4 w-4 text-violet-400/50 lg:block"
              aria-hidden="true"
            />
            {mission.stages.map((stage, index) => (
              <Fragment key={stage[lang]}>
                <button
                  type="button"
                  onClick={() => handleSlotClick(index)}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={(event) => handleDrop(event, index)}
                  aria-label={
                    placedBricks[index]
                      ? `${isFr ? "Remplacer ou retirer" : "Replace or remove"} ${stage[lang]}`
                      : `${isFr ? "Placer une brique dans" : "Place a component in"} ${stage[lang]}`
                  }
                  className={`group flex min-h-36 min-w-0 flex-1 flex-col rounded-2xl border border-dashed p-3 text-left transition sm:min-h-40 sm:p-4 ${
                    placedBricks[index]
                      ? "border-fuchsia-500/50 bg-fuchsia-500/[0.06]"
                      : selectedBrickId
                        ? "border-violet-400/60 bg-violet-500/[0.04] hover:bg-violet-500/[0.1]"
                        : "border-white/[0.12] bg-[#15121c]/70"
                  }`}
                >
                  <span className="font-mono text-[8px] font-bold tracking-wider text-slate-500 sm:text-[9px]">
                    {stage[lang]}
                  </span>
                  {placedBricks[index] ? (
                    <span className="my-auto flex flex-col items-center gap-1.5 text-center">
                      <span className="text-xl" aria-hidden="true">
                        {placedBricks[index]?.icon}
                      </span>
                      <span className="line-clamp-2 text-[10px] font-bold text-slate-100">
                        {placedBricks[index]?.title[lang]}
                      </span>
                      <span className="font-mono text-[9px] text-violet-300">
                        {formatLatency(placedBricks[index]?.latencyMs ?? 0)} ·{" "}
                        {placedBricks[index]?.monthlyCost} €/m
                      </span>
                      <span className="text-[8px] text-slate-500">
                        {isFr ? "Cliquer pour retirer" : "Click to remove"}
                      </span>
                    </span>
                  ) : (
                    <span className="my-auto flex flex-col items-center gap-2 text-center text-slate-600">
                      {selectedBrickId ? (
                        <Check className="h-5 w-5 text-fuchsia-400" aria-hidden="true" />
                      ) : (
                        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-dashed border-white/15 text-lg">
                          +
                        </span>
                      )}
                      <span className="text-[9px]">
                        {selectedBrickId
                          ? isFr ? "Cliquer pour placer" : "Click to place"
                          : isFr ? "Glisser ou cliquer une brique" : "Drop or click a component"}
                      </span>
                    </span>
                  )}
                </button>
                {index < mission.stages.length - 1 && (
                  <ArrowRight
                    className="hidden h-4 w-4 text-violet-400/50 lg:block"
                    aria-hidden="true"
                  />
                )}
              </Fragment>
            ))}
            <ArrowRight
              className="hidden h-4 w-4 text-violet-400/50 lg:block"
              aria-hidden="true"
            />
            <FlowEndpoint
              label="PROD"
              description={
                result === "success"
                  ? isFr ? "Validé" : "Validated"
                  : isFr ? "En attente" : "Pending"
              }
              icon={<Layers3 className="h-5 w-5" aria-hidden="true" />}
            />
          </div>
          {result && (
            <div
              role="status"
              className={`mt-4 flex items-start gap-2 rounded-xl border p-3 text-xs leading-relaxed ${
                result === "success"
                  ? "border-emerald-500/25 bg-emerald-500/[0.07] text-emerald-200"
                  : "border-rose-500/25 bg-rose-500/[0.07] text-rose-200"
              }`}
            >
              {result === "success" ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <Shield className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>
                {result === "success"
                  ? isFr
                    ? `Architecture validée : SLA respecté, budget maîtrisé et contraintes de la mission satisfaites. Leçon débloquée dans le carnet.`
                    : `Architecture validated: SLA met, budget controlled, and mission constraints satisfied. Lesson unlocked in the notebook.`
                  : isFr
                    ? `Architecture non conforme. Vérifiez les briques de chaque étape, la latence (≤ ${formatLatency(mission.maxLatencyMs)}), le budget (≤ ${mission.maxMonthlyCost} €/mois) et la souveraineté.`
                    : `Architecture does not meet the mission. Check each stage, latency (≤ ${formatLatency(mission.maxLatencyMs)}), budget (≤ €${mission.maxMonthlyCost}/month), and sovereignty.`}
              </span>
            </div>
          )}
        </section>

        <section className="grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
          <div className="rounded-2xl border border-white/[0.08] bg-[#181520] p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <span className="text-sm" aria-hidden="true">🧱</span>
              <div>
                <h2 className="text-sm font-bold">
                  {isFr ? "Palette de Briques Techniques" : "Technical Component Palette"}
                </h2>
                <p className="mt-1 text-[10px] leading-relaxed text-slate-500 sm:text-xs">
                  {isFr
                    ? "Analysez la latence, le coût mensuel et le rôle de chaque composant avant de l'assembler."
                    : "Review each component's latency, monthly cost, and role before assembling your architecture."}
                </p>
              </div>
            </div>

            <div className="mt-4 flex gap-1.5 overflow-x-auto pb-1">
              {categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={selectedCategory === category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`shrink-0 rounded-lg border px-2.5 py-1.5 text-[9px] font-semibold transition ${
                    selectedCategory === category.id
                      ? "border-transparent bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white"
                      : "border-white/[0.06] bg-[#211d2b] text-slate-400 hover:border-violet-400/40 hover:text-white"
                  }`}
                >
                  {category.label[lang]}
                </button>
              ))}
            </div>

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {filteredBricks.map((brick) => {
                const CategoryIcon = categoryIcon(brick.category);
                const isSelected = selectedBrickId === brick.id;
                return (
                  <button
                    key={brick.id}
                    type="button"
                    draggable
                    onDragStart={(event) => {
                      event.dataTransfer.setData("text/plain", brick.id);
                      event.dataTransfer.effectAllowed = "move";
                      setSelectedBrickId(brick.id);
                    }}
                    onClick={() =>
                      setSelectedBrickId((current) =>
                        current === brick.id ? null : brick.id,
                      )
                    }
                    aria-pressed={isSelected}
                    className={`min-w-0 rounded-xl border bg-[#211d2b] p-3 text-left transition ${
                      isSelected
                        ? "border-fuchsia-500/70 shadow-[0_0_18px_rgba(217,70,239,0.12)]"
                        : "border-white/[0.06] hover:border-violet-400/40"
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.06] bg-[#181520] text-base">
                        {brick.icon}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-start justify-between gap-2">
                          <span className="text-[10px] font-bold leading-snug text-slate-100">
                            {brick.title[lang]}
                          </span>
                          <span className="shrink-0 rounded-md bg-violet-500/15 px-1.5 py-1 text-[8px] font-black text-violet-300">
                            {brick.badge[lang]}
                          </span>
                        </span>
                        <span className="mt-1 flex items-center gap-1 text-[9px] text-slate-500">
                          <CategoryIcon className="h-3 w-3" aria-hidden="true" />
                          {categories.find((category) => category.id === brick.category)?.label[lang]}
                        </span>
                      </span>
                    </div>
                    <span className="mt-2 block min-h-9 rounded-lg border border-white/[0.04] bg-[#181520]/70 p-2 text-[9px] leading-relaxed text-slate-400">
                      {brick.description[lang]}
                    </span>
                    <span className="mt-2 flex items-center justify-between gap-2 font-mono text-[9px] text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Gauge className="h-3 w-3" aria-hidden="true" />
                        {formatLatency(brick.latencyMs)} · 💶 {brick.monthlyCost} €/m
                      </span>
                      <span className="inline-flex items-center gap-1 text-violet-300">
                        {isSelected
                          ? isFr ? "Sélectionnée" : "Selected"
                          : isFr ? "Glisser / Cliquer" : "Drag / Click"}
                        <ArrowDown className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <aside className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0c0a10]">
            <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#181520] px-4 py-3">
              <h2 className="flex items-center gap-2 text-[10px] font-bold tracking-wide text-slate-200">
                <span className="flex gap-1">
                  <span className="h-2 w-2 rounded-full bg-rose-500" />
                  <span className="h-2 w-2 rounded-full bg-amber-400" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {isFr ? "Console de Production" : "Production Console"}
              </h2>
              <span
                className={`rounded-md px-2 py-1 font-mono text-[8px] font-bold ${
                  result === "success"
                    ? "bg-emerald-500/15 text-emerald-300"
                    : result === "failure"
                      ? "bg-rose-500/15 text-rose-300"
                      : "bg-slate-700/40 text-slate-400"
                }`}
              >
                {result === "success"
                  ? "READY"
                  : result === "failure"
                    ? "REVIEW"
                    : "IDLE"}
              </span>
            </div>
            <div className="min-h-64 space-y-3 p-4 font-mono text-[10px] leading-relaxed sm:min-h-[25rem]">
              <p className="text-slate-500">
                [INIT]{" "}
                <span className="font-bold text-fuchsia-400">
                  {mission.title[lang]}
                </span>
              </p>
              <p className="text-slate-400">
                [SLA] Cibles → Latence ≤ {formatLatency(mission.maxLatencyMs)}{" "}
                | Budget ≤ {mission.maxMonthlyCost} €/m |{" "}
                {mission.sovereigntyLabel[lang]}
              </p>
              {activeBricks.map((brick, index) => (
                <p key={`${brick.id}-${index}`} className="text-cyan-300">
                  [STEP {index + 1}] {brick.title[lang]} ·{" "}
                  {formatLatency(brick.latencyMs)} · {brick.monthlyCost} €/m
                </p>
              ))}
              {result === "success" ? (
                <p className="text-emerald-300">
                  [SUCCESS] {isFr ? "Architecture déployée. Mission validée." : "Architecture deployed. Mission complete."}
                </p>
              ) : result === "failure" ? (
                <p className="text-rose-300">
                  [ERROR] {isFr ? "Contraintes de production non respectées." : "Production constraints not satisfied."}
                </p>
              ) : allSlotsFilled ? (
                <p className="text-amber-300">
                  [READY] {isFr ? "Cliquez sur SIMULER EN PROD pour tester l'architecture." : "Click SIMULATE IN PROD to test the architecture."}
                </p>
              ) : (
                <p className="text-slate-500">
                  [WAIT]{" "}
                  {isFr
                    ? "Assemblez les 3 étapes puis cliquez sur « SIMULER EN PROD »."
                    : "Assemble all 3 stages, then click “SIMULATE IN PROD”."}
                </p>
              )}
              <div className="mt-6 border-t border-white/[0.06] pt-3 text-slate-500">
                <p>
                  [METRICS] {formatLatency(totalLatency)} · {totalCost} €/m ·{" "}
                  {isOnPremise
                    ? isFr ? "On-Premise" : "On-Premise"
                    : isFr ? "Données Cloud" : "Cloud data"}
                </p>
                <p>
                  [STATUS] {activeBricks.length}/3{" "}
                  {isFr ? "composants assemblés" : "components assembled"}
                </p>
              </div>
            </div>
          </aside>
        </section>

        <div className="flex flex-col justify-between gap-3 border-t border-white/[0.06] pt-4 text-[9px] text-slate-600 sm:flex-row sm:items-center">
          <span>
            {isFr
              ? "Build & Simulate · Concevez, mesurez et validez une architecture."
              : "Build & Simulate · Design, measure, and validate an architecture."}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1 self-start text-slate-400 transition hover:text-white sm:self-auto"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {isFr ? "Retour aux services" : "Back to services"}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </main>
    </div>
  );
}

function MetricCard({
  icon,
  label,
  value,
  target,
  progress,
  status,
  good,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  target: string;
  progress: number;
  status: string;
  good: boolean;
}) {
  return (
    <div className="rounded-2xl border border-white/[0.06] bg-[#211d2b] p-4">
      <div className="flex items-center justify-between gap-2 text-[10px] font-bold text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          {icon}
          {label}
        </span>
        <span className="rounded-md bg-[#15121c] px-2 py-1 font-mono text-[9px] text-slate-500">
          {target}
        </span>
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <strong className="font-mono text-lg font-black tracking-tight text-white">
          {value}
        </strong>
        <span
          className={`rounded-lg px-2 py-1 text-[9px] font-bold ${
            progress === 0
              ? "bg-slate-700/30 text-slate-500"
              : good
                ? "bg-emerald-500/10 text-emerald-300"
                : "bg-rose-500/10 text-rose-300"
          }`}
        >
          {status}
        </span>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#111018]">
        <div
          className={`h-full rounded-full transition-all ${
            good ? "bg-gradient-to-r from-violet-500 to-fuchsia-500" : "bg-rose-500"
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

function FlowEndpoint({
  label,
  description,
  icon,
  start = false,
}: {
  label: string;
  description: string;
  icon: ReactNode;
  start?: boolean;
}) {
  return (
    <div className="flex min-h-24 flex-col items-center justify-center rounded-2xl border border-white/[0.06] bg-[#211d2b] p-3 text-center">
      <span
        className={`flex h-10 w-10 items-center justify-center rounded-xl ${
          start
            ? "bg-violet-500/15 text-violet-300"
            : "bg-emerald-500/15 text-emerald-300"
        }`}
      >
        {icon}
      </span>
      <strong className="mt-2 font-mono text-[10px] font-black">{label}</strong>
      <span className="mt-0.5 text-[9px] text-slate-500">{description}</span>
    </div>
  );
}

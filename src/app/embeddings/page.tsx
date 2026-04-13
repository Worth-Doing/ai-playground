"use client";

import { useState } from "react";
import { useModelsStore } from "@/lib/stores/models-store";
import { useHistoryStore } from "@/lib/stores/history-store";
import { ModelSelector } from "@/components/shared/model-selector";
import { PageHeader } from "@/components/layout/page-header";
import { generateEmbeddings, computeSimilarity } from "@/lib/api/client";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { CodeSnippet, embeddingSnippet, similaritySnippet } from "@/components/shared/code-snippet";
import { cn, truncateVector, formatLatency } from "@/lib/utils";
import {
  Binary,
  ArrowRight,
  Copy,
  Check,
  Zap,
  Hash,
  Clock,
  Coins,
  GitCompareArrows,
  BarChart3,
  AlertCircle,
  Code2,
} from "lucide-react";
import type { EmbeddingResponse, SimilarityResponse } from "@/types/embeddings";

type Tab = "generate" | "similarity";

// ── Vector Bar Visualization ──────────────────────────────────────────────────

function VectorBars({ values }: { values: number[] }) {
  const slice = values.slice(0, 50);
  const max = Math.max(...slice.map((v) => Math.abs(v)));

  return (
    <div className="flex items-end gap-px" style={{ height: 48 }}>
      {slice.map((v, i) => {
        const normalized = max > 0 ? v / max : 0;
        const height = Math.max(2, Math.abs(normalized) * 44);
        const hue = normalized >= 0 ? 200 + normalized * 60 : 0 + Math.abs(normalized) * 30;
        const saturation = 70 + Math.abs(normalized) * 30;
        const lightness = 40 + Math.abs(normalized) * 15;
        return (
          <div
            key={i}
            className="flex-1 rounded-sm transition-all"
            style={{
              height,
              backgroundColor: `hsl(${hue}, ${saturation}%, ${lightness}%)`,
              opacity: 0.6 + Math.abs(normalized) * 0.4,
            }}
            title={`[${i}]: ${v.toFixed(6)}`}
          />
        );
      })}
    </div>
  );
}

// ── Similarity Gauge ──────────────────────────────────────────────────────────

function SimilarityGauge({ score }: { score: number }) {
  const percentage = Math.round(score * 100);
  const circumference = 2 * Math.PI * 54;
  const strokeDashoffset = circumference - score * circumference;

  const color =
    score > 0.8
      ? "text-emerald-400"
      : score > 0.5
        ? "text-amber-400"
        : "text-red-400";

  const strokeColor =
    score > 0.8
      ? "#34d399"
      : score > 0.5
        ? "#fbbf24"
        : "#f87171";

  const glowColor =
    score > 0.8
      ? "rgba(52, 211, 153, 0.3)"
      : score > 0.5
        ? "rgba(251, 191, 36, 0.3)"
        : "rgba(248, 113, 113, 0.3)";

  const label =
    score > 0.9
      ? "Nearly Identical"
      : score > 0.8
        ? "Very Similar"
        : score > 0.6
          ? "Somewhat Similar"
          : score > 0.4
            ? "Loosely Related"
            : score > 0.2
              ? "Barely Related"
              : "Unrelated";

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        className="relative flex items-center justify-center"
        style={{ filter: `drop-shadow(0 0 12px ${glowColor})` }}
      >
        <svg width="140" height="140" viewBox="0 0 120 120">
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            className="text-accent"
          />
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke={strokeColor}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 60 60)"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className={cn("text-3xl font-bold tabular-nums", color)}>
            {percentage}%
          </span>
        </div>
      </div>

      <div className="text-center">
        <p className={cn("text-sm font-semibold", color)}>{label}</p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Cosine Similarity: {score.toFixed(6)}
        </p>
      </div>
    </div>
  );
}

// ── Stat Card ─────────────────────────────────────────────────────────────────

function StatCard({
  icon: Icon,
  label,
  value,
  sub,
}: {
  icon: typeof Zap;
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="rounded-lg border border-border bg-accent/30 px-4 py-3">
      <div className="flex items-center gap-2 text-muted-foreground">
        <Icon className="h-3.5 w-3.5" />
        <span className="text-[11px] font-medium uppercase tracking-wider">{label}</span>
      </div>
      <p className="mt-1 text-lg font-semibold text-foreground">{value}</p>
      {sub && <p className="text-[11px] text-muted-foreground">{sub}</p>}
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function EmbeddingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("generate");

  // Generate tab state
  const [genModel, setGenModel] = useState("");
  const [genInput, setGenInput] = useState("");
  const [genLoading, setGenLoading] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);
  const [genResult, setGenResult] = useState<EmbeddingResponse | null>(null);
  const [genCopied, setGenCopied] = useState(false);

  // Similarity tab state
  const [simModel, setSimModel] = useState("");
  const [simTextA, setSimTextA] = useState("");
  const [simTextB, setSimTextB] = useState("");
  const [simLoading, setSimLoading] = useState(false);
  const [simError, setSimError] = useState<string | null>(null);
  const [simResult, setSimResult] = useState<SimilarityResponse | null>(null);

  const [showCode, setShowCode] = useState(false);

  const addEntry = useHistoryStore((s) => s.addEntry);

  // ── Handlers ──────────────────────────────────────────────────────────────

  async function handleGenerate() {
    if (!genModel || !genInput.trim()) return;
    setGenLoading(true);
    setGenError(null);
    setGenResult(null);

    try {
      const result = await generateEmbeddings(genModel, genInput.trim());
      setGenResult(result);
      addEntry({
        type: "embedding",
        model: genModel,
        promptPreview: genInput.trim().slice(0, 100),
        latencyMs: result.latencyMs,
        success: true,
        request: { model: genModel, input: genInput.trim() },
        response: {
          dimensions: result.dimensions,
          usage: result.usage,
          latencyMs: result.latencyMs,
        },
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to generate embeddings";
      setGenError(message);
      addEntry({
        type: "embedding",
        model: genModel,
        promptPreview: genInput.trim().slice(0, 100),
        latencyMs: 0,
        success: false,
        error: message,
        request: { model: genModel, input: genInput.trim() },
        response: null,
      });
    } finally {
      setGenLoading(false);
    }
  }

  async function handleCompare() {
    if (!simModel || !simTextA.trim() || !simTextB.trim()) return;
    setSimLoading(true);
    setSimError(null);
    setSimResult(null);

    try {
      const result = await computeSimilarity(simModel, simTextA.trim(), simTextB.trim());
      setSimResult(result);
      addEntry({
        type: "similarity",
        model: simModel,
        promptPreview: `"${simTextA.trim().slice(0, 40)}" vs "${simTextB.trim().slice(0, 40)}"`,
        latencyMs: result.latencyMs,
        success: true,
        request: { model: simModel, textA: simTextA.trim(), textB: simTextB.trim() },
        response: {
          similarity: result.similarity,
          dimensions: result.dimensions,
          latencyMs: result.latencyMs,
        },
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to compute similarity";
      setSimError(message);
      addEntry({
        type: "similarity",
        model: simModel,
        promptPreview: `"${simTextA.trim().slice(0, 40)}" vs "${simTextB.trim().slice(0, 40)}"`,
        latencyMs: 0,
        success: false,
        error: message,
        request: { model: simModel, textA: simTextA.trim(), textB: simTextB.trim() },
        response: null,
      });
    } finally {
      setSimLoading(false);
    }
  }

  function handleCopyVector() {
    if (!genResult?.data[0]?.embedding) return;
    const text = JSON.stringify(genResult.data[0].embedding);
    navigator.clipboard.writeText(text).then(() => {
      setGenCopied(true);
      setTimeout(() => setGenCopied(false), 2000);
    });
  }

  // ── Tab Content ───────────────────────────────────────────────────────────

  const tabs: { key: Tab; label: string; icon: typeof Binary }[] = [
    { key: "generate", label: "Generate Embeddings", icon: Binary },
    { key: "similarity", label: "Similarity", icon: GitCompareArrows },
  ];

  return (
    <div className="flex h-screen flex-col">
      <PageHeader
        title="Embeddings Lab"
        description="Generate vector embeddings and compute semantic similarity"
      />

      <div className="flex-1 overflow-y-auto">
        {/* Tab Switcher */}
        <div className="border-b border-border px-8">
          <div className="flex gap-0">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={cn(
                  "relative flex items-center gap-2 px-5 py-3.5 text-sm font-medium transition-colors",
                  activeTab === tab.key
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
                {activeTab === tab.key && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="mx-auto w-full max-w-4xl px-8 py-8">
          {/* ── Generate Tab ──────────────────────────────────────────────── */}
          {activeTab === "generate" && (
            <div className="space-y-6">
              {/* Controls */}
              <div className="space-y-4 rounded-xl border border-border bg-card p-6">
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Embedding Model
                  </label>
                  <ModelSelector
                    value={genModel}
                    onChange={setGenModel}
                    filter={(m) => m.supportsEmbeddings}
                    placeholder="Select an embedding model..."
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Input Text
                  </label>
                  <textarea
                    value={genInput}
                    onChange={(e) => setGenInput(e.target.value)}
                    placeholder="Enter text to generate an embedding vector..."
                    rows={4}
                    className={cn(
                      "w-full resize-y rounded-md border border-border bg-background px-4 py-3 text-sm text-foreground",
                      "placeholder:text-muted-foreground",
                      "focus:outline-none focus:ring-2 focus:ring-ring"
                    )}
                  />
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={handleGenerate}
                    disabled={genLoading || !genModel || !genInput.trim()}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground",
                      "transition-colors hover:bg-primary/90",
                      "disabled:cursor-not-allowed disabled:opacity-50"
                    )}
                  >
                    {genLoading ? (
                      <>
                        <LoadingSpinner className="h-4 w-4" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Zap className="h-4 w-4" />
                        Generate
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => setShowCode((v) => !v)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-colors",
                      showCode
                        ? "bg-primary/15 text-primary"
                        : "bg-accent text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <Code2 className="h-4 w-4" />
                    {showCode ? "Hide Code" : "Show Code"}
                  </button>
                </div>

                {showCode && (
                  <CodeSnippet
                    title="Embedding API Request"
                    {...embeddingSnippet({ model: genModel || "openai/text-embedding-3-small", input: genInput || "Your text here..." })}
                    className="mt-4"
                  />
                )}
              </div>

              {/* Error */}
              {genError && (
                <div className="flex items-start gap-3 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  <p className="text-sm text-red-400">{genError}</p>
                </div>
              )}

              {/* Results */}
              {genResult && (
                <div className="space-y-4">
                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    <StatCard
                      icon={Hash}
                      label="Dimensions"
                      value={genResult.dimensions.toLocaleString()}
                    />
                    <StatCard
                      icon={Clock}
                      label="Latency"
                      value={formatLatency(genResult.latencyMs)}
                    />
                    <StatCard
                      icon={Coins}
                      label="Prompt Tokens"
                      value={genResult.usage.prompt_tokens.toLocaleString()}
                    />
                    <StatCard
                      icon={BarChart3}
                      label="Total Tokens"
                      value={genResult.usage.total_tokens.toLocaleString()}
                    />
                  </div>

                  {/* Vector Visualization */}
                  <div className="rounded-xl border border-border bg-card p-6">
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-foreground">
                        Vector Visualization
                      </h3>
                      <span className="text-xs text-muted-foreground">
                        First 50 of {genResult.dimensions.toLocaleString()} dimensions
                      </span>
                    </div>
                    <div className="rounded-lg bg-background/50 p-4">
                      <VectorBars values={genResult.data[0].embedding} />
                    </div>
                  </div>

                  {/* Vector Preview */}
                  <div className="rounded-xl border border-border bg-card p-6">
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-foreground">
                        Vector Preview
                      </h3>
                      <button
                        onClick={handleCopyVector}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                          genCopied
                            ? "bg-emerald-500/15 text-emerald-400"
                            : "bg-accent text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {genCopied ? (
                          <>
                            <Check className="h-3 w-3" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Copy Full Vector
                          </>
                        )}
                      </button>
                    </div>
                    <code className="block break-all rounded-lg bg-background/50 p-4 font-mono text-xs leading-relaxed text-muted-foreground">
                      {truncateVector(genResult.data[0].embedding)}
                    </code>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── Similarity Tab ────────────────────────────────────────────── */}
          {activeTab === "similarity" && (
            <div className="space-y-6">
              {/* Controls */}
              <div className="space-y-4 rounded-xl border border-border bg-card p-6">
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Embedding Model
                  </label>
                  <ModelSelector
                    value={simModel}
                    onChange={setSimModel}
                    filter={(m) => m.supportsEmbeddings}
                    placeholder="Select an embedding model..."
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Text A
                    </label>
                    <textarea
                      value={simTextA}
                      onChange={(e) => setSimTextA(e.target.value)}
                      placeholder="Enter first text..."
                      rows={4}
                      className={cn(
                        "w-full resize-y rounded-md border border-border bg-background px-4 py-3 text-sm text-foreground",
                        "placeholder:text-muted-foreground",
                        "focus:outline-none focus:ring-2 focus:ring-ring"
                      )}
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Text B
                    </label>
                    <textarea
                      value={simTextB}
                      onChange={(e) => setSimTextB(e.target.value)}
                      placeholder="Enter second text..."
                      rows={4}
                      className={cn(
                        "w-full resize-y rounded-md border border-border bg-background px-4 py-3 text-sm text-foreground",
                        "placeholder:text-muted-foreground",
                        "focus:outline-none focus:ring-2 focus:ring-ring"
                      )}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={handleCompare}
                    disabled={simLoading || !simModel || !simTextA.trim() || !simTextB.trim()}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground",
                      "transition-colors hover:bg-primary/90",
                      "disabled:cursor-not-allowed disabled:opacity-50"
                    )}
                  >
                    {simLoading ? (
                      <>
                        <LoadingSpinner className="h-4 w-4" />
                        Comparing...
                      </>
                    ) : (
                      <>
                        <ArrowRight className="h-4 w-4" />
                        Compare
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => setShowCode((v) => !v)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-colors",
                      showCode
                        ? "bg-primary/15 text-primary"
                        : "bg-accent text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <Code2 className="h-4 w-4" />
                    {showCode ? "Hide Code" : "Show Code"}
                  </button>
                </div>

                {showCode && (
                  <CodeSnippet
                    title="Similarity API Request"
                    {...similaritySnippet({ model: simModel || "openai/text-embedding-3-small", textA: simTextA || "First text here...", textB: simTextB || "Second text here..." })}
                    className="mt-4"
                  />
                )}
              </div>

              {/* Error */}
              {simError && (
                <div className="flex items-start gap-3 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  <p className="text-sm text-red-400">{simError}</p>
                </div>
              )}

              {/* Results */}
              {simResult && (
                <div className="space-y-4">
                  {/* Similarity Gauge */}
                  <div className="rounded-xl border border-border bg-card p-8">
                    <SimilarityGauge score={simResult.similarity} />
                  </div>

                  {/* Similarity Bar */}
                  <div className="rounded-xl border border-border bg-card p-6">
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-foreground">
                        Similarity Meter
                      </h3>
                      <span className="text-xs text-muted-foreground">
                        {(simResult.similarity * 100).toFixed(2)}%
                      </span>
                    </div>
                    <div className="h-4 w-full overflow-hidden rounded-full bg-accent">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all duration-1000 ease-out",
                          simResult.similarity > 0.8
                            ? "bg-emerald-500"
                            : simResult.similarity > 0.5
                              ? "bg-amber-500"
                              : "bg-red-500"
                        )}
                        style={{ width: `${Math.max(1, simResult.similarity * 100)}%` }}
                      />
                    </div>
                    <div className="mt-2 flex justify-between text-[10px] text-muted-foreground">
                      <span>0% Unrelated</span>
                      <span>50% Moderate</span>
                      <span>100% Identical</span>
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <StatCard
                      icon={Hash}
                      label="Dimensions"
                      value={simResult.dimensions.toLocaleString()}
                    />
                    <StatCard
                      icon={Clock}
                      label="Latency"
                      value={formatLatency(simResult.latencyMs)}
                    />
                    <StatCard
                      icon={Binary}
                      label="Model"
                      value={simResult.model.split("/").pop() || simResult.model}
                      sub={simResult.model.includes("/") ? simResult.model.split("/")[0] : undefined}
                    />
                  </div>

                  {/* Vector Visualizations */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-border bg-card p-5">
                      <h3 className="mb-3 text-sm font-semibold text-foreground">
                        Vector A
                      </h3>
                      <div className="rounded-lg bg-background/50 p-3">
                        <VectorBars values={simResult.embeddingA} />
                      </div>
                      <code className="mt-3 block break-all font-mono text-[10px] leading-relaxed text-muted-foreground">
                        {truncateVector(simResult.embeddingA)}
                      </code>
                    </div>
                    <div className="rounded-xl border border-border bg-card p-5">
                      <h3 className="mb-3 text-sm font-semibold text-foreground">
                        Vector B
                      </h3>
                      <div className="rounded-lg bg-background/50 p-3">
                        <VectorBars values={simResult.embeddingB} />
                      </div>
                      <code className="mt-3 block break-all font-mono text-[10px] leading-relaxed text-muted-foreground">
                        {truncateVector(simResult.embeddingB)}
                      </code>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

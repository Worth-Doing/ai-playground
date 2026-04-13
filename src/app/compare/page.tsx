"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useModelsStore } from "@/lib/stores/models-store";
import { useHistoryStore } from "@/lib/stores/history-store";
import { PageHeader } from "@/components/layout/page-header";
import { sendCompare } from "@/lib/api/client";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { CodeSnippet, compareSnippet } from "@/components/shared/code-snippet";
import { MarkdownRenderer } from "@/components/shared/markdown-renderer";
import { cn, formatLatency, formatCost } from "@/lib/utils";
import type { ChatMessage, CompareResult } from "@/types/chat";
import type { NormalizedModel } from "@/types/models";
import {
  Search,
  X,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Play,
  AlertCircle,
  Clock,
  Coins,
  Hash,
  Sparkles,
  Code2,
} from "lucide-react";

const MAX_MODELS = 6;
const MIN_MODELS = 2;

export default function ComparePage() {
  // ── Model selection state ──
  const { models } = useModelsStore();
  const { addEntry } = useHistoryStore();
  const [selectedModels, setSelectedModels] = useState<NormalizedModel[]>([]);
  const [modelSearch, setModelSearch] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // ── Prompt state ──
  const [systemPrompt, setSystemPrompt] = useState("");
  const [systemPromptOpen, setSystemPromptOpen] = useState(false);
  const [userPrompt, setUserPrompt] = useState("");

  // ── Parameter state ──
  const [temperature, setTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(1024);

  // ── Code snippet state ──
  const [showCode, setShowCode] = useState(false);

  // ── Results state ──
  const [results, setResults] = useState<CompareResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingModels, setLoadingModels] = useState<Set<string>>(new Set());

  // Chat-capable models only, filtered by search
  const chatModels = models.filter((m) => m.supportsChat);
  const filteredDropdownModels = chatModels.filter((m) => {
    if (!modelSearch) return true;
    const q = modelSearch.toLowerCase();
    return (
      m.id.toLowerCase().includes(q) ||
      m.name.toLowerCase().includes(q) ||
      m.provider.toLowerCase().includes(q)
    );
  });
  const availableModels = filteredDropdownModels.filter(
    (m) => !selectedModels.some((s) => s.id === m.id)
  );

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // ── Handlers ──
  const addModel = useCallback(
    (model: NormalizedModel) => {
      if (selectedModels.length >= MAX_MODELS) return;
      if (selectedModels.some((m) => m.id === model.id)) return;
      setSelectedModels((prev) => [...prev, model]);
      setModelSearch("");
      setDropdownOpen(false);
    },
    [selectedModels]
  );

  const removeModel = useCallback((modelId: string) => {
    setSelectedModels((prev) => prev.filter((m) => m.id !== modelId));
    setResults((prev) => prev.filter((r) => r.model !== modelId));
  }, []);

  const buildMessages = useCallback((): ChatMessage[] => {
    const messages: ChatMessage[] = [];
    if (systemPrompt.trim()) {
      messages.push({ role: "system", content: systemPrompt.trim() });
    }
    messages.push({ role: "user", content: userPrompt.trim() });
    return messages;
  }, [systemPrompt, userPrompt]);

  const canCompare =
    selectedModels.length >= MIN_MODELS && userPrompt.trim().length > 0;

  const handleCompare = useCallback(async () => {
    if (!canCompare) return;
    const messages = buildMessages();
    const modelIds = selectedModels.map((m) => m.id);

    setLoading(true);
    setLoadingModels(new Set(modelIds));
    setResults([]);

    try {
      const compareResults = await sendCompare({
        models: modelIds,
        messages,
        temperature,
        max_tokens: maxTokens,
      });

      setResults(compareResults);

      // Save to history
      const totalLatency = Math.max(...compareResults.map((r) => r.latencyMs));
      const allSucceeded = compareResults.every((r) => !r.error);
      addEntry({
        type: "compare",
        model: modelIds.join(", "),
        models: modelIds,
        promptPreview:
          userPrompt.trim().slice(0, 100) +
          (userPrompt.trim().length > 100 ? "..." : ""),
        latencyMs: totalLatency,
        success: allSucceeded,
        error: allSucceeded
          ? undefined
          : compareResults
              .filter((r) => r.error)
              .map((r) => `${r.model}: ${r.error}`)
              .join("; "),
        request: { models: modelIds, messages, temperature, max_tokens: maxTokens },
        response: compareResults,
      });
    } catch (err) {
      // Global failure: set error result for each model
      const errorMsg =
        err instanceof Error ? err.message : "Comparison failed";
      setResults(
        modelIds.map((id) => ({
          model: id,
          content: "",
          finishReason: "error",
          usage: null,
          latencyMs: 0,
          error: errorMsg,
        }))
      );
    } finally {
      setLoading(false);
      setLoadingModels(new Set());
    }
  }, [
    canCompare,
    buildMessages,
    selectedModels,
    temperature,
    maxTokens,
    userPrompt,
    addEntry,
  ]);

  const handleRegenSingle = useCallback(
    async (modelId: string) => {
      if (!userPrompt.trim()) return;
      const messages = buildMessages();

      setLoadingModels((prev) => new Set(prev).add(modelId));

      try {
        const compareResults = await sendCompare({
          models: [modelId],
          messages,
          temperature,
          max_tokens: maxTokens,
        });

        setResults((prev) => {
          const filtered = prev.filter((r) => r.model !== modelId);
          return [...filtered, ...compareResults];
        });
      } catch (err) {
        const errorMsg =
          err instanceof Error ? err.message : "Regeneration failed";
        setResults((prev) => {
          const filtered = prev.filter((r) => r.model !== modelId);
          return [
            ...filtered,
            {
              model: modelId,
              content: "",
              finishReason: "error",
              usage: null,
              latencyMs: 0,
              error: errorMsg,
            },
          ];
        });
      } finally {
        setLoadingModels((prev) => {
          const next = new Set(prev);
          next.delete(modelId);
          return next;
        });
      }
    },
    [buildMessages, temperature, maxTokens, userPrompt]
  );

  // ── Determine grid columns based on result count ──
  const gridCols =
    selectedModels.length <= 2
      ? "grid-cols-1 md:grid-cols-2"
      : selectedModels.length <= 4
        ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
        : "grid-cols-1 md:grid-cols-2 xl:grid-cols-3";

  return (
    <div className="flex h-screen flex-col">
      <PageHeader
        title="Compare Lab"
        description="Send one prompt to multiple models and compare results side by side"
      />

      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-7xl px-6 py-6 lg:px-8">
          {/* ── Configuration Section ── */}
          <div className="space-y-5 rounded-xl border border-border bg-card p-6">
            {/* Model Selection */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">
                Models{" "}
                <span className="text-muted-foreground">
                  ({selectedModels.length}/{MAX_MODELS})
                </span>
              </label>

              {/* Selected model chips */}
              {selectedModels.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {selectedModels.map((model) => (
                    <span
                      key={model.id}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-accent/60 px-3 py-1 text-xs font-medium text-foreground"
                    >
                      <span className="max-w-[200px] truncate">
                        {model.name}
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        {model.provider}
                      </span>
                      <button
                        onClick={() => removeModel(model.id)}
                        className="ml-0.5 rounded-full p-0.5 text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              {/* Model search dropdown */}
              {selectedModels.length < MAX_MODELS && (
                <div ref={dropdownRef} className="relative">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                      ref={searchInputRef}
                      type="text"
                      placeholder="Search and add models..."
                      value={modelSearch}
                      onChange={(e) => {
                        setModelSearch(e.target.value);
                        setDropdownOpen(true);
                      }}
                      onFocus={() => setDropdownOpen(true)}
                      className="w-full rounded-md border border-border bg-background py-2 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>

                  {dropdownOpen && (
                    <div className="absolute z-50 mt-1 max-h-64 w-full overflow-y-auto rounded-md border border-border bg-card shadow-xl">
                      {availableModels.length === 0 ? (
                        <div className="px-4 py-3 text-sm text-muted-foreground">
                          {chatModels.length === 0
                            ? "No models loaded yet"
                            : "No matching models found"}
                        </div>
                      ) : (
                        availableModels.slice(0, 50).map((model) => (
                          <button
                            key={model.id}
                            onClick={() => addModel(model)}
                            className="flex w-full items-center justify-between px-4 py-2.5 text-left transition-colors hover:bg-accent/50"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <span className="truncate text-sm font-medium text-foreground">
                                  {model.name}
                                </span>
                                {model.isFree && (
                                  <span className="shrink-0 rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-medium text-emerald-400">
                                    FREE
                                  </span>
                                )}
                              </div>
                              <p className="mt-0.5 truncate text-xs text-muted-foreground">
                                {model.provider} &middot; {model.id}
                              </p>
                            </div>
                            <span className="ml-3 shrink-0 text-[10px] text-muted-foreground">
                              {formatCost(model.pricing.prompt)}/M
                            </span>
                          </button>
                        ))
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* System Prompt (collapsible) */}
            <div className="space-y-2">
              <button
                onClick={() => setSystemPromptOpen(!systemPromptOpen)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {systemPromptOpen ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
                System Prompt
                <span className="text-xs text-muted-foreground">(optional)</span>
              </button>

              {systemPromptOpen && (
                <textarea
                  value={systemPrompt}
                  onChange={(e) => setSystemPrompt(e.target.value)}
                  placeholder="You are a helpful assistant..."
                  rows={3}
                  className="w-full resize-y rounded-md border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              )}
            </div>

            {/* User Prompt */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Prompt
              </label>
              <textarea
                value={userPrompt}
                onChange={(e) => setUserPrompt(e.target.value)}
                placeholder="Enter a prompt to send to all selected models..."
                rows={4}
                className="w-full resize-y rounded-md border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            {/* Parameters + Compare Button */}
            <div className="flex flex-wrap items-end gap-4">
              {/* Temperature */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">
                  Temperature
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min={0}
                    max={2}
                    step={0.1}
                    value={temperature}
                    onChange={(e) => setTemperature(parseFloat(e.target.value))}
                    className="h-1.5 w-28 cursor-pointer accent-primary"
                  />
                  <span className="w-8 text-right text-xs font-mono text-foreground">
                    {temperature.toFixed(1)}
                  </span>
                </div>
              </div>

              {/* Max Tokens */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">
                  Max Tokens
                </label>
                <input
                  type="number"
                  min={1}
                  max={128000}
                  step={256}
                  value={maxTokens}
                  onChange={(e) =>
                    setMaxTokens(
                      Math.max(1, parseInt(e.target.value, 10) || 1024)
                    )
                  }
                  className="w-28 rounded-md border border-border bg-background px-3 py-1.5 text-xs font-mono text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              {/* Spacer */}
              <div className="flex-1" />

              {/* Code toggle button */}
              <button
                type="button"
                onClick={() => setShowCode(!showCode)}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors border",
                  showCode
                    ? "bg-primary/10 text-primary border-primary/30"
                    : "border-border text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
              >
                <Code2 className="h-4 w-4" />
                Code
              </button>

              {/* Compare button */}
              <button
                onClick={handleCompare}
                disabled={!canCompare || loading}
                className={cn(
                  "inline-flex items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-medium transition-colors",
                  canCompare && !loading
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "cursor-not-allowed bg-primary/30 text-primary-foreground/50"
                )}
              >
                {loading ? (
                  <>
                    <LoadingSpinner className="h-4 w-4" />
                    Comparing...
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" />
                    Compare
                  </>
                )}
              </button>
            </div>

            {/* Validation hint */}
            {selectedModels.length < MIN_MODELS && (
              <p className="text-xs text-muted-foreground">
                Select at least {MIN_MODELS} models to compare.
              </p>
            )}
          </div>

          {/* ── Code Snippet Section ── */}
          {showCode && (
            <div className="px-8 pb-4">
              <CodeSnippet
                title="API Request"
                {...compareSnippet({
                  models: selectedModels.length > 0 ? selectedModels.map(m => m.id) : ["openai/gpt-4o-mini", "google/gemini-2.5-flash"],
                  prompt: userPrompt.trim() || "Your prompt here...",
                  temperature,
                })}
              />
            </div>
          )}

          {/* ── Results Section ── */}
          {(results.length > 0 || loading) && (
            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-foreground">
                  Results
                </h2>
                {results.length > 0 && !loading && (
                  <button
                    onClick={handleCompare}
                    disabled={!canCompare}
                    className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Regenerate All
                  </button>
                )}
              </div>

              <div className={cn("grid gap-4", gridCols)}>
                {selectedModels.map((model) => {
                  const result = results.find((r) => r.model === model.id);
                  const isLoading = loadingModels.has(model.id);

                  return (
                    <ResultCard
                      key={model.id}
                      model={model}
                      result={result}
                      isLoading={isLoading}
                      onRegenerate={() => handleRegenSingle(model.id)}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {/* Empty state */}
          {!loading && results.length === 0 && selectedModels.length >= MIN_MODELS && (
            <div className="mt-12 flex flex-col items-center justify-center gap-3 py-12 text-center">
              <Sparkles className="h-10 w-10 text-muted-foreground/40" />
              <p className="text-sm text-muted-foreground">
                Enter a prompt and click Compare to see results from all selected
                models.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Result Card Component ──

function ResultCard({
  model,
  result,
  isLoading,
  onRegenerate,
}: {
  model: NormalizedModel;
  result: CompareResult | undefined;
  isLoading: boolean;
  onRegenerate: () => void;
}) {
  const hasError = result?.error;
  const hasContent = result && !result.error && result.content;

  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden rounded-xl border bg-card transition-colors",
        hasError
          ? "border-red-500/30"
          : "border-border"
      )}
    >
      {/* Card Header */}
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-foreground">
            {model.name}
          </p>
          <p className="truncate text-[10px] text-muted-foreground">
            {model.provider}
          </p>
        </div>
        {result && !isLoading && (
          <button
            onClick={onRegenerate}
            className="ml-2 shrink-0 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            title="Regenerate this model"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Card Body */}
      <div className="flex-1 px-4 py-3">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="flex flex-col items-center gap-2">
              <LoadingSpinner className="h-6 w-6" />
              <span className="text-xs text-muted-foreground">
                Generating...
              </span>
            </div>
          </div>
        ) : hasError ? (
          <div className="flex items-start gap-2 rounded-lg bg-red-500/10 px-3 py-3">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
            <div className="min-w-0">
              <p className="text-xs font-medium text-red-400">Error</p>
              <p className="mt-0.5 text-xs text-red-400/80">{result.error}</p>
            </div>
          </div>
        ) : hasContent ? (
          <div className="max-h-96 overflow-y-auto px-4 py-3">
            <MarkdownRenderer content={result.content} />
          </div>
        ) : !result ? (
          <div className="flex items-center justify-center py-12">
            <span className="text-xs text-muted-foreground">
              Waiting for comparison...
            </span>
          </div>
        ) : (
          <div className="flex items-center justify-center py-12">
            <span className="text-xs text-muted-foreground">
              Empty response
            </span>
          </div>
        )}
      </div>

      {/* Stats Footer */}
      {result && !isLoading && !hasError && (
        <div className="flex items-center gap-3 border-t border-border px-4 py-2.5">
          <StatItem
            icon={Clock}
            label={formatLatency(result.latencyMs)}
            title="Latency"
          />
          {result.usage && (
            <>
              <StatItem
                icon={Hash}
                label={`${result.usage.total_tokens} tok`}
                title={`${result.usage.prompt_tokens} in / ${result.usage.completion_tokens} out`}
              />
              {result.usage.cost !== undefined && result.usage.cost !== null && (
                <StatItem
                  icon={Coins}
                  label={formatCost(result.usage.cost)}
                  title="Cost"
                />
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}

// ── Stat Item ──

function StatItem({
  icon: Icon,
  label,
  title,
}: {
  icon: typeof Clock;
  label: string;
  title: string;
}) {
  return (
    <div
      className="inline-flex items-center gap-1 text-[11px] text-muted-foreground"
      title={title}
    >
      <Icon className="h-3 w-3" />
      <span>{label}</span>
    </div>
  );
}

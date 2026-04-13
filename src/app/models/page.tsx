"use client";

import { useModelsStore } from "@/lib/stores/models-store";
import { PageHeader } from "@/components/layout/page-header";
import { ModelSelector } from "@/components/shared/model-selector";
import { LoadingScreen } from "@/components/shared/loading-spinner";
import { ErrorDisplay } from "@/components/shared/error-display";
import { formatNumber, formatCost } from "@/lib/utils";
import { cn } from "@/lib/utils";
import {
  Search,
  X,
  MessageSquare,
  Eye,
  Image as ImageIcon,
  Music,
  Brain,
  Binary,
  Gift,
  Filter,
} from "lucide-react";
import type { ModelCategory } from "@/types/models";
import type { NormalizedModel } from "@/types/models";

const categories: { value: ModelCategory; label: string; icon: typeof MessageSquare }[] = [
  { value: "all", label: "All", icon: Filter },
  { value: "chat", label: "Chat", icon: MessageSquare },
  { value: "vision", label: "Vision", icon: Eye },
  { value: "image", label: "Image Gen", icon: ImageIcon },
  { value: "audio", label: "Audio", icon: Music },
  { value: "reasoning", label: "Reasoning", icon: Brain },
  { value: "embedding", label: "Embedding", icon: Binary },
  { value: "free", label: "Free", icon: Gift },
];

function ModelDetailPanel({ model }: { model: NormalizedModel }) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-foreground">{model.name}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{model.id}</p>
      </div>

      {model.description && (
        <p className="text-sm leading-relaxed text-muted-foreground">
          {model.description}
        </p>
      )}

      <div className="space-y-3">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Specifications
        </h4>
        <div className="grid grid-cols-2 gap-2">
          <InfoItem label="Provider" value={model.provider} />
          <InfoItem label="Context Window" value={formatNumber(model.contextWindow)} />
          <InfoItem label="Max Output" value={formatNumber(model.maxOutput)} />
          <InfoItem label="Tokenizer" value={model.tokenizer || "N/A"} />
          <InfoItem label="Prompt Price" value={`${formatCost(model.pricing.prompt)}/M`} />
          <InfoItem label="Completion Price" value={`${formatCost(model.pricing.completion)}/M`} />
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Capabilities
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {model.supportsChat && <CapBadge label="Chat" active />}
          {model.supportsStreaming && <CapBadge label="Streaming" active />}
          {model.supportsVision && <CapBadge label="Vision" active />}
          {model.supportsImages && <CapBadge label="Image Gen" active />}
          {model.supportsAudio && <CapBadge label="Audio" active />}
          {model.supportsReasoning && <CapBadge label="Reasoning" active />}
          {model.supportsEmbeddings && <CapBadge label="Embeddings" active />}
          {model.isFree && <CapBadge label="Free" active />}
          {model.isModerated && <CapBadge label="Moderated" />}
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Modalities
        </h4>
        <div className="grid grid-cols-2 gap-2">
          <InfoItem label="Input" value={model.inputModalities.join(", ") || "text"} />
          <InfoItem label="Output" value={model.outputModalities.join(", ") || "text"} />
        </div>
      </div>

      {model.supportedParameters.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Supported Parameters
          </h4>
          <div className="flex flex-wrap gap-1">
            {model.supportedParameters.map((p) => (
              <span
                key={p}
                className="rounded bg-accent px-2 py-0.5 text-xs text-muted-foreground"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-accent/50 px-3 py-2">
      <p className="text-[10px] font-medium uppercase text-muted-foreground">{label}</p>
      <p className="mt-0.5 text-sm font-medium text-foreground">{value}</p>
    </div>
  );
}

function CapBadge({ label, active }: { label: string; active?: boolean }) {
  return (
    <span
      className={cn(
        "rounded-full px-2.5 py-0.5 text-xs font-medium",
        active
          ? "bg-primary/15 text-primary"
          : "bg-accent text-muted-foreground"
      )}
    >
      {label}
    </span>
  );
}

export default function ModelsPage() {
  const {
    loading,
    error,
    filters,
    selectedModel,
    setSearch,
    setCategory,
    setProvider,
    setSelectedModel,
    resetFilters,
    filteredModels,
    providers,
  } = useModelsStore();

  const models = filteredModels();
  const allProviders = providers();

  if (loading && models.length === 0) {
    return (
      <div>
        <PageHeader title="Model Explorer" description="Browse and discover AI models" />
        <LoadingScreen message="Loading models from OpenRouter..." />
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <PageHeader title="Model Explorer" description="Browse and discover AI models" />
        <div className="p-8">
          <ErrorDisplay message={error} />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col">
      <PageHeader
        title="Model Explorer"
        description={`${models.length} models found`}
      />

      <div className="flex flex-1 overflow-hidden">
        {/* Left: filters + list */}
        <div className="flex w-full flex-col overflow-hidden lg:w-2/3">
          {/* Search + Filters */}
          <div className="space-y-3 border-b border-border px-6 py-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search models by name, provider, or description..."
                value={filters.search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-md border border-border bg-background py-2 pl-10 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              {filters.search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setCategory(cat.value)}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                    filters.category === cat.value
                      ? "bg-primary text-primary-foreground"
                      : "bg-accent text-muted-foreground hover:text-foreground"
                  )}
                >
                  <cat.icon className="h-3 w-3" />
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <select
                value={filters.provider}
                onChange={(e) => setProvider(e.target.value)}
                className="rounded-md border border-border bg-background px-3 py-1.5 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="">All Providers</option>
                {allProviders.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>

              {(filters.search || filters.category !== "all" || filters.provider) && (
                <button
                  onClick={resetFilters}
                  className="text-xs text-muted-foreground hover:text-foreground"
                >
                  Reset filters
                </button>
              )}
            </div>
          </div>

          {/* Model List */}
          <div className="flex-1 overflow-y-auto">
            {models.map((model) => (
              <button
                key={model.id}
                onClick={() => setSelectedModel(model)}
                className={cn(
                  "flex w-full items-start gap-4 border-b border-border px-6 py-4 text-left transition-colors hover:bg-accent/50",
                  selectedModel?.id === model.id && "bg-accent/50"
                )}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-sm font-medium text-foreground">
                      {model.id}
                    </span>
                    {model.isFree && (
                      <span className="shrink-0 rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-medium text-emerald-400">
                        FREE
                      </span>
                    )}
                  </div>
                  <p className="mt-1 truncate text-xs text-muted-foreground">
                    {model.description || model.name}
                  </p>
                  <div className="mt-2 flex items-center gap-3 text-[10px] text-muted-foreground">
                    <span>ctx: {formatNumber(model.contextWindow)}</span>
                    <span>·</span>
                    <span>{formatCost(model.pricing.prompt)}/M in</span>
                    <span>·</span>
                    <span>{formatCost(model.pricing.completion)}/M out</span>
                  </div>
                </div>
                <div className="flex shrink-0 flex-wrap gap-1">
                  {model.supportsVision && (
                    <Eye className="h-3.5 w-3.5 text-blue-400" />
                  )}
                  {model.supportsImages && (
                    <ImageIcon className="h-3.5 w-3.5 text-rose-400" />
                  )}
                  {model.supportsReasoning && (
                    <Brain className="h-3.5 w-3.5 text-purple-400" />
                  )}
                  {model.supportsEmbeddings && (
                    <Binary className="h-3.5 w-3.5 text-amber-400" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right: detail panel */}
        <div className="hidden w-1/3 overflow-y-auto border-l border-border p-6 lg:block">
          {selectedModel ? (
            <ModelDetailPanel model={selectedModel} />
          ) : (
            <div className="flex h-full items-center justify-center">
              <p className="text-sm text-muted-foreground">
                Select a model to view details
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

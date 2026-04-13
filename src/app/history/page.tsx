"use client";

import { useState, useMemo, useEffect } from "react";
import {
  History,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronRight,
  Clock,
  MessageSquare,
  GitCompare,
  Binary,
  ImageIcon,
  Search,
  X,
} from "lucide-react";
import { useHistoryStore } from "@/lib/stores/history-store";
import { PageHeader } from "@/components/layout/page-header";
import { cn, formatLatency } from "@/lib/utils";
import type { RequestType } from "@/types/history";

const TYPE_FILTERS: { label: string; value: RequestType | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Chat", value: "chat" },
  { label: "Compare", value: "compare" },
  { label: "Embedding", value: "embedding" },
  { label: "Image", value: "image" },
];

const TYPE_CONFIG: Record<RequestType, { icon: typeof MessageSquare; color: string; bg: string }> = {
  chat: { icon: MessageSquare, color: "text-blue-400", bg: "bg-blue-500/10" },
  compare: { icon: GitCompare, color: "text-purple-400", bg: "bg-purple-500/10" },
  embedding: { icon: Binary, color: "text-amber-400", bg: "bg-amber-500/10" },
  similarity: { icon: Binary, color: "text-teal-400", bg: "bg-teal-500/10" },
  image: { icon: ImageIcon, color: "text-rose-400", bg: "bg-rose-500/10" },
};

function formatTimestamp(ts: number): string {
  const date = new Date(ts);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffHrs = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMin < 1) return "Just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHrs < 24) return `${diffHrs}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: date.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function HistoryPage() {
  const entries = useHistoryStore((s) => s.entries);
  const clearHistory = useHistoryStore((s) => s.clearHistory);
  const removeEntry = useHistoryStore((s) => s.removeEntry);
  const loadFromStorage = useHistoryStore((s) => s.loadFromStorage);

  const [filter, setFilter] = useState<RequestType | "all">("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  const filteredEntries = useMemo(() => {
    let result = entries;
    if (filter !== "all") {
      result = result.filter((e) => e.type === filter);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (e) =>
          e.promptPreview.toLowerCase().includes(q) ||
          e.model.toLowerCase().includes(q) ||
          e.type.toLowerCase().includes(q)
      );
    }
    return result;
  }, [entries, filter, searchQuery]);

  const handleClearAll = () => {
    clearHistory();
    setShowClearConfirm(false);
    setExpandedId(null);
  };

  const handleDelete = (id: string) => {
    removeEntry(id);
    if (expandedId === id) setExpandedId(null);
  };

  return (
    <div className="flex h-full flex-col">
      <PageHeader
        title="Request History"
        description="View, inspect, and manage all your past requests across all playground modes."
      >
        {entries.length > 0 && (
          <>
            {showClearConfirm ? (
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Clear all history?</span>
                <button
                  onClick={handleClearAll}
                  className="rounded-md bg-red-600 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-red-700"
                >
                  Confirm
                </button>
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className="rounded-md border border-border px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowClearConfirm(true)}
                className="flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-sm text-red-400 transition-colors hover:bg-red-500/10"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear All
              </button>
            )}
          </>
        )}
      </PageHeader>

      <div className="flex-1 overflow-hidden">
        {/* Toolbar: filters + search */}
        <div className="flex items-center justify-between border-b border-border px-8 py-3">
          <div className="flex items-center gap-1">
            {TYPE_FILTERS.map((tf) => (
              <button
                key={tf.value}
                onClick={() => setFilter(tf.value)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                  filter === tf.value
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
              >
                {tf.label}
                {tf.value === "all"
                  ? ` (${entries.length})`
                  : ` (${entries.filter((e) => e.type === tf.value).length})`}
              </button>
            ))}
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search history..."
              className="rounded-md border border-border bg-background py-1.5 pl-9 pr-8 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Entry list */}
        <div className="h-full overflow-y-auto pb-20">
          {filteredEntries.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-4 py-20 text-muted-foreground">
              <div className="rounded-2xl bg-card p-6">
                <History className="h-12 w-12 text-muted-foreground/50" />
              </div>
              <div className="text-center">
                <p className="text-lg font-medium text-foreground">
                  {entries.length === 0 ? "No history yet" : "No matching entries"}
                </p>
                <p className="mt-1 text-sm">
                  {entries.length === 0
                    ? "Your requests from Chat, Compare, Embeddings, and Image playgrounds will appear here."
                    : "Try adjusting your filter or search query."}
                </p>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {filteredEntries.map((entry) => {
                const config = TYPE_CONFIG[entry.type];
                const Icon = config.icon;
                const isExpanded = expandedId === entry.id;

                return (
                  <div key={entry.id} className="group">
                    {/* Entry row */}
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : entry.id)}
                      className="flex w-full items-center gap-4 px-8 py-3 text-left transition-colors hover:bg-accent/50"
                    >
                      {/* Expand icon */}
                      {isExpanded ? (
                        <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
                      ) : (
                        <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                      )}

                      {/* Type badge */}
                      <div
                        className={cn(
                          "flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
                          config.bg,
                          config.color
                        )}
                      >
                        <Icon className="h-3 w-3" />
                        {entry.type}
                      </div>

                      {/* Success/error indicator */}
                      {entry.success ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      ) : (
                        <XCircle className="h-4 w-4 shrink-0 text-red-400" />
                      )}

                      {/* Model */}
                      <span className="w-48 shrink-0 truncate text-sm font-medium text-foreground">
                        {entry.model}
                        {entry.models && entry.models.length > 1 && (
                          <span className="ml-1 text-muted-foreground">
                            +{entry.models.length - 1}
                          </span>
                        )}
                      </span>

                      {/* Prompt preview */}
                      <span className="min-w-0 flex-1 truncate text-sm text-muted-foreground">
                        {entry.promptPreview}
                      </span>

                      {/* Latency */}
                      <span className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {formatLatency(entry.latencyMs)}
                      </span>

                      {/* Timestamp */}
                      <span className="w-24 shrink-0 text-right text-xs text-muted-foreground">
                        {formatTimestamp(entry.timestamp)}
                      </span>

                      {/* Delete button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(entry.id);
                        }}
                        className="shrink-0 rounded p-1 text-muted-foreground opacity-0 transition-all hover:bg-red-500/10 hover:text-red-400 group-hover:opacity-100"
                        title="Delete entry"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </button>

                    {/* Expanded detail */}
                    {isExpanded && (
                      <div className="border-t border-border bg-card/50 px-8 py-4">
                        {/* Error message */}
                        {entry.error && (
                          <div className="mb-4 flex items-start gap-2 rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2.5 text-sm text-red-400">
                            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                            <span>{entry.error}</span>
                          </div>
                        )}

                        <div className="grid grid-cols-2 gap-6">
                          {/* Request */}
                          <div>
                            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                              Request
                            </h4>
                            <pre className="max-h-80 overflow-auto rounded-md border border-border bg-background p-3 text-xs text-foreground">
                              {JSON.stringify(entry.request, null, 2)}
                            </pre>
                          </div>

                          {/* Response */}
                          <div>
                            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                              Response
                            </h4>
                            <pre className="max-h-80 overflow-auto rounded-md border border-border bg-background p-3 text-xs text-foreground">
                              {JSON.stringify(entry.response, null, 2)}
                            </pre>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

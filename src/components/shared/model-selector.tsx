"use client";

import { useState, useMemo } from "react";
import { useModelsStore } from "@/lib/stores/models-store";
import { cn } from "@/lib/utils";
import { Check, ChevronsUpDown, Search } from "lucide-react";

interface ModelSelectorProps {
  value: string;
  onChange: (modelId: string) => void;
  filter?: (model: { id: string; supportsChat: boolean; supportsEmbeddings: boolean; supportsImages: boolean }) => boolean;
  placeholder?: string;
  className?: string;
}

export function ModelSelector({
  value,
  onChange,
  filter,
  placeholder = "Select a model...",
  className,
}: ModelSelectorProps) {
  const models = useModelsStore((s) => s.models);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    let list = filter ? models.filter(filter) : models;
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (m) =>
          m.id.toLowerCase().includes(q) ||
          m.name.toLowerCase().includes(q) ||
          m.provider.toLowerCase().includes(q)
      );
    }
    return list.slice(0, 100);
  }, [models, filter, search]);

  const selectedModel = models.find((m) => m.id === value);

  return (
    <div className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={cn(
          "flex w-full items-center justify-between rounded-md border border-border bg-background px-3 py-2 text-sm",
          "hover:bg-accent focus:outline-none focus:ring-2 focus:ring-ring",
          !value && "text-muted-foreground"
        )}
      >
        <span className="truncate">
          {selectedModel ? selectedModel.id : placeholder}
        </span>
        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 text-muted-foreground" />
      </button>

      {open && (
        <div className="absolute z-50 mt-1 w-full rounded-md border border-border bg-card shadow-lg">
          <div className="flex items-center border-b border-border px-3 py-2">
            <Search className="mr-2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search models..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              autoFocus
            />
          </div>
          <div className="max-h-64 overflow-y-auto p-1">
            {filtered.length === 0 ? (
              <p className="px-3 py-6 text-center text-sm text-muted-foreground">
                No models found.
              </p>
            ) : (
              filtered.map((model) => (
                <button
                  key={model.id}
                  type="button"
                  onClick={() => {
                    onChange(model.id);
                    setOpen(false);
                    setSearch("");
                  }}
                  className={cn(
                    "flex w-full items-center gap-2 rounded px-3 py-2 text-left text-sm transition-colors",
                    "hover:bg-accent",
                    model.id === value && "bg-accent"
                  )}
                >
                  <Check
                    className={cn(
                      "h-4 w-4 shrink-0",
                      model.id === value ? "text-primary" : "text-transparent"
                    )}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-medium text-foreground">
                      {model.id}
                    </div>
                    <div className="truncate text-xs text-muted-foreground">
                      {model.name} · ctx: {(model.contextWindow / 1000).toFixed(0)}K
                      {model.isFree ? " · Free" : ` · $${model.pricing.prompt}/M`}
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}

      {open && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => {
            setOpen(false);
            setSearch("");
          }}
        />
      )}
    </div>
  );
}

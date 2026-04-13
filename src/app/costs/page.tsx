"use client";

import { useState, useMemo, useEffect } from "react";
import {
  DollarSign,
  Hash,
  Zap,
  TrendingUp,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  BarChart3,
  PieChart,
  Calendar,
  Layers,
  Inbox,
} from "lucide-react";
import { useHistoryStore } from "@/lib/stores/history-store";
import { PageHeader } from "@/components/layout/page-header";
import { cn, formatCost } from "@/lib/utils";
import type { HistoryEntry } from "@/types/history";

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function extractCost(entry: HistoryEntry): number {
  const resp = entry.response as any;
  if (!resp) return 0;
  if (Array.isArray(resp)) {
    return resp.reduce((sum: number, r: any) => sum + (r?.usage?.cost || 0), 0);
  }
  return resp?.usage?.cost || resp?.cost || 0;
}

function extractTokens(entry: HistoryEntry): number {
  const resp = entry.response as any;
  if (!resp) return 0;
  if (Array.isArray(resp)) {
    return resp.reduce(
      (sum: number, r: any) => sum + (r?.usage?.total_tokens || 0),
      0
    );
  }
  return resp?.usage?.total_tokens || resp?.total_tokens || 0;
}

function extractProvider(model: string): string {
  if (model.includes("/")) return model.split("/")[0];
  if (model.startsWith("gpt-") || model.startsWith("o1") || model.startsWith("o3") || model.startsWith("o4"))
    return "openai";
  if (model.startsWith("claude-")) return "anthropic";
  if (model.startsWith("gemini")) return "google";
  if (model.startsWith("mistral") || model.startsWith("mixtral"))
    return "mistralai";
  if (model.startsWith("llama") || model.startsWith("meta-llama"))
    return "meta";
  if (model.startsWith("dall-e") || model.startsWith("gpt-image"))
    return "openai";
  return "other";
}

function formatDollars(n: number): string {
  if (n === 0) return "$0.00";
  if (n < 0.0001) return `$${n.toFixed(6)}`;
  if (n < 0.01) return `$${n.toFixed(4)}`;
  if (n < 1) return `$${n.toFixed(4)}`;
  return `$${n.toFixed(2)}`;
}

function formatTokenCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toLocaleString();
}

function formatDay(ts: number): string {
  return new Date(ts).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

function formatDayKey(ts: number): string {
  const d = new Date(ts);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/* ------------------------------------------------------------------ */
/*  Bar palette                                                        */
/* ------------------------------------------------------------------ */

const BAR_COLORS = [
  "from-blue-500 to-blue-600",
  "from-violet-500 to-violet-600",
  "from-emerald-500 to-emerald-600",
  "from-amber-500 to-amber-600",
  "from-rose-500 to-rose-600",
  "from-cyan-500 to-cyan-600",
  "from-pink-500 to-pink-600",
  "from-teal-500 to-teal-600",
  "from-orange-500 to-orange-600",
  "from-indigo-500 to-indigo-600",
];

const BAR_SOLID_COLORS = [
  "bg-blue-500",
  "bg-violet-500",
  "bg-emerald-500",
  "bg-amber-500",
  "bg-rose-500",
  "bg-cyan-500",
  "bg-pink-500",
  "bg-teal-500",
  "bg-orange-500",
  "bg-indigo-500",
];

const TYPE_COLORS: Record<string, string> = {
  chat: "bg-blue-500",
  compare: "bg-violet-500",
  embedding: "bg-amber-500",
  similarity: "bg-teal-500",
  image: "bg-rose-500",
};

const TYPE_GRADIENT: Record<string, string> = {
  chat: "from-blue-500 to-blue-600",
  compare: "from-violet-500 to-violet-600",
  embedding: "from-amber-500 to-amber-600",
  similarity: "from-teal-500 to-teal-600",
  image: "from-rose-500 to-rose-600",
};

/* ------------------------------------------------------------------ */
/*  Sort types for the model table                                     */
/* ------------------------------------------------------------------ */

type SortField =
  | "model"
  | "provider"
  | "requests"
  | "tokens"
  | "totalCost"
  | "avgCost";

interface ModelRow {
  model: string;
  provider: string;
  requests: number;
  tokens: number;
  totalCost: number;
  avgCost: number;
}

/* ------------------------------------------------------------------ */
/*  Section wrapper                                                    */
/* ------------------------------------------------------------------ */

function Section({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: typeof BarChart3;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-card/50 backdrop-blur-sm">
      <div className="flex items-center gap-2.5 border-b border-border px-6 py-4">
        <div className="rounded-lg bg-primary/10 p-1.5">
          <Icon className="h-4 w-4 text-primary" />
        </div>
        <h2 className="text-sm font-semibold tracking-wide text-foreground uppercase">
          {title}
        </h2>
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main page                                                          */
/* ------------------------------------------------------------------ */

export default function CostsPage() {
  const entries = useHistoryStore((s) => s.entries);
  const loadFromStorage = useHistoryStore((s) => s.loadFromStorage);

  const [sortField, setSortField] = useState<SortField>("totalCost");
  const [sortAsc, setSortAsc] = useState(false);

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  /* ---- Aggregate data ---- */

  const totalCost = useMemo(
    () => entries.reduce((s, e) => s + extractCost(e), 0),
    [entries]
  );

  const totalTokens = useMemo(
    () => entries.reduce((s, e) => s + extractTokens(e), 0),
    [entries]
  );

  const avgCost = entries.length > 0 ? totalCost / entries.length : 0;

  /* ---- Provider aggregation ---- */

  const providerData = useMemo(() => {
    const map: Record<string, { cost: number; count: number; tokens: number }> =
      {};
    entries.forEach((e) => {
      const prov = extractProvider(e.model);
      if (!map[prov]) map[prov] = { cost: 0, count: 0, tokens: 0 };
      map[prov].cost += extractCost(e);
      map[prov].count += 1;
      map[prov].tokens += extractTokens(e);
    });
    return Object.entries(map)
      .map(([provider, data]) => ({ provider, ...data }))
      .sort((a, b) => b.cost - a.cost);
  }, [entries]);

  const maxProviderCost = useMemo(
    () => Math.max(...providerData.map((d) => d.cost), 0.0001),
    [providerData]
  );

  /* ---- Model aggregation ---- */

  const modelRows: ModelRow[] = useMemo(() => {
    const map: Record<
      string,
      { provider: string; requests: number; tokens: number; totalCost: number }
    > = {};
    entries.forEach((e) => {
      const key = e.model;
      if (!map[key])
        map[key] = {
          provider: extractProvider(e.model),
          requests: 0,
          tokens: 0,
          totalCost: 0,
        };
      map[key].requests += 1;
      map[key].tokens += extractTokens(e);
      map[key].totalCost += extractCost(e);
    });
    return Object.entries(map).map(([model, d]) => ({
      model,
      provider: d.provider,
      requests: d.requests,
      tokens: d.tokens,
      totalCost: d.totalCost,
      avgCost: d.requests > 0 ? d.totalCost / d.requests : 0,
    }));
  }, [entries]);

  const sortedModelRows = useMemo(() => {
    const copy = [...modelRows];
    copy.sort((a, b) => {
      let cmp = 0;
      switch (sortField) {
        case "model":
          cmp = a.model.localeCompare(b.model);
          break;
        case "provider":
          cmp = a.provider.localeCompare(b.provider);
          break;
        case "requests":
          cmp = a.requests - b.requests;
          break;
        case "tokens":
          cmp = a.tokens - b.tokens;
          break;
        case "totalCost":
          cmp = a.totalCost - b.totalCost;
          break;
        case "avgCost":
          cmp = a.avgCost - b.avgCost;
          break;
      }
      return sortAsc ? cmp : -cmp;
    });
    return copy;
  }, [modelRows, sortField, sortAsc]);

  function handleSort(field: SortField) {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  }

  function SortIcon({ field }: { field: SortField }) {
    if (sortField !== field)
      return <ArrowUpDown className="ml-1 inline h-3 w-3 opacity-40" />;
    return sortAsc ? (
      <ArrowUp className="ml-1 inline h-3 w-3 text-primary" />
    ) : (
      <ArrowDown className="ml-1 inline h-3 w-3 text-primary" />
    );
  }

  /* ---- Daily aggregation ---- */

  const dailyData = useMemo(() => {
    const map: Record<string, { date: string; cost: number; count: number; ts: number }> =
      {};
    entries.forEach((e) => {
      const key = formatDayKey(e.timestamp);
      if (!map[key])
        map[key] = { date: formatDay(e.timestamp), cost: 0, count: 0, ts: e.timestamp };
      map[key].cost += extractCost(e);
      map[key].count += 1;
    });
    return Object.values(map).sort((a, b) => a.ts - b.ts);
  }, [entries]);

  const maxDailyCost = useMemo(
    () => Math.max(...dailyData.map((d) => d.cost), 0.0001),
    [dailyData]
  );

  /* ---- Type aggregation ---- */

  const typeData = useMemo(() => {
    const map: Record<string, { cost: number; count: number; tokens: number }> =
      {};
    entries.forEach((e) => {
      if (!map[e.type]) map[e.type] = { cost: 0, count: 0, tokens: 0 };
      map[e.type].cost += extractCost(e);
      map[e.type].count += 1;
      map[e.type].tokens += extractTokens(e);
    });
    return Object.entries(map)
      .map(([type, data]) => ({ type, ...data }))
      .sort((a, b) => b.cost - a.cost);
  }, [entries]);

  const totalTypeCost = useMemo(
    () => typeData.reduce((s, d) => s + d.cost, 0),
    [typeData]
  );

  /* ---------------------------------------------------------------- */
  /*  Render                                                           */
  /* ---------------------------------------------------------------- */

  return (
    <div className="flex h-full flex-col">
      <PageHeader
        title="Cost Tracker"
        description="Analyze your API spending across models, providers, and time."
      >
        <span className="text-[10px] tracking-wider text-muted-foreground/60 uppercase">
          by WorthDoing.ai
        </span>
      </PageHeader>

      <div className="flex-1 overflow-y-auto">
        {entries.length === 0 ? (
          /* ---- Empty state ---- */
          <div className="flex flex-col items-center justify-center gap-5 py-32 text-muted-foreground">
            <div className="rounded-2xl border border-border bg-card p-7">
              <Inbox className="h-14 w-14 text-muted-foreground/40" />
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-foreground">
                No usage data yet
              </p>
              <p className="mt-1.5 max-w-sm text-sm leading-relaxed">
                Start using the playground to track costs. Every request across
                Chat, Compare, Embeddings, and Image modes will be reflected
                here.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-8 p-8">
            {/* ============================================= */}
            {/* 1. Summary Cards                              */}
            {/* ============================================= */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {/* Total Spend */}
              <div className="group relative overflow-hidden rounded-xl border border-border bg-gradient-to-br from-blue-500/10 via-card to-blue-600/5 p-5 backdrop-blur-sm transition-all hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/5">
                <div className="absolute -right-3 -top-3 rounded-full bg-blue-500/5 p-6">
                  <DollarSign className="h-8 w-8 text-blue-500/20" />
                </div>
                <div className="relative">
                  <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                    Total Spend
                  </p>
                  <p className="mt-2 text-3xl font-bold tracking-tight text-foreground">
                    {formatDollars(totalCost)}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    across all requests
                  </p>
                </div>
              </div>

              {/* Total Requests */}
              <div className="group relative overflow-hidden rounded-xl border border-border bg-gradient-to-br from-violet-500/10 via-card to-violet-600/5 p-5 backdrop-blur-sm transition-all hover:border-violet-500/30 hover:shadow-lg hover:shadow-violet-500/5">
                <div className="absolute -right-3 -top-3 rounded-full bg-violet-500/5 p-6">
                  <Hash className="h-8 w-8 text-violet-500/20" />
                </div>
                <div className="relative">
                  <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                    Total Requests
                  </p>
                  <p className="mt-2 text-3xl font-bold tracking-tight text-foreground">
                    {entries.length.toLocaleString()}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    API calls made
                  </p>
                </div>
              </div>

              {/* Total Tokens */}
              <div className="group relative overflow-hidden rounded-xl border border-border bg-gradient-to-br from-emerald-500/10 via-card to-emerald-600/5 p-5 backdrop-blur-sm transition-all hover:border-emerald-500/30 hover:shadow-lg hover:shadow-emerald-500/5">
                <div className="absolute -right-3 -top-3 rounded-full bg-emerald-500/5 p-6">
                  <Zap className="h-8 w-8 text-emerald-500/20" />
                </div>
                <div className="relative">
                  <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                    Total Tokens
                  </p>
                  <p className="mt-2 text-3xl font-bold tracking-tight text-foreground">
                    {formatTokenCount(totalTokens)}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    tokens consumed
                  </p>
                </div>
              </div>

              {/* Avg Cost / Request */}
              <div className="group relative overflow-hidden rounded-xl border border-border bg-gradient-to-br from-amber-500/10 via-card to-amber-600/5 p-5 backdrop-blur-sm transition-all hover:border-amber-500/30 hover:shadow-lg hover:shadow-amber-500/5">
                <div className="absolute -right-3 -top-3 rounded-full bg-amber-500/5 p-6">
                  <TrendingUp className="h-8 w-8 text-amber-500/20" />
                </div>
                <div className="relative">
                  <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                    Avg Cost / Request
                  </p>
                  <p className="mt-2 text-3xl font-bold tracking-tight text-foreground">
                    {formatDollars(avgCost)}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    per request
                  </p>
                </div>
              </div>
            </div>

            {/* Two-column layout for provider + type */}
            <div className="grid grid-cols-1 gap-8 xl:grid-cols-3">
              {/* ============================================= */}
              {/* 2. Cost by Provider                           */}
              {/* ============================================= */}
              <div className="xl:col-span-2">
                <Section title="Cost by Provider" icon={BarChart3}>
                  {providerData.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                      No provider data available.
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {providerData.map((prov, i) => {
                        const pct =
                          totalCost > 0
                            ? ((prov.cost / totalCost) * 100).toFixed(1)
                            : "0.0";
                        const barWidth =
                          maxProviderCost > 0
                            ? Math.max(
                                (prov.cost / maxProviderCost) * 100,
                                2
                              )
                            : 2;
                        return (
                          <div key={prov.provider} className="group">
                            <div className="mb-1.5 flex items-center justify-between">
                              <div className="flex items-center gap-2.5">
                                <div
                                  className={cn(
                                    "h-2.5 w-2.5 rounded-full",
                                    BAR_SOLID_COLORS[i % BAR_SOLID_COLORS.length]
                                  )}
                                />
                                <span className="text-sm font-semibold capitalize text-foreground">
                                  {prov.provider}
                                </span>
                                <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                                  {prov.count}{" "}
                                  {prov.count === 1 ? "request" : "requests"}
                                </span>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="text-xs text-muted-foreground">
                                  {pct}%
                                </span>
                                <span className="min-w-[5rem] text-right text-sm font-bold text-foreground">
                                  {formatDollars(prov.cost)}
                                </span>
                              </div>
                            </div>
                            <div className="h-3 overflow-hidden rounded-full bg-accent/50">
                              <div
                                className={cn(
                                  "h-full rounded-full bg-gradient-to-r transition-all duration-700 ease-out",
                                  BAR_COLORS[i % BAR_COLORS.length]
                                )}
                                style={{ width: `${barWidth}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </Section>
              </div>

              {/* ============================================= */}
              {/* 5. Cost by Type                               */}
              {/* ============================================= */}
              <div className="xl:col-span-1">
                <Section title="Cost by Type" icon={PieChart}>
                  {typeData.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                      No type data available.
                    </p>
                  ) : (
                    <div className="space-y-5">
                      {/* Stacked horizontal bar */}
                      <div className="h-5 overflow-hidden rounded-full bg-accent/30">
                        <div className="flex h-full">
                          {typeData.map((td) => {
                            const pct =
                              totalTypeCost > 0
                                ? (td.cost / totalTypeCost) * 100
                                : 0;
                            if (pct < 0.3) return null;
                            return (
                              <div
                                key={td.type}
                                className={cn(
                                  "h-full transition-all duration-700",
                                  TYPE_COLORS[td.type] || "bg-gray-500"
                                )}
                                style={{ width: `${pct}%` }}
                                title={`${td.type}: ${formatDollars(td.cost)}`}
                              />
                            );
                          })}
                        </div>
                      </div>

                      {/* Legend */}
                      <div className="space-y-3">
                        {typeData.map((td) => {
                          const pct =
                            totalTypeCost > 0
                              ? ((td.cost / totalTypeCost) * 100).toFixed(1)
                              : "0.0";
                          return (
                            <div
                              key={td.type}
                              className="flex items-center justify-between"
                            >
                              <div className="flex items-center gap-2.5">
                                <div
                                  className={cn(
                                    "h-3 w-3 rounded-sm",
                                    TYPE_COLORS[td.type] || "bg-gray-500"
                                  )}
                                />
                                <span className="text-sm font-medium capitalize text-foreground">
                                  {td.type}
                                </span>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="text-xs text-muted-foreground">
                                  {pct}%
                                </span>
                                <span className="min-w-[4.5rem] text-right text-sm font-semibold text-foreground">
                                  {formatDollars(td.cost)}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Request count pills */}
                      <div className="flex flex-wrap gap-2 border-t border-border pt-4">
                        {typeData.map((td) => (
                          <span
                            key={td.type}
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium capitalize",
                              "border border-border bg-card text-muted-foreground"
                            )}
                          >
                            <span
                              className={cn(
                                "h-1.5 w-1.5 rounded-full",
                                TYPE_COLORS[td.type] || "bg-gray-500"
                              )}
                            />
                            {td.type}: {td.count}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </Section>
              </div>
            </div>

            {/* ============================================= */}
            {/* 4. Cost Over Time                             */}
            {/* ============================================= */}
            <Section title="Cost Over Time" icon={Calendar}>
              {dailyData.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No daily data available.
                </p>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-end gap-1.5 overflow-x-auto pb-2" style={{ minHeight: 180 }}>
                    {dailyData.map((day, i) => {
                      const barHeight =
                        maxDailyCost > 0
                          ? Math.max((day.cost / maxDailyCost) * 140, 4)
                          : 4;
                      return (
                        <div
                          key={i}
                          className="group flex min-w-[3.5rem] flex-1 flex-col items-center gap-1"
                        >
                          {/* Tooltip on hover */}
                          <div className="pointer-events-none mb-1 rounded-md border border-border bg-card px-2 py-1 text-center opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                            <p className="text-xs font-bold text-foreground">
                              {formatDollars(day.cost)}
                            </p>
                            <p className="text-[10px] text-muted-foreground">
                              {day.count} req
                            </p>
                          </div>
                          {/* Bar */}
                          <div
                            className="w-full max-w-[2.5rem] rounded-t-md bg-gradient-to-t from-primary/80 to-primary/40 transition-all duration-500 group-hover:from-primary group-hover:to-primary/60"
                            style={{ height: barHeight }}
                          />
                          {/* Label */}
                          <span className="text-[10px] text-muted-foreground">
                            {day.date}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </Section>

            {/* ============================================= */}
            {/* 3. Cost by Model                              */}
            {/* ============================================= */}
            <Section title="Cost by Model" icon={Layers}>
              {sortedModelRows.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No model data available.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
                        {(
                          [
                            ["model", "Model"],
                            ["provider", "Provider"],
                            ["requests", "Requests"],
                            ["tokens", "Tokens"],
                            ["totalCost", "Total Cost"],
                            ["avgCost", "Avg Cost"],
                          ] as [SortField, string][]
                        ).map(([field, label]) => (
                          <th key={field} className="py-3 pr-4 font-semibold">
                            <button
                              onClick={() => handleSort(field)}
                              className="inline-flex items-center gap-0.5 transition-colors hover:text-foreground"
                            >
                              {label}
                              <SortIcon field={field} />
                            </button>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                      {sortedModelRows.map((row, i) => (
                        <tr
                          key={row.model}
                          className={cn(
                            "transition-colors hover:bg-accent/40",
                            i % 2 === 0 ? "bg-transparent" : "bg-accent/20"
                          )}
                        >
                          <td className="py-3 pr-4">
                            <span className="font-medium text-foreground">
                              {row.model}
                            </span>
                          </td>
                          <td className="py-3 pr-4">
                            <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-medium capitalize text-muted-foreground">
                              {row.provider}
                            </span>
                          </td>
                          <td className="py-3 pr-4 tabular-nums text-muted-foreground">
                            {row.requests.toLocaleString()}
                          </td>
                          <td className="py-3 pr-4 tabular-nums text-muted-foreground">
                            {formatTokenCount(row.tokens)}
                          </td>
                          <td className="py-3 pr-4 font-semibold tabular-nums text-foreground">
                            {formatDollars(row.totalCost)}
                          </td>
                          <td className="py-3 pr-4 tabular-nums text-muted-foreground">
                            {formatDollars(row.avgCost)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Section>
          </div>
        )}
      </div>
    </div>
  );
}

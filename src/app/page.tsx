"use client";

import Link from "next/link";
import {
  Search,
  MessageSquare,
  GitCompare,
  Binary,
  ImageIcon,
  History,
  Sparkles,
  ArrowRight,
  Zap,
  Globe,
  Shield,
  DollarSign,
} from "lucide-react";

const playgroundModes = [
  {
    href: "/playground",
    icon: MessageSquare,
    title: "Chat Playground",
    description:
      "Test any LLM with streaming, parameter tuning, and full conversation history.",
    color: "from-blue-500/20 to-blue-600/5",
    iconColor: "text-blue-400",
  },
  {
    href: "/compare",
    icon: GitCompare,
    title: "Compare Lab",
    description:
      "Send one prompt to multiple models. Compare speed, quality, and cost side by side.",
    color: "from-purple-500/20 to-purple-600/5",
    iconColor: "text-purple-400",
  },
  {
    href: "/models",
    icon: Search,
    title: "Model Explorer",
    description:
      "Browse 349+ models across 55 providers. Filter by capability, price, and context window.",
    color: "from-emerald-500/20 to-emerald-600/5",
    iconColor: "text-emerald-400",
  },
  {
    href: "/embeddings",
    icon: Binary,
    title: "Embeddings Lab",
    description:
      "Generate vector embeddings and compute cosine similarity between texts.",
    color: "from-amber-500/20 to-amber-600/5",
    iconColor: "text-amber-400",
  },
  {
    href: "/images",
    icon: ImageIcon,
    title: "Image Lab",
    description:
      "Generate images with AI models. Control aspect ratio, resolution, and more.",
    color: "from-rose-500/20 to-rose-600/5",
    iconColor: "text-rose-400",
  },
  {
    href: "/costs",
    icon: DollarSign,
    title: "Cost Tracker",
    description:
      "Track spending per model and provider. Visualize usage analytics and cost breakdowns.",
    color: "from-green-500/20 to-green-600/5",
    iconColor: "text-green-400",
  },
  {
    href: "/history",
    icon: History,
    title: "Request History",
    description:
      "View, rerun, and analyze all your past requests across all playground modes.",
    color: "from-cyan-500/20 to-cyan-600/5",
    iconColor: "text-cyan-400",
  },
];

const features = [
  {
    icon: Zap,
    title: "Real-time Streaming",
    description: "Watch responses generate token by token with SSE streaming.",
  },
  {
    icon: Globe,
    title: "55+ Providers",
    description:
      "Access OpenAI, Anthropic, Google, Meta, Mistral, and more through one API.",
  },
  {
    icon: Shield,
    title: "Secure Proxy",
    description:
      "API keys never touch the browser. All requests are proxied through the server.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-purple-500/5" />
        <div className="relative px-8 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur-sm">
              <Sparkles className="h-4 w-4 text-primary" />
              Powered by OpenRouter · 349 models · 55 providers
            </div>
            <h1 className="text-5xl font-bold tracking-tight text-foreground">
              AI Playground
            </h1>
            <p className="mt-2 text-lg font-medium text-primary">
              by WorthDoing.ai
            </p>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              A unified interface to explore, test, compare, and understand AI
              models. From chat to embeddings to image generation — all in one
              place.
            </p>
            <div className="mt-8 flex items-center justify-center gap-4">
              <Link
                href="/playground"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Open Playground
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/models"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                Explore Models
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Feature pills */}
      <section className="border-b border-border px-8 py-8">
        <div className="mx-auto flex max-w-4xl items-center justify-center gap-8">
          {features.map((feat) => (
            <div key={feat.title} className="flex items-center gap-3">
              <div className="rounded-lg bg-primary/10 p-2">
                <feat.icon className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  {feat.title}
                </p>
                <p className="text-xs text-muted-foreground">
                  {feat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Playground Modes Grid */}
      <section className="px-8 py-12">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-8 text-center text-xl font-semibold text-foreground">
            Choose a Playground Mode
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {playgroundModes.map((mode) => (
              <Link
                key={mode.href}
                href={mode.href}
                className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${mode.color} opacity-0 transition-opacity group-hover:opacity-100`}
                />
                <div className="relative">
                  <mode.icon className={`h-8 w-8 ${mode.iconColor} mb-4`} />
                  <h3 className="text-lg font-semibold text-foreground">
                    {mode.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {mode.description}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                    Open <ArrowRight className="h-3 w-3" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

<p align="center">
  <img src="https://raw.githubusercontent.com/WhatDoing-AI/brand-assets/main/png/variants/04-horizontal.png" alt="WorthDoing.ai" width="600" />
</p>

<h1 align="center">AI Playground</h1>

<p align="center">
  <strong>A unified AI playground to explore, test, compare, and understand AI models.</strong>
  <br />
  <em>Powered by OpenRouter — 350+ models across 55+ providers in one interface.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Built%20by-WorthDoing.ai-blue?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiPjxwb2x5Z29uIHBvaW50cz0iMTIgMiAxNS4wOSA4LjI2IDIyIDkuMjcgMTcgMTQuMTQgMTguMTggMjEuMDIgMTIgMTcuNzcgNS44MiAyMS4wMiA3IDE0LjE0IDIgOS4yNyA4LjkxIDguMjYgMTIgMiIvPjwvc3ZnPg==" alt="Built by WorthDoing.ai" />
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/TailwindCSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="TailwindCSS 4" />
  <img src="https://img.shields.io/badge/OpenRouter-API-8B5CF6?style=for-the-badge" alt="OpenRouter API" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Models-350+-green?style=flat-square" alt="350+ Models" />
  <img src="https://img.shields.io/badge/Providers-55+-orange?style=flat-square" alt="55+ Providers" />
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=flat-square" alt="License" />
  <img src="https://img.shields.io/badge/Status-Production%20Ready-brightgreen?style=flat-square" alt="Status" />
  <img src="https://img.shields.io/badge/Streaming-SSE-blue?style=flat-square" alt="SSE Streaming" />
  <img src="https://img.shields.io/badge/Dark%20Mode-First-1a1a2e?style=flat-square" alt="Dark Mode" />
</p>

---

## Overview

**AI Playground by WorthDoing.ai** is a production-grade, open-source application that serves as a single interface to explore, test, compare, and understand AI models from all major providers through the [OpenRouter](https://openrouter.ai) unified API.

Whether you're a developer evaluating models for your next project, a researcher comparing outputs across architectures, or a team lead assessing cost-performance tradeoffs — this tool gives you everything in one polished interface.

### Why AI Playground?

| Problem | Solution |
|---------|----------|
| Testing models requires switching between multiple provider dashboards | **One unified interface** for all 350+ models |
| Hard to compare model outputs side-by-side | **Compare Lab** sends one prompt to up to 6 models simultaneously |
| API keys scattered across browser tabs | **Secure proxy layer** keeps keys server-side |
| No visibility into spending across models | **Cost Tracker** with per-model and per-provider analytics |
| Embedding models feel abstract and hard to understand | **Embeddings Lab** with vector visualization and similarity scoring |
| Image generation requires different SDKs per provider | **Image Lab** with unified interface for all image models |

---

## Screenshots

### Home — Landing Experience
<p align="center">
  <img src="docs/screenshots/home.png" alt="AI Playground Home" width="100%" />
</p>

### Model Explorer — Browse 350+ Models
<p align="center">
  <img src="docs/screenshots/models.png" alt="Model Explorer" width="100%" />
</p>

### Chat Playground — Interactive LLM Testing
<p align="center">
  <img src="docs/screenshots/playground.png" alt="Chat Playground" width="100%" />
</p>

### Compare Lab — Multi-Model Comparison
<p align="center">
  <img src="docs/screenshots/compare.png" alt="Compare Lab" width="100%" />
</p>

### Embeddings Lab — Vector Exploration
<p align="center">
  <img src="docs/screenshots/embeddings.png" alt="Embeddings Lab" width="100%" />
</p>

### Image Lab — AI Image Generation
<p align="center">
  <img src="docs/screenshots/images.png" alt="Image Lab" width="100%" />
</p>

### Cost Tracker — Usage Analytics
<p align="center">
  <img src="docs/screenshots/costs.png" alt="Cost Tracker" width="100%" />
</p>

### History — Request Logs
<p align="center">
  <img src="docs/screenshots/history.png" alt="Request History" width="100%" />
</p>

---

## Features

### Chat Playground
- **Real-time SSE streaming** — Watch responses generate token by token
- **Full parameter control** — Temperature, Top P, Max Tokens, Frequency/Presence Penalty
- **Markdown rendering** — Rich output with headings, code blocks, tables, lists
- **System prompt** — Collapsible system prompt configuration
- **Conversation history** — Full chat history with user/assistant message styling
- **Stream/Non-stream toggle** — Switch between streaming and standard modes
- **Abort support** — Stop generation mid-stream with AbortController
- **Token & cost tracking** — Real-time stats for every response

### Compare Lab
- **Multi-model comparison** — Send one prompt to 2-6 models simultaneously
- **Side-by-side output cards** — Compare speed, quality, style, and cost
- **Per-model stats** — Latency, token count, and cost for each response
- **Markdown rendering** — All outputs rendered with full Markdown support
- **Individual regeneration** — Re-run a single model without affecting others
- **Parallel execution** — All models queried concurrently via `Promise.allSettled`

### Model Explorer
- **350+ models** from 55+ providers (OpenAI, Anthropic, Google, Meta, Mistral, DeepSeek, and more)
- **Smart filtering** — By category (Chat, Vision, Image Gen, Audio, Reasoning, Embedding, Free)
- **Provider filter** — Narrow down by specific provider
- **Search** — Full-text search across model ID, name, provider, and description
- **Detail panel** — Complete model specs: context window, pricing, capabilities, parameters
- **Capability badges** — Visual indicators for each model's supported features

### Embeddings Lab
- **Generate embeddings** — Create vector representations of text using embedding models
- **Vector visualization** — Color-coded bar chart of embedding dimensions
- **Cosine similarity** — Compare two texts and get a similarity score (0-1)
- **Similarity gauge** — Beautiful SVG circular gauge with color coding
- **Copy vectors** — Copy full embedding vectors to clipboard
- **Batch support** — Process multiple texts in a single request

### Image Lab
- **AI image generation** — Generate images from text prompts
- **Aspect ratio control** — 1:1, 16:9, 9:16, 4:3, 3:2, 21:9
- **Resolution control** — 0.5K, 1K, 2K, 4K
- **Generation gallery** — Thumbnail grid of all generated images
- **Image download** — Save generated images locally
- **Model-aware UI** — Only shows image-capable models

### Cost Tracker
- **Total spend dashboard** — Aggregate cost across all requests
- **Per-provider breakdown** — Horizontal bar chart of costs by provider
- **Per-model analytics** — Sortable table with requests, tokens, and costs
- **Cost over time** — Daily spending timeline chart
- **Cost by type** — Stacked bar showing chat vs. compare vs. embedding vs. image spending
- **Real-time updates** — Aggregates from request history automatically

### Request History
- **Complete request log** — Every API call tracked with timestamp, model, latency, and status
- **Filter by type** — All, Chat, Compare, Embedding, Image
- **Expandable details** — View full request/response JSON for any entry
- **Re-run support** — Clone and re-execute previous requests
- **Local persistence** — History saved to localStorage across sessions
- **Bulk management** — Delete individual entries or clear all history

### API Key Management
- **In-app configuration** — Enter your OpenRouter API key directly in the UI
- **Key validation** — Test your key before saving with instant feedback
- **Browser-only storage** — Key stored in localStorage, never sent to third-party servers
- **Server fallback** — Falls back to server `.env` key when no user key is set
- **Status indicator** — Green/amber dot in sidebar shows key status

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Framework** | Next.js 16 (App Router) | Full-stack React framework |
| **Language** | TypeScript 5 | Type safety across frontend and backend |
| **Styling** | TailwindCSS 4 | Utility-first CSS with oklch color system |
| **UI Components** | Radix UI + Custom | 15 accessible, composable components |
| **State Management** | Zustand | Lightweight stores for models, settings, history |
| **Data Fetching** | TanStack Query | Cached API queries with stale-while-revalidate |
| **Markdown** | react-markdown + remark-gfm | Rich content rendering |
| **Icons** | Lucide React | Consistent, tree-shakable icon library |
| **API Gateway** | OpenRouter | Unified access to 350+ AI models |
| **Screenshots** | Puppeteer | Automated screenshot capture |

---

## Architecture

```
src/
├── app/                          # Next.js App Router pages
│   ├── page.tsx                  # Home / Landing
│   ├── layout.tsx                # Root layout with providers
│   ├── models/page.tsx           # Model Explorer
│   ├── playground/page.tsx       # Chat Playground
│   ├── compare/page.tsx          # Compare Lab
│   ├── embeddings/page.tsx       # Embeddings Lab
│   ├── images/page.tsx           # Image Lab
│   ├── costs/page.tsx            # Cost Tracker
│   ├── history/page.tsx          # Request History
│   └── api/                      # Backend API routes (proxy layer)
│       ├── models/route.ts       # GET  /api/models
│       ├── chat/route.ts         # POST /api/chat (stream + non-stream)
│       ├── chat/compare/route.ts # POST /api/chat/compare
│       ├── embeddings/route.ts   # POST /api/embeddings
│       ├── embeddings/similarity/route.ts  # POST /api/embeddings/similarity
│       └── images/generate/route.ts        # POST /api/images/generate
├── components/
│   ├── layout/                   # App shell, sidebar, page header
│   ├── shared/                   # Model selector, markdown renderer, API key modal
│   └── ui/                       # 15 shadcn-style UI components
├── hooks/                        # React hooks (useModels, useHistory)
├── lib/
│   ├── api/client.ts             # Frontend API client with auth headers
│   ├── openrouter/client.ts      # Server-side OpenRouter API client
│   ├── openrouter/normalize.ts   # Model normalization layer
│   ├── stores/                   # Zustand stores (models, playground, history, settings)
│   └── utils.ts                  # Utility functions
├── types/                        # Shared TypeScript types
└── styles/                       # Global CSS with design system
```

### API Proxy Architecture

```
Browser  ──>  Next.js API Routes  ──>  OpenRouter API
                    │
                    ├── API key injection (from user or .env)
                    ├── Request validation
                    ├── Response normalization
                    ├── Model metadata caching (5 min)
                    ├── Latency measurement
                    └── Error handling with clean messages
```

---

## API Reference

### Models

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/models` | Returns normalized list of 350+ models with capabilities, pricing, and metadata |

### Chat

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/chat` | Chat completion (supports `stream: true` for SSE streaming) |
| `POST` | `/api/chat/compare` | Parallel multi-model comparison (2-6 models) |

### Embeddings

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/embeddings` | Generate vector embeddings |
| `POST` | `/api/embeddings/similarity` | Compute cosine similarity between two texts |

### Images

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/images/generate` | Generate images via AI models |

---

## Getting Started

### Prerequisites

- **Node.js** 18+ (recommended: 20+)
- **npm** 9+
- An **OpenRouter API key** — get one free at [openrouter.ai/settings/keys](https://openrouter.ai/settings/keys)

### Installation

```bash
# Clone the repository
git clone https://github.com/WhatDoing-AI/ai-playground.git
cd ai-playground

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local and add your OpenRouter API key
```

### Configuration

Create a `.env.local` file in the project root:

```env
OPENROUTER_API_KEY=sk-or-v1-your-key-here
```

> **Note:** You can also configure your API key directly in the app UI via the API Key button in the sidebar. The in-app key is stored in your browser's localStorage and takes priority over the server key.

### Running the App

```bash
# Development mode (with hot reload)
npm run dev

# Production build
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Taking Screenshots

The project includes an automated screenshot utility:

```bash
# Make sure the dev server is running first
npm run dev

# In another terminal, capture all pages
node scripts/screenshots.mjs
```

Screenshots are saved to `docs/screenshots/`.

---

## Supported Providers

<p align="center">

| Provider | Models | Highlights |
|----------|--------|------------|
| **OpenAI** | 62 | GPT-4o, GPT-4o-mini, o1, o3, o4, DALL-E, Embeddings |
| **Google** | 32 | Gemini 2.5 Flash/Pro, Gemma, Image Generation |
| **Anthropic** | 13 | Claude Opus, Sonnet, Haiku |
| **Qwen** | 49 | Qwen3, QwQ (reasoning), Coder |
| **Meta** | 14 | Llama 3.1/3.2, Llama Guard |
| **Mistral** | 25 | Mistral Large, Codestral, Embed |
| **DeepSeek** | 11 | DeepSeek V3, R1 (reasoning) |
| **x.AI** | 10 | Grok-2, Grok-3 |
| **Nvidia** | 11 | Llama Nemotron, Embed VL |
| **Cohere** | 4 | Command R+, Embed, Rerank |
| *+ 45 more* | 100+ | Amazon, Perplexity, Baidu, Microsoft, etc. |

</p>

---

## Model Capabilities

The app automatically detects and categorizes model capabilities:

| Capability | Detection | Models |
|------------|-----------|--------|
| **Chat** | All non-embedding models | ~350 |
| **Vision** | Input modalities include `image` | ~147 |
| **Reasoning** | o1, o3, o4, DeepSeek-R1, QwQ patterns | ~137 |
| **Free** | Zero prompt + completion pricing | ~29 |
| **Audio** | Input/output modalities include `audio` | ~20 |
| **Image Generation** | Output modalities include `image` | ~6 |
| **Embeddings** | Known embedding models (text-embedding-3-small, etc.) | 7 |

---

## Design Philosophy

### Dark Mode First
The entire UI is built with a dark-mode-first approach using oklch colors for a sophisticated deep blue-gray palette. No light mode toggle needed — this is a developer tool.

### Capability-Aware UI
Controls and options adapt to each model's capabilities. If a model doesn't support embeddings, it won't appear in the Embeddings Lab. If it doesn't generate images, it's hidden from Image Lab.

### Secure by Default
API keys never touch the browser in transit. All OpenRouter requests are proxied through Next.js API routes. User-provided keys are stored only in localStorage and sent directly as headers.

### Modular Architecture
57 source files, each with a single responsibility. No monolithic components. Clean separation between API layer, normalization layer, state management, and presentation.

---

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `OPENROUTER_API_KEY` | No* | Server-side OpenRouter API key |

\* Not required if users provide their own key via the in-app settings.

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Create optimized production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `node scripts/screenshots.mjs` | Capture automated screenshots of all pages |

---

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## Acknowledgments

- **[OpenRouter](https://openrouter.ai)** — Unified AI model gateway
- **[Next.js](https://nextjs.org)** — React framework
- **[TailwindCSS](https://tailwindcss.com)** — Utility-first CSS
- **[Radix UI](https://radix-ui.com)** — Accessible UI primitives
- **[Zustand](https://zustand-demo.pmnd.rs)** — State management
- **[Lucide](https://lucide.dev)** — Icon library

---

<p align="center">
  <img src="https://raw.githubusercontent.com/WhatDoing-AI/brand-assets/main/png/variants/04-horizontal.png" alt="WorthDoing.ai" width="300" />
  <br /><br />
  <strong>Built with care by <a href="https://worthdoing.ai">WorthDoing.ai</a></strong>
  <br />
  <em>Making AI accessible, understandable, and useful.</em>
</p>

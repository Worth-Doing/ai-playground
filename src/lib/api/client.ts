import type { NormalizedModel } from "@/types/models";
import type { ChatRequest, ChatResponse, CompareRequest, CompareResult } from "@/types/chat";
import type { EmbeddingResponse, SimilarityResponse } from "@/types/embeddings";
import type { ImageGenerateResponse } from "@/types/images";

const BASE = "/api";

function getStoredApiKey(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("ai-playground-api-key") || null;
}

function authHeaders(): Record<string, string> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  const key = getStoredApiKey();
  if (key) headers["x-openrouter-key"] = key;
  return headers;
}

async function fetchJSON<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, options);
  if (!res.ok) {
    const body = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(body.error || `Request failed: ${res.status}`);
  }
  return res.json();
}

export async function fetchModels(): Promise<NormalizedModel[]> {
  return fetchJSON<NormalizedModel[]>(`${BASE}/models`, {
    headers: authHeaders(),
  });
}

export async function sendChat(params: ChatRequest): Promise<ChatResponse> {
  return fetchJSON<ChatResponse>(`${BASE}/chat`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ ...params, stream: false }),
  });
}

export async function sendChatStream(
  params: ChatRequest,
  onChunk: (text: string) => void,
  onDone: (usage: ChatResponse["usage"], latencyMs: number) => void,
  signal?: AbortSignal
): Promise<void> {
  const start = performance.now();
  const res = await fetch(`${BASE}/chat`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ ...params, stream: true }),
    signal,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(body.error || `Stream failed: ${res.status}`);
  }

  const reader = res.body?.getReader();
  if (!reader) throw new Error("No response body");

  const decoder = new TextDecoder();
  let buffer = "";
  let usage: ChatResponse["usage"] = null;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() || "";

    for (const line of lines) {
      if (!line.trim() || line.startsWith(":")) continue;
      if (line.startsWith("data: ")) {
        const data = line.slice(6).trim();
        if (data === "[DONE]") {
          onDone(usage, performance.now() - start);
          return;
        }
        try {
          const chunk = JSON.parse(data);
          if (chunk.usage) usage = chunk.usage;
          const content = chunk.choices?.[0]?.delta?.content;
          if (content) onChunk(content);
        } catch {
          // skip malformed chunks
        }
      }
    }
  }
  onDone(usage, performance.now() - start);
}

export async function sendCompare(params: CompareRequest): Promise<CompareResult[]> {
  return fetchJSON<CompareResult[]>(`${BASE}/chat/compare`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(params),
  });
}

export async function generateEmbeddings(
  model: string,
  input: string | string[]
): Promise<EmbeddingResponse> {
  return fetchJSON<EmbeddingResponse>(`${BASE}/embeddings`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ model, input }),
  });
}

export async function computeSimilarity(
  model: string,
  textA: string,
  textB: string
): Promise<SimilarityResponse> {
  return fetchJSON<SimilarityResponse>(`${BASE}/embeddings/similarity`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ model, textA, textB }),
  });
}

export async function generateImage(
  model: string,
  prompt: string,
  options?: { negativePrompt?: string; aspectRatio?: string; imageSize?: string }
): Promise<ImageGenerateResponse> {
  return fetchJSON<ImageGenerateResponse>(`${BASE}/images/generate`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ model, prompt, ...options }),
  });
}

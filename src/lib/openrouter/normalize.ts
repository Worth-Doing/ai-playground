import type { NormalizedModel } from "@/types/models";
import type { OpenRouterModel } from "./client";

const REASONING_PATTERNS = [
  /\breasoning\b/i,
  /\bo1\b/,
  /\bo3\b/,
  /\bo4\b/,
  /\bdeepseek-r1\b/i,
  /\bqwq\b/i,
];

// Embedding models known to work with OpenRouter /api/v1/embeddings
const KNOWN_EMBEDDING_MODELS: OpenRouterModel[] = [
  {
    id: "openai/text-embedding-3-small",
    name: "OpenAI Text Embedding 3 Small",
    description: "Small, efficient embedding model with 1536 dimensions. Great balance of quality and cost.",
    context_length: 8191,
    pricing: { prompt: "0.02", completion: "0" },
    architecture: { modality: "text->embedding", tokenizer: "GPT" },
    top_provider: { max_completion_tokens: 0, is_moderated: false },
    supported_parameters: [],
  },
  {
    id: "openai/text-embedding-3-large",
    name: "OpenAI Text Embedding 3 Large",
    description: "Large embedding model with 3072 dimensions. Best quality for semantic search and RAG.",
    context_length: 8191,
    pricing: { prompt: "0.13", completion: "0" },
    architecture: { modality: "text->embedding", tokenizer: "GPT" },
    top_provider: { max_completion_tokens: 0, is_moderated: false },
    supported_parameters: [],
  },
  {
    id: "openai/text-embedding-ada-002",
    name: "OpenAI Ada Embedding v2",
    description: "Legacy embedding model with 1536 dimensions. Widely used and well-understood.",
    context_length: 8191,
    pricing: { prompt: "0.10", completion: "0" },
    architecture: { modality: "text->embedding", tokenizer: "GPT" },
    top_provider: { max_completion_tokens: 0, is_moderated: false },
    supported_parameters: [],
  },
  {
    id: "google/text-embedding-004",
    name: "Google Text Embedding 004",
    description: "Google's latest text embedding model with 768 dimensions.",
    context_length: 2048,
    pricing: { prompt: "0.0", completion: "0" },
    architecture: { modality: "text->embedding", tokenizer: "Other" },
    top_provider: { max_completion_tokens: 0, is_moderated: false },
    supported_parameters: [],
  },
  {
    id: "mistralai/mistral-embed",
    name: "Mistral Embed",
    description: "Mistral's embedding model with 1024 dimensions.",
    context_length: 8192,
    pricing: { prompt: "0.10", completion: "0" },
    architecture: { modality: "text->embedding", tokenizer: "Other" },
    top_provider: { max_completion_tokens: 0, is_moderated: false },
    supported_parameters: [],
  },
  {
    id: "cohere/embed-english-v3.0",
    name: "Cohere Embed English v3",
    description: "Cohere's English embedding model with 1024 dimensions.",
    context_length: 512,
    pricing: { prompt: "0.10", completion: "0" },
    architecture: { modality: "text->embedding", tokenizer: "Other" },
    top_provider: { max_completion_tokens: 0, is_moderated: false },
    supported_parameters: [],
  },
  {
    id: "cohere/embed-multilingual-v3.0",
    name: "Cohere Embed Multilingual v3",
    description: "Cohere's multilingual embedding model with 1024 dimensions. Supports 100+ languages.",
    context_length: 512,
    pricing: { prompt: "0.10", completion: "0" },
    architecture: { modality: "text->embedding", tokenizer: "Other" },
    top_provider: { max_completion_tokens: 0, is_moderated: false },
    supported_parameters: [],
  },
];

function isReasoningModel(model: OpenRouterModel): boolean {
  const nameAndId = `${model.id} ${model.name} ${model.description ?? ""}`;
  return REASONING_PATTERNS.some((pattern) => pattern.test(nameAndId));
}

function extractProvider(modelId: string): string {
  const slashIndex = modelId.indexOf("/");
  if (slashIndex === -1) return "unknown";
  return modelId.substring(0, slashIndex);
}

function parseModalities(
  model: OpenRouterModel
): { input: string[]; output: string[] } {
  const arch = model.architecture;
  if (arch?.input_modalities && arch?.output_modalities) {
    return {
      input: arch.input_modalities,
      output: arch.output_modalities,
    };
  }

  // Fallback: parse the legacy modality string like "text->text" or "text+image->text"
  const modality = arch?.modality ?? "text->text";
  const [inputPart, outputPart] = modality.split("->");
  const input = inputPart ? inputPart.split("+").map((s) => s.trim()) : ["text"];
  const output = outputPart ? outputPart.split("+").map((s) => s.trim()) : ["text"];
  return { input, output };
}

function isEmbeddingModel(model: OpenRouterModel): boolean {
  const id = model.id.toLowerCase();
  const name = model.name.toLowerCase();
  if (id.includes("embed") || name.includes("embed")) return true;
  const modality = model.architecture?.modality ?? "";
  if (modality.toLowerCase().includes("embedding")) return true;
  // Check if this is a known embedding model
  if (KNOWN_EMBEDDING_MODELS.some((m) => m.id === model.id)) return true;
  return false;
}

export function normalizeModel(raw: OpenRouterModel): NormalizedModel {
  const { input, output } = parseModalities(raw);
  const provider = extractProvider(raw.id);

  const supportsEmbeddings = isEmbeddingModel(raw);
  const supportsImages = output.includes("image");
  const supportsVision = input.includes("image");
  const supportsAudio = input.includes("audio") || output.includes("audio");
  const supportsReasoning = isReasoningModel(raw);
  const supportsChat = !supportsEmbeddings; // embedding-only models do not support chat
  const supportsStreaming = supportsChat; // chat models support streaming

  const promptPrice = parseFloat(raw.pricing?.prompt ?? "0") || 0;
  const completionPrice = parseFloat(raw.pricing?.completion ?? "0") || 0;
  const isFree = promptPrice === 0 && completionPrice === 0;

  return {
    id: raw.id,
    name: raw.name,
    provider,
    description: raw.description ?? "",
    contextWindow: raw.context_length ?? 0,
    maxOutput: raw.top_provider?.max_completion_tokens ?? 0,
    inputModalities: input,
    outputModalities: output,
    supportsChat,
    supportsStreaming,
    supportsEmbeddings,
    supportsImages,
    supportsVision,
    supportsAudio,
    supportsReasoning,
    pricing: {
      prompt: promptPrice,
      completion: completionPrice,
    },
    isFree,
    isModerated: raw.top_provider?.is_moderated ?? false,
    tokenizer: raw.architecture?.tokenizer ?? "unknown",
    supportedParameters: raw.supported_parameters ?? [],
    knowledgeCutoff: null, // not provided by the API
    addedDate: raw.created ? new Date(raw.created * 1000).toISOString() : null,
  };
}

export function normalizeModels(rawModels: OpenRouterModel[]): NormalizedModel[] {
  const normalized = rawModels.map(normalizeModel);

  // Add known embedding models that aren't in the standard model list
  const existingIds = new Set(normalized.map((m) => m.id));
  for (const embedModel of KNOWN_EMBEDDING_MODELS) {
    if (!existingIds.has(embedModel.id)) {
      normalized.push(normalizeModel(embedModel));
    }
  }

  return normalized;
}

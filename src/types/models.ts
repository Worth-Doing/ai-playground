export interface ModelPricing {
  prompt: number;
  completion: number;
  image?: number;
  request?: number;
}

export interface NormalizedModel {
  id: string;
  name: string;
  provider: string;
  description: string;
  contextWindow: number;
  maxOutput: number;
  inputModalities: string[];
  outputModalities: string[];
  supportsChat: boolean;
  supportsStreaming: boolean;
  supportsEmbeddings: boolean;
  supportsImages: boolean;
  supportsVision: boolean;
  supportsAudio: boolean;
  supportsReasoning: boolean;
  pricing: ModelPricing;
  isFree: boolean;
  isModerated: boolean;
  tokenizer: string;
  supportedParameters: string[];
  knowledgeCutoff: string | null;
  addedDate: string | null;
}

export interface ModelCapabilities {
  chat: NormalizedModel[];
  embedding: NormalizedModel[];
  image: NormalizedModel[];
  vision: NormalizedModel[];
  audio: NormalizedModel[];
  reasoning: NormalizedModel[];
  free: NormalizedModel[];
}

export type ModelCategory =
  | "all"
  | "chat"
  | "embedding"
  | "image"
  | "vision"
  | "audio"
  | "reasoning"
  | "free";

export interface ModelFilters {
  search: string;
  category: ModelCategory;
  provider: string;
  minContext: number | null;
  maxPrice: number | null;
}

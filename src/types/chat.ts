export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface ChatRequest {
  model: string;
  messages: ChatMessage[];
  temperature?: number;
  max_tokens?: number;
  top_p?: number;
  frequency_penalty?: number;
  presence_penalty?: number;
  stream?: boolean;
}

export interface ChatUsage {
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
  cost?: number;
}

export interface ChatResponse {
  id: string;
  model: string;
  content: string;
  finishReason: string;
  usage: ChatUsage | null;
  latencyMs: number;
}

export interface CompareRequest {
  models: string[];
  messages: ChatMessage[];
  temperature?: number;
  max_tokens?: number;
}

export interface CompareResult {
  model: string;
  content: string;
  finishReason: string;
  usage: ChatUsage | null;
  latencyMs: number;
  error?: string;
}

export interface PlaygroundSettings {
  temperature: number;
  maxTokens: number;
  topP: number;
  frequencyPenalty: number;
  presencePenalty: number;
  stream: boolean;
}

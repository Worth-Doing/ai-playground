export interface EmbeddingRequest {
  model: string;
  input: string | string[];
}

export interface EmbeddingResult {
  embedding: number[];
  index: number;
}

export interface EmbeddingResponse {
  model: string;
  data: EmbeddingResult[];
  dimensions: number;
  usage: {
    prompt_tokens: number;
    total_tokens: number;
  };
  latencyMs: number;
}

export interface SimilarityRequest {
  model: string;
  textA: string;
  textB: string;
}

export interface SimilarityResponse {
  similarity: number;
  embeddingA: number[];
  embeddingB: number[];
  dimensions: number;
  model: string;
  latencyMs: number;
}

export interface ImageGenerateRequest {
  model: string;
  prompt: string;
  negativePrompt?: string;
  aspectRatio?: string;
  imageSize?: string;
}

export interface GeneratedImage {
  url: string;
  description?: string;
}

export interface ImageGenerateResponse {
  model: string;
  images: GeneratedImage[];
  textContent?: string;
  latencyMs: number;
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
    cost?: number;
  };
}

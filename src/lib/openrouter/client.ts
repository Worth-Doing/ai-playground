const OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1";

function getApiKey(userKey?: string): string {
  const key = userKey || process.env.OPENROUTER_API_KEY;
  if (!key) {
    throw new Error(
      "No API key configured. Please set your OpenRouter API key in the app settings or in OPENROUTER_API_KEY environment variable."
    );
  }
  return key;
}

export function baseHeaders(userKey?: string): Record<string, string> {
  return {
    Authorization: `Bearer ${getApiKey(userKey)}`,
    "Content-Type": "application/json",
    "HTTP-Referer": "https://ai-playground.worthdoing.ai",
    "X-OpenRouter-Title": "AI Playground by WorthDoing.ai",
  };
}

export function extractUserKey(request: Request): string | undefined {
  const header = request.headers.get("x-openrouter-key");
  return header && header.trim() ? header.trim() : undefined;
}

export interface OpenRouterError {
  error: {
    message: string;
    code?: number;
    type?: string;
  };
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let errorMessage = `OpenRouter API error: ${res.status} ${res.statusText}`;
    try {
      const body = (await res.json()) as OpenRouterError;
      if (body.error?.message) {
        errorMessage = body.error.message;
      }
    } catch {
      // use default error message
    }
    const err = new Error(errorMessage);
    (err as Error & { status: number }).status = res.status;
    throw err;
  }
  return res.json() as Promise<T>;
}

// ---------------------------------------------------------------------------
// GET /api/v1/models
// ---------------------------------------------------------------------------
export interface OpenRouterModelsResponse {
  data: OpenRouterModel[];
}

export interface OpenRouterModel {
  id: string;
  name: string;
  description?: string;
  context_length?: number;
  pricing?: {
    prompt?: string;
    completion?: string;
    image?: string;
    request?: string;
  };
  architecture?: {
    modality?: string;
    input_modalities?: string[];
    output_modalities?: string[];
    tokenizer?: string;
    instruct_type?: string | null;
  };
  top_provider?: {
    max_completion_tokens?: number | null;
    is_moderated?: boolean;
  };
  per_request_limits?: Record<string, string> | null;
  supported_parameters?: string[];
  created?: number;
}

export async function getModels(userKey?: string): Promise<OpenRouterModelsResponse> {
  const res = await fetch(`${OPENROUTER_BASE_URL}/models`, {
    method: "GET",
    headers: baseHeaders(userKey),
    next: { revalidate: 300 },
  });
  return handleResponse<OpenRouterModelsResponse>(res);
}

// ---------------------------------------------------------------------------
// POST /api/v1/chat/completions (non-streaming)
// ---------------------------------------------------------------------------
export interface ChatCompletionParams {
  model: string;
  messages: { role: string; content: string }[];
  temperature?: number;
  max_tokens?: number;
  top_p?: number;
  frequency_penalty?: number;
  presence_penalty?: number;
  stream?: false;
}

export interface ChatCompletionResponse {
  id: string;
  model: string;
  choices: {
    index: number;
    message: { role: string; content: string };
    finish_reason: string;
  }[];
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
    cost?: number;
  };
}

export async function chatCompletion(
  params: ChatCompletionParams,
  userKey?: string
): Promise<ChatCompletionResponse> {
  const res = await fetch(`${OPENROUTER_BASE_URL}/chat/completions`, {
    method: "POST",
    headers: baseHeaders(userKey),
    body: JSON.stringify({ ...params, stream: false }),
  });
  return handleResponse<ChatCompletionResponse>(res);
}

// ---------------------------------------------------------------------------
// POST /api/v1/chat/completions (streaming)
// ---------------------------------------------------------------------------
export interface ChatCompletionStreamParams {
  model: string;
  messages: { role: string; content: string }[];
  temperature?: number;
  max_tokens?: number;
  top_p?: number;
  frequency_penalty?: number;
  presence_penalty?: number;
}

export async function chatCompletionStream(
  params: ChatCompletionStreamParams,
  userKey?: string
): Promise<ReadableStream<Uint8Array>> {
  const res = await fetch(`${OPENROUTER_BASE_URL}/chat/completions`, {
    method: "POST",
    headers: baseHeaders(userKey),
    body: JSON.stringify({ ...params, stream: true }),
  });

  if (!res.ok) {
    let errorMessage = `OpenRouter API error: ${res.status} ${res.statusText}`;
    try {
      const body = (await res.json()) as OpenRouterError;
      if (body.error?.message) {
        errorMessage = body.error.message;
      }
    } catch {
      // use default error message
    }
    const err = new Error(errorMessage);
    (err as Error & { status: number }).status = res.status;
    throw err;
  }

  if (!res.body) {
    throw new Error("No response body from OpenRouter streaming endpoint");
  }

  // Pipe the upstream SSE stream through to the client
  const upstream = res.body;
  const { readable, writable } = new TransformStream<Uint8Array, Uint8Array>();

  // Forward chunks in the background
  (async () => {
    const reader = upstream.getReader();
    const writer = writable.getWriter();
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        await writer.write(value);
      }
    } catch {
      // stream closed or aborted
    } finally {
      try {
        writer.close();
      } catch {
        // already closed
      }
    }
  })();

  return readable;
}

// ---------------------------------------------------------------------------
// POST /api/v1/embeddings
// ---------------------------------------------------------------------------
export interface EmbeddingsParams {
  model: string;
  input: string | string[];
}

export interface EmbeddingsResponse {
  object: string;
  data: {
    object: string;
    embedding: number[];
    index: number;
  }[];
  model: string;
  usage: {
    prompt_tokens: number;
    total_tokens: number;
  };
}

export async function generateEmbeddings(
  model: string,
  input: string | string[],
  userKey?: string
): Promise<EmbeddingsResponse> {
  const res = await fetch(`${OPENROUTER_BASE_URL}/embeddings`, {
    method: "POST",
    headers: baseHeaders(userKey),
    body: JSON.stringify({ model, input }),
  });
  return handleResponse<EmbeddingsResponse>(res);
}

// ---------------------------------------------------------------------------
// POST /api/v1/chat/completions with modalities for image generation
// ---------------------------------------------------------------------------
export interface ImageGenerationParams {
  model: string;
  prompt: string;
  negativePrompt?: string;
  aspectRatio?: string;
  imageSize?: string;
}

export interface ImageGenerationResponse {
  id: string;
  model: string;
  choices: {
    index: number;
    message: {
      role: string;
      content: string;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      images?: any[];
    };
    finish_reason: string;
  }[];
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
    cost?: number;
  };
}

export async function generateImage(
  params: ImageGenerationParams,
  userKey?: string
): Promise<ImageGenerationResponse> {
  const { model, prompt, negativePrompt, aspectRatio, imageSize } = params;

  let userContent = prompt;
  if (negativePrompt) {
    userContent += `\n\nNegative prompt: ${negativePrompt}`;
  }

  const body: Record<string, unknown> = {
    model,
    messages: [{ role: "user", content: userContent }],
    modalities: ["image", "text"],
  };

  // Add image config if aspect ratio or size is specified
  if (aspectRatio || imageSize) {
    const imageConfig: Record<string, string> = {};
    if (aspectRatio) imageConfig.aspect_ratio = aspectRatio;
    if (imageSize) imageConfig.image_size = imageSize;
    body.image_config = imageConfig;
  }

  const res = await fetch(`${OPENROUTER_BASE_URL}/chat/completions`, {
    method: "POST",
    headers: baseHeaders(userKey),
    body: JSON.stringify(body),
  });

  return handleResponse<ImageGenerationResponse>(res);
}

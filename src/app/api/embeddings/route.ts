import { NextRequest, NextResponse } from "next/server";
import { generateEmbeddings, extractUserKey } from "@/lib/openrouter/client";
import type { EmbeddingRequest } from "@/types/embeddings";

// ---------------------------------------------------------------------------
// POST /api/embeddings
// ---------------------------------------------------------------------------
export async function POST(request: NextRequest) {
  try {
    const userKey = extractUserKey(request);
    const body = (await request.json()) as EmbeddingRequest;

    // Validate required fields
    if (!body.model) {
      return NextResponse.json(
        { error: "model is required" },
        { status: 400 }
      );
    }
    if (!body.input) {
      return NextResponse.json(
        { error: "input is required" },
        { status: 400 }
      );
    }

    const startTime = performance.now();

    const result = await generateEmbeddings(body.model, body.input, userKey);

    const latencyMs = Math.round(performance.now() - startTime);

    // Determine dimensions from the first embedding vector
    const dimensions =
      result.data && result.data.length > 0
        ? result.data[0].embedding.length
        : 0;

    return NextResponse.json({
      model: result.model,
      data: result.data.map((item) => ({
        embedding: item.embedding,
        index: item.index,
      })),
      dimensions,
      usage: result.usage ?? { prompt_tokens: 0, total_tokens: 0 },
      latencyMs,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Embeddings request failed";
    const status =
      (error as Error & { status?: number }).status ?? 500;
    return NextResponse.json({ error: message }, { status });
  }
}

import { NextRequest, NextResponse } from "next/server";
import { generateEmbeddings, extractUserKey } from "@/lib/openrouter/client";
import { cosineSimilarity } from "@/lib/utils";
import type { SimilarityRequest } from "@/types/embeddings";

// ---------------------------------------------------------------------------
// POST /api/embeddings/similarity
// ---------------------------------------------------------------------------
export async function POST(request: NextRequest) {
  try {
    const userKey = extractUserKey(request);
    const body = (await request.json()) as SimilarityRequest;

    // Validate required fields
    if (!body.model) {
      return NextResponse.json(
        { error: "model is required" },
        { status: 400 }
      );
    }
    if (!body.textA || !body.textB) {
      return NextResponse.json(
        { error: "textA and textB are both required" },
        { status: 400 }
      );
    }

    const startTime = performance.now();

    // Generate embeddings for both texts in a single batched request
    const result = await generateEmbeddings(body.model, [body.textA, body.textB], userKey);

    const latencyMs = Math.round(performance.now() - startTime);

    if (!result.data || result.data.length < 2) {
      return NextResponse.json(
        { error: "Failed to generate embeddings for both texts" },
        { status: 502 }
      );
    }

    // Sort by index to ensure correct ordering
    const sorted = [...result.data].sort((a, b) => a.index - b.index);
    const embeddingA = sorted[0].embedding;
    const embeddingB = sorted[1].embedding;

    const similarity = cosineSimilarity(embeddingA, embeddingB);
    const dimensions = embeddingA.length;

    return NextResponse.json({
      similarity,
      embeddingA,
      embeddingB,
      dimensions,
      model: result.model,
      latencyMs,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Similarity request failed";
    const status =
      (error as Error & { status?: number }).status ?? 500;
    return NextResponse.json({ error: message }, { status });
  }
}

import { NextRequest, NextResponse } from "next/server";
import { chatCompletion, extractUserKey } from "@/lib/openrouter/client";
import type { CompareRequest, CompareResult } from "@/types/chat";

// ---------------------------------------------------------------------------
// POST /api/chat/compare
// ---------------------------------------------------------------------------
export async function POST(request: NextRequest) {
  try {
    const userKey = extractUserKey(request);
    const body = (await request.json()) as CompareRequest;

    // Validate required fields
    if (!body.models || !Array.isArray(body.models) || body.models.length === 0) {
      return NextResponse.json(
        { error: "models array is required and must not be empty" },
        { status: 400 }
      );
    }
    if (!body.messages || !Array.isArray(body.messages) || body.messages.length === 0) {
      return NextResponse.json(
        { error: "messages array is required and must not be empty" },
        { status: 400 }
      );
    }

    // Run all model requests in parallel
    const promises = body.models.map(async (model): Promise<CompareResult> => {
      const startTime = performance.now();
      try {
        const result = await chatCompletion({
          model,
          messages: body.messages,
          temperature: body.temperature,
          max_tokens: body.max_tokens,
        }, userKey);

        const latencyMs = Math.round(performance.now() - startTime);
        const choice = result.choices?.[0];

        return {
          model,
          content: choice?.message?.content ?? "",
          finishReason: choice?.finish_reason ?? "unknown",
          usage: result.usage ?? null,
          latencyMs,
        };
      } catch (error) {
        const latencyMs = Math.round(performance.now() - startTime);
        return {
          model,
          content: "",
          finishReason: "error",
          usage: null,
          latencyMs,
          error: error instanceof Error ? error.message : "Request failed",
        };
      }
    });

    const settled = await Promise.allSettled(promises);

    const results: CompareResult[] = settled.map((outcome, index) => {
      if (outcome.status === "fulfilled") {
        return outcome.value;
      }
      // This branch handles unexpected rejections (the inner try/catch
      // should catch everything, but just in case)
      return {
        model: body.models[index],
        content: "",
        finishReason: "error",
        usage: null,
        latencyMs: 0,
        error:
          outcome.reason instanceof Error
            ? outcome.reason.message
            : "Unexpected error",
      };
    });

    return NextResponse.json(results);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Compare request failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

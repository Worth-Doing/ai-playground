import { NextRequest, NextResponse } from "next/server";
import {
  chatCompletion,
  chatCompletionStream,
  extractUserKey,
} from "@/lib/openrouter/client";
import type { ChatRequest } from "@/types/chat";

// ---------------------------------------------------------------------------
// POST /api/chat
// ---------------------------------------------------------------------------
export async function POST(request: NextRequest) {
  try {
    const userKey = extractUserKey(request);
    const body = (await request.json()) as ChatRequest;

    // Validate required fields
    if (!body.model) {
      return NextResponse.json(
        { error: "model is required" },
        { status: 400 }
      );
    }
    if (!body.messages || !Array.isArray(body.messages) || body.messages.length === 0) {
      return NextResponse.json(
        { error: "messages array is required and must not be empty" },
        { status: 400 }
      );
    }

    // -----------------------------------------------------------------------
    // Streaming response
    // -----------------------------------------------------------------------
    if (body.stream) {
      try {
        const stream = await chatCompletionStream({
          model: body.model,
          messages: body.messages,
          temperature: body.temperature,
          max_tokens: body.max_tokens,
          top_p: body.top_p,
          frequency_penalty: body.frequency_penalty,
          presence_penalty: body.presence_penalty,
        }, userKey);

        return new Response(stream, {
          headers: {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache",
            Connection: "keep-alive",
          },
        });
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "Streaming request failed";
        const status =
          (error as Error & { status?: number }).status ?? 502;
        return NextResponse.json({ error: message }, { status });
      }
    }

    // -----------------------------------------------------------------------
    // Non-streaming response
    // -----------------------------------------------------------------------
    const startTime = performance.now();

    const result = await chatCompletion({
      model: body.model,
      messages: body.messages,
      temperature: body.temperature,
      max_tokens: body.max_tokens,
      top_p: body.top_p,
      frequency_penalty: body.frequency_penalty,
      presence_penalty: body.presence_penalty,
    }, userKey);

    const latencyMs = Math.round(performance.now() - startTime);
    const choice = result.choices?.[0];

    return NextResponse.json({
      id: result.id,
      model: result.model,
      content: choice?.message?.content ?? "",
      finishReason: choice?.finish_reason ?? "unknown",
      usage: result.usage ?? null,
      latencyMs,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Chat request failed";
    const status =
      (error as Error & { status?: number }).status ?? 500;
    return NextResponse.json({ error: message }, { status });
  }
}

import { NextRequest, NextResponse } from "next/server";
import { generateImage, extractUserKey } from "@/lib/openrouter/client";
import type { ImageGenerateRequest, GeneratedImage } from "@/types/images";

// ---------------------------------------------------------------------------
// POST /api/images/generate
// ---------------------------------------------------------------------------
export async function POST(request: NextRequest) {
  try {
    const userKey = extractUserKey(request);
    const body = (await request.json()) as ImageGenerateRequest;

    // Validate required fields
    if (!body.model) {
      return NextResponse.json(
        { error: "model is required" },
        { status: 400 }
      );
    }
    if (!body.prompt) {
      return NextResponse.json(
        { error: "prompt is required" },
        { status: 400 }
      );
    }

    const startTime = performance.now();

    const result = await generateImage({
      model: body.model,
      prompt: body.prompt,
      negativePrompt: body.negativePrompt,
      aspectRatio: body.aspectRatio,
      imageSize: body.imageSize,
    }, userKey);

    const latencyMs = Math.round(performance.now() - startTime);

    // Extract images from the response
    // OpenRouter returns images as base64 data URLs in message.images
    const images: GeneratedImage[] = [];
    let textContent = "";

    if (result.choices && result.choices.length > 0) {
      const message = result.choices[0].message;
      textContent = message.content ?? "";

      if (message.images && Array.isArray(message.images)) {
        for (const img of message.images) {
          // OpenRouter returns images as { image_url: { url: "data:..." } } or plain strings
          const url = typeof img === "string" ? img : img?.image_url?.url ?? img?.url ?? "";
          if (url) {
            images.push({ url, description: body.prompt });
          }
        }
      }
    }

    return NextResponse.json({
      model: result.model,
      images,
      textContent: textContent || undefined,
      latencyMs,
      usage: result.usage ?? undefined,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Image generation failed";
    const status =
      (error as Error & { status?: number }).status ?? 500;
    return NextResponse.json({ error: message }, { status });
  }
}

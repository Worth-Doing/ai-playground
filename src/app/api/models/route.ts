import { NextRequest, NextResponse } from "next/server";
import { getModels, extractUserKey } from "@/lib/openrouter/client";
import { normalizeModels } from "@/lib/openrouter/normalize";
import type { NormalizedModel } from "@/types/models";

// ---------------------------------------------------------------------------
// In-memory cache (5 minute TTL)
// ---------------------------------------------------------------------------
let cachedModels: NormalizedModel[] | null = null;
let cacheTimestamp = 0;
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

function isCacheValid(): boolean {
  return cachedModels !== null && Date.now() - cacheTimestamp < CACHE_TTL_MS;
}

// ---------------------------------------------------------------------------
// GET /api/models
// ---------------------------------------------------------------------------
export async function GET(request: NextRequest) {
  try {
    const userKey = extractUserKey(request);

    if (!userKey && isCacheValid()) {
      return NextResponse.json(cachedModels);
    }

    const response = await getModels(userKey);
    const normalized = normalizeModels(response.data ?? []);

    // Update cache
    cachedModels = normalized;
    cacheTimestamp = Date.now();

    return NextResponse.json(normalized);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch models";
    const status =
      (error as Error & { status?: number }).status ?? 500;

    return NextResponse.json({ error: message }, { status });
  }
}

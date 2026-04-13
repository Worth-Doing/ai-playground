export type RequestType = "chat" | "compare" | "embedding" | "similarity" | "image";

export interface HistoryEntry {
  id: string;
  timestamp: number;
  type: RequestType;
  model: string;
  models?: string[];
  promptPreview: string;
  latencyMs: number;
  success: boolean;
  error?: string;
  request: unknown;
  response: unknown;
}

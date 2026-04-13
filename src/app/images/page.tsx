"use client";

import { useState, useCallback } from "react";
import {
  ImageIcon,
  Sparkles,
  Download,
  X,
  Clock,
  Cpu,
  AlertCircle,
  Code2,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  RatioIcon,
} from "lucide-react";
import { useModelsStore } from "@/lib/stores/models-store";
import { useHistoryStore } from "@/lib/stores/history-store";
import { ModelSelector } from "@/components/shared/model-selector";
import { PageHeader } from "@/components/layout/page-header";
import { generateImage } from "@/lib/api/client";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { cn, formatLatency } from "@/lib/utils";
import { CodeSnippet, imageSnippet } from "@/components/shared/code-snippet";

interface GenerationRecord {
  id: string;
  model: string;
  prompt: string;
  imageUrl: string;
  description?: string;
  latencyMs: number;
  aspectRatio: string;
  imageSize: string;
  timestamp: number;
}

const ASPECT_RATIOS = ["1:1", "16:9", "9:16", "4:3", "3:2", "21:9"];
const IMAGE_SIZES = [
  { label: "0.5K", value: "512" },
  { label: "1K", value: "1024" },
  { label: "2K", value: "2048" },
  { label: "4K", value: "4096" },
];

export default function ImagesPage() {
  const [selectedModel, setSelectedModel] = useState("");
  const [prompt, setPrompt] = useState("");
  const [aspectRatio, setAspectRatio] = useState("1:1");
  const [imageSize, setImageSize] = useState("1024");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generations, setGenerations] = useState<GenerationRecord[]>([]);
  const [viewingImage, setViewingImage] = useState<GenerationRecord | null>(null);
  const [showCode, setShowCode] = useState(false);

  const addEntry = useHistoryStore((s) => s.addEntry);

  const handleGenerate = useCallback(async () => {
    if (!selectedModel || !prompt.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const result = await generateImage(selectedModel, prompt.trim(), {
        aspectRatio,
        imageSize,
      });

      const newGenerations: GenerationRecord[] = result.images.map((img, i) => ({
        id: `${Date.now()}-${i}`,
        model: result.model,
        prompt: prompt.trim(),
        imageUrl: img.url,
        description: img.description,
        latencyMs: result.latencyMs,
        aspectRatio,
        imageSize,
        timestamp: Date.now(),
      }));

      setGenerations((prev) => [...newGenerations, ...prev]);
      setViewingImage(newGenerations[0]);

      addEntry({
        type: "image",
        model: selectedModel,
        promptPreview: prompt.trim().slice(0, 120),
        latencyMs: result.latencyMs,
        success: true,
        request: { model: selectedModel, prompt: prompt.trim(), aspectRatio, imageSize },
        response: {
          model: result.model,
          imageCount: result.images.length,
          textContent: result.textContent,
          latencyMs: result.latencyMs,
          usage: result.usage,
        },
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Image generation failed";
      setError(message);

      addEntry({
        type: "image",
        model: selectedModel,
        promptPreview: prompt.trim().slice(0, 120),
        latencyMs: 0,
        success: false,
        error: message,
        request: { model: selectedModel, prompt: prompt.trim(), aspectRatio, imageSize },
        response: null,
      });
    } finally {
      setLoading(false);
    }
  }, [selectedModel, prompt, aspectRatio, imageSize, addEntry]);

  const handleDownload = useCallback((record: GenerationRecord) => {
    const link = document.createElement("a");
    link.href = record.imageUrl;
    link.download = `generated-${record.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);

  const handleRemoveGeneration = useCallback((id: string) => {
    setGenerations((prev) => prev.filter((g) => g.id !== id));
    setViewingImage((prev) => (prev?.id === id ? null : prev));
  }, []);

  return (
    <div className="flex h-full flex-col">
      <PageHeader
        title="Image Lab"
        description="Generate images with AI models. Control aspect ratio, resolution, and more."
      />

      <div className="flex flex-1 overflow-hidden">
        {/* Left panel - Controls */}
        <div className="flex w-96 flex-col border-r border-border">
          <div className="flex-1 overflow-y-auto p-6">
            {/* Model selector */}
            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Model
                </label>
                <ModelSelector
                  value={selectedModel}
                  onChange={setSelectedModel}
                  filter={(m) => m.supportsImages}
                  placeholder="Select an image model..."
                />
              </div>

              {/* Prompt */}
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Prompt
                </label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe the image you want to generate..."
                  rows={5}
                  className="w-full resize-none rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              {/* Aspect Ratio */}
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Aspect Ratio
                </label>
                <select
                  value={aspectRatio}
                  onChange={(e) => setAspectRatio(e.target.value)}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  {ASPECT_RATIOS.map((ratio) => (
                    <option key={ratio} value={ratio}>
                      {ratio}
                    </option>
                  ))}
                </select>
              </div>

              {/* Image Size */}
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Image Size
                </label>
                <select
                  value={imageSize}
                  onChange={(e) => setImageSize(e.target.value)}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  {IMAGE_SIZES.map((size) => (
                    <option key={size.value} value={size.value}>
                      {size.label} ({size.value}px)
                    </option>
                  ))}
                </select>
              </div>

              {/* Generate button */}
              <button
                onClick={handleGenerate}
                disabled={loading || !selectedModel || !prompt.trim()}
                className={cn(
                  "flex w-full items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-colors",
                  "bg-primary text-primary-foreground hover:bg-primary/90",
                  "disabled:cursor-not-allowed disabled:opacity-50"
                )}
              >
                {loading ? (
                  <>
                    <LoadingSpinner className="h-4 w-4" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Generate Image
                  </>
                )}
              </button>

              {/* Show Code toggle */}
              <button
                type="button"
                onClick={() => setShowCode(!showCode)}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors border",
                  showCode
                    ? "bg-primary/10 text-primary border-primary/30"
                    : "border-border text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
              >
                <Code2 className="h-4 w-4" />
                Code
              </button>

              {/* Code snippet */}
              {showCode && (
                <CodeSnippet
                  title="Image Generation API Request"
                  {...imageSnippet({ model: selectedModel || "google/gemini-2.5-flash-image", prompt: prompt || "A beautiful landscape", aspectRatio })}
                  className="mt-4"
                />
              )}

              {/* Error */}
              {error && (
                <div className="flex items-start gap-2 rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2.5 text-sm text-red-400">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}
            </div>
          </div>

          {/* Thumbnail history grid */}
          {generations.length > 0 && (
            <div className="border-t border-border p-4">
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Generation History ({generations.length})
              </h3>
              <div className="grid max-h-48 grid-cols-4 gap-2 overflow-y-auto">
                {generations.map((gen) => (
                  <button
                    key={gen.id}
                    onClick={() => setViewingImage(gen)}
                    className={cn(
                      "group relative aspect-square overflow-hidden rounded-md border transition-all",
                      viewingImage?.id === gen.id
                        ? "border-primary ring-2 ring-primary/30"
                        : "border-border hover:border-primary/50"
                    )}
                  >
                    <img
                      src={gen.imageUrl}
                      alt={gen.prompt}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/20" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right panel - Image display */}
        <div className="flex flex-1 flex-col overflow-hidden">
          {viewingImage ? (
            <>
              {/* Image viewer */}
              <div className="relative flex flex-1 items-center justify-center overflow-auto bg-black/20 p-8">
                <img
                  src={viewingImage.imageUrl}
                  alt={viewingImage.prompt}
                  className="max-h-full max-w-full rounded-lg object-contain shadow-2xl"
                />

                {/* Navigation arrows */}
                {generations.length > 1 && (
                  <>
                    <button
                      onClick={() => {
                        const idx = generations.findIndex((g) => g.id === viewingImage.id);
                        if (idx > 0) setViewingImage(generations[idx - 1]);
                      }}
                      disabled={generations.findIndex((g) => g.id === viewingImage.id) === 0}
                      className="absolute left-4 rounded-full bg-card/80 p-2 text-foreground backdrop-blur-sm transition-colors hover:bg-card disabled:opacity-30"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => {
                        const idx = generations.findIndex((g) => g.id === viewingImage.id);
                        if (idx < generations.length - 1) setViewingImage(generations[idx + 1]);
                      }}
                      disabled={
                        generations.findIndex((g) => g.id === viewingImage.id) ===
                        generations.length - 1
                      }
                      className="absolute right-4 rounded-full bg-card/80 p-2 text-foreground backdrop-blur-sm transition-colors hover:bg-card disabled:opacity-30"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Stats bar */}
              <div className="flex items-center justify-between border-t border-border bg-card px-6 py-3">
                <div className="flex items-center gap-6 text-sm">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Cpu className="h-3.5 w-3.5" />
                    <span className="font-medium text-foreground">{viewingImage.model}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{formatLatency(viewingImage.latencyMs)}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <RatioIcon className="h-3.5 w-3.5" />
                    <span>{viewingImage.aspectRatio}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>{viewingImage.imageSize}px</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleDownload(viewingImage)}
                    className="flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-sm text-foreground transition-colors hover:bg-accent"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </button>
                  <button
                    onClick={() => handleRemoveGeneration(viewingImage.id)}
                    className="flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-sm text-red-400 transition-colors hover:bg-red-500/10"
                  >
                    <X className="h-3.5 w-3.5" />
                    Remove
                  </button>
                </div>
              </div>

              {/* Prompt display */}
              <div className="border-t border-border bg-card/50 px-6 py-3">
                <p className="text-xs font-medium text-muted-foreground">Prompt</p>
                <p className="mt-1 text-sm text-foreground">{viewingImage.prompt}</p>
                {viewingImage.description && (
                  <>
                    <p className="mt-2 text-xs font-medium text-muted-foreground">
                      Description
                    </p>
                    <p className="mt-1 text-sm text-foreground">{viewingImage.description}</p>
                  </>
                )}
              </div>
            </>
          ) : (
            /* Empty state */
            <div className="flex flex-1 flex-col items-center justify-center gap-4 text-muted-foreground">
              <div className="rounded-2xl bg-card p-6">
                <ImageIcon className="h-12 w-12 text-muted-foreground/50" />
              </div>
              <div className="text-center">
                <p className="text-lg font-medium text-foreground">No image generated yet</p>
                <p className="mt-1 text-sm">
                  Select a model, write a prompt, and click Generate to create an image.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

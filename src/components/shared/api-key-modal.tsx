"use client";

import { useState } from "react";
import { useSettingsStore } from "@/lib/stores/settings-store";
import { cn } from "@/lib/utils";
import { Key, Eye, EyeOff, Check, X, ExternalLink, Shield } from "lucide-react";

export function ApiKeyModal() {
  const { apiKey, hasKey, showKeyModal, setApiKey, clearApiKey, setShowKeyModal } =
    useSettingsStore();
  const [inputValue, setInputValue] = useState(apiKey);
  const [showKey, setShowKey] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<"success" | "error" | null>(null);

  if (!showKeyModal) return null;

  const handleSave = () => {
    setApiKey(inputValue);
    setShowKeyModal(false);
    setTestResult(null);
    // Force reload to re-fetch models with new key
    window.location.reload();
  };

  const handleClear = () => {
    clearApiKey();
    setInputValue("");
    setTestResult(null);
  };

  const handleTest = async () => {
    if (!inputValue.trim()) return;
    setTesting(true);
    setTestResult(null);
    try {
      const res = await fetch("https://openrouter.ai/api/v1/auth/key", {
        headers: { Authorization: `Bearer ${inputValue.trim()}` },
      });
      const data = await res.json();
      setTestResult(data.error ? "error" : "success");
    } catch {
      setTestResult("error");
    } finally {
      setTesting(false);
    }
  };

  const maskedKey = inputValue
    ? `${inputValue.slice(0, 12)}${"•".repeat(Math.max(0, inputValue.length - 16))}${inputValue.slice(-4)}`
    : "";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => setShowKeyModal(false)}
      />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-lg rounded-xl border border-border bg-card p-0 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-primary/10 p-2">
              <Key className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">API Configuration</h2>
              <p className="text-xs text-muted-foreground">
                by WorthDoing.ai
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowKeyModal(false)}
            className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-5 px-6 py-5">
          {/* Info */}
          <div className="flex items-start gap-3 rounded-lg border border-border bg-accent/30 p-4">
            <Shield className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <div className="text-xs leading-relaxed text-muted-foreground">
              <p>
                Your API key is stored <strong className="text-foreground">locally in your browser</strong> and
                never sent to any server other than OpenRouter.
              </p>
              <p className="mt-1">
                If no key is provided, the server&apos;s default key will be used (if configured).
              </p>
            </div>
          </div>

          {/* Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              OpenRouter API Key
            </label>
            <div className="relative">
              <input
                type={showKey ? "text" : "password"}
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  setTestResult(null);
                }}
                placeholder="sk-or-v1-..."
                className="w-full rounded-md border border-border bg-background px-4 py-2.5 pr-20 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1">
                <button
                  onClick={() => setShowKey(!showKey)}
                  className="rounded p-1 text-muted-foreground hover:text-foreground"
                  title={showKey ? "Hide key" : "Show key"}
                >
                  {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Status */}
            {hasKey && !inputValue && (
              <p className="text-xs text-amber-400">Key cleared — will use server default</p>
            )}
            {testResult === "success" && (
              <p className="flex items-center gap-1 text-xs text-emerald-400">
                <Check className="h-3 w-3" /> Key is valid and active
              </p>
            )}
            {testResult === "error" && (
              <p className="flex items-center gap-1 text-xs text-red-400">
                <X className="h-3 w-3" /> Invalid or expired key
              </p>
            )}
          </div>

          {/* Get key link */}
          <a
            href="https://openrouter.ai/settings/keys"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
          >
            Get an API key from OpenRouter
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-border px-6 py-4">
          <div className="flex items-center gap-2">
            <button
              onClick={handleTest}
              disabled={!inputValue.trim() || testing}
              className={cn(
                "rounded-md border border-border px-4 py-2 text-sm font-medium transition-colors",
                "hover:bg-accent disabled:cursor-not-allowed disabled:opacity-50"
              )}
            >
              {testing ? "Testing..." : "Test Key"}
            </button>
            {hasKey && (
              <button
                onClick={handleClear}
                className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-destructive"
              >
                Clear Key
              </button>
            )}
          </div>
          <button
            onClick={handleSave}
            className="rounded-md bg-primary px-6 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Save & Apply
          </button>
        </div>
      </div>
    </div>
  );
}

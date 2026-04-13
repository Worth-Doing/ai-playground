"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { usePlaygroundStore } from "@/lib/stores/playground-store";
import { useHistoryStore } from "@/lib/stores/history-store";
import { ModelSelector } from "@/components/shared/model-selector";
import { PageHeader } from "@/components/layout/page-header";
import { sendChatStream, sendChat } from "@/lib/api/client";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { MarkdownRenderer } from "@/components/shared/markdown-renderer";
import { CodeSnippet, chatSnippet } from "@/components/shared/code-snippet";
import { cn, formatLatency, formatCost } from "@/lib/utils";
import {
  Send,
  Square,
  Trash2,
  ChevronDown,
  ChevronRight,
  Bot,
  User,
  Settings2,
  AlertCircle,
  Zap,
  Clock,
  Coins,
  Hash,
  Code2,
} from "lucide-react";
import type { ChatMessage } from "@/types/chat";
import type { ChatUsage } from "@/types/chat";

interface ResponseStats {
  usage: ChatUsage | null;
  latencyMs: number;
}

export default function PlaygroundPage() {
  const {
    model,
    messages,
    settings,
    systemPrompt,
    isGenerating,
    streamContent,
    setModel,
    setSystemPrompt,
    addMessage,
    updateLastAssistant,
    clearMessages,
    setSettings,
    setIsGenerating,
    setStreamContent,
    appendStreamContent,
  } = usePlaygroundStore();

  const addEntry = useHistoryStore((s) => s.addEntry);

  const [userInput, setUserInput] = useState("");
  const [systemPromptOpen, setSystemPromptOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastStats, setLastStats] = useState<ResponseStats | null>(null);
  const [showCode, setShowCode] = useState(false);

  const abortControllerRef = useRef<AbortController | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll to bottom when messages or streaming content change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streamContent]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [userInput]);

  const handleStop = useCallback(() => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsGenerating(false);
  }, [setIsGenerating]);

  const handleSend = useCallback(async () => {
    const trimmed = userInput.trim();
    if (!trimmed || !model || isGenerating) return;

    setError(null);
    setUserInput("");
    setLastStats(null);

    // Build messages array
    const apiMessages: ChatMessage[] = [];
    if (systemPrompt.trim()) {
      apiMessages.push({ role: "system", content: systemPrompt.trim() });
    }
    messages.forEach((m) => apiMessages.push({ ...m }));
    apiMessages.push({ role: "user", content: trimmed });

    // Add user message to store
    addMessage({ role: "user", content: trimmed });
    // Add placeholder assistant message
    addMessage({ role: "assistant", content: "" });

    setIsGenerating(true);
    setStreamContent("");

    const requestParams = {
      model,
      messages: apiMessages,
      temperature: settings.temperature,
      max_tokens: settings.maxTokens,
      top_p: settings.topP,
      frequency_penalty: settings.frequencyPenalty,
      presence_penalty: settings.presencePenalty,
    };

    if (settings.stream) {
      // Streaming mode
      const controller = new AbortController();
      abortControllerRef.current = controller;

      try {
        let accumulated = "";
        await sendChatStream(
          { ...requestParams, stream: true },
          (chunk) => {
            accumulated += chunk;
            appendStreamContent(chunk);
            updateLastAssistant(accumulated);
          },
          (usage, latencyMs) => {
            setLastStats({ usage, latencyMs });
            addEntry({
              type: "chat",
              model,
              promptPreview: trimmed.slice(0, 100),
              latencyMs,
              success: true,
              request: requestParams,
              response: { content: accumulated, usage },
            });
          },
          controller.signal
        );
      } catch (err: unknown) {
        if (err instanceof Error && err.name === "AbortError") {
          // User cancelled - keep partial content
        } else {
          const errorMsg = err instanceof Error ? err.message : "Stream failed";
          setError(errorMsg);
          updateLastAssistant(`Error: ${errorMsg}`);
          addEntry({
            type: "chat",
            model,
            promptPreview: trimmed.slice(0, 100),
            latencyMs: 0,
            success: false,
            error: errorMsg,
            request: requestParams,
            response: null,
          });
        }
      } finally {
        setIsGenerating(false);
        setStreamContent("");
        abortControllerRef.current = null;
      }
    } else {
      // Non-streaming mode
      try {
        const response = await sendChat(requestParams);
        updateLastAssistant(response.content);
        setLastStats({ usage: response.usage, latencyMs: response.latencyMs });
        addEntry({
          type: "chat",
          model,
          promptPreview: trimmed.slice(0, 100),
          latencyMs: response.latencyMs,
          success: true,
          request: requestParams,
          response,
        });
      } catch (err: unknown) {
        const errorMsg = err instanceof Error ? err.message : "Request failed";
        setError(errorMsg);
        updateLastAssistant(`Error: ${errorMsg}`);
        addEntry({
          type: "chat",
          model,
          promptPreview: trimmed.slice(0, 100),
          latencyMs: 0,
          success: false,
          error: errorMsg,
          request: requestParams,
          response: null,
        });
      } finally {
        setIsGenerating(false);
      }
    }
  }, [
    userInput,
    model,
    isGenerating,
    systemPrompt,
    messages,
    settings,
    addMessage,
    updateLastAssistant,
    setIsGenerating,
    setStreamContent,
    appendStreamContent,
    addEntry,
  ]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleClear = () => {
    clearMessages();
    setError(null);
    setLastStats(null);
    setStreamContent("");
  };

  // Filter out empty assistant placeholder messages for display
  const displayMessages = messages.filter(
    (m, i) => !(m.role === "assistant" && m.content === "" && i === messages.length - 1 && isGenerating)
  );

  return (
    <div className="flex h-screen flex-col">
      <PageHeader
        title="Chat Playground"
        description="Interact with AI models in real-time"
      />

      <div className="flex flex-1 overflow-hidden">
        {/* Left panel - Main chat area */}
        <div className="flex flex-1 flex-col overflow-hidden">
          {/* System prompt (collapsible) */}
          <div className="border-b border-border">
            <button
              type="button"
              onClick={() => setSystemPromptOpen(!systemPromptOpen)}
              className="flex w-full items-center gap-2 px-6 py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {systemPromptOpen ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
              System Prompt
              {systemPrompt.trim() && (
                <span className="ml-2 rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-medium text-primary">
                  Active
                </span>
              )}
            </button>
            {systemPromptOpen && (
              <div className="px-6 pb-4">
                <textarea
                  value={systemPrompt}
                  onChange={(e) => setSystemPrompt(e.target.value)}
                  placeholder="You are a helpful assistant..."
                  rows={3}
                  className="w-full resize-none rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            )}
          </div>

          {/* Conversation history */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            {messages.length === 0 && !isGenerating ? (
              <div className="flex h-full flex-col items-center justify-center gap-3">
                <Bot className="h-12 w-12 text-muted-foreground/40" />
                <p className="text-sm text-muted-foreground">
                  Start a conversation by typing a message below.
                </p>
                {!model && (
                  <p className="text-xs text-muted-foreground/60">
                    Select a model from the settings panel to begin.
                  </p>
                )}
              </div>
            ) : (
              <div className="mx-auto max-w-3xl space-y-4">
                {displayMessages.map((msg, idx) => (
                  <MessageBubble key={idx} message={msg} />
                ))}
                {/* Show streaming assistant message */}
                {isGenerating && streamContent && (
                  <MessageBubble
                    message={{ role: "assistant", content: streamContent }}
                    isStreaming
                  />
                )}
                {/* Show loading indicator when generating but no content yet */}
                {isGenerating && !streamContent && settings.stream && (
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15">
                      <Bot className="h-4 w-4 text-primary" />
                    </div>
                    <div className="rounded-lg bg-card px-4 py-3">
                      <LoadingSpinner className="h-4 w-4" />
                    </div>
                  </div>
                )}
                {/* Non-streaming loading */}
                {isGenerating && !settings.stream && (
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15">
                      <Bot className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex items-center gap-2 rounded-lg bg-card px-4 py-3">
                      <LoadingSpinner className="h-4 w-4" />
                      <span className="text-sm text-muted-foreground">
                        Generating response...
                      </span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Error display */}
          {error && (
            <div className="mx-6 mb-2 flex items-center gap-2 rounded-md border border-destructive/50 bg-destructive/10 px-4 py-2">
              <AlertCircle className="h-4 w-4 shrink-0 text-destructive" />
              <p className="text-sm text-destructive">{error}</p>
              <button
                onClick={() => setError(null)}
                className="ml-auto text-xs text-destructive hover:underline"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Code snippet */}
          {showCode && (() => {
            const apiMessages: { role: string; content: string }[] = [];
            if (systemPrompt.trim()) apiMessages.push({ role: "system", content: systemPrompt.trim() });
            const userMsgs = messages.filter(m => m.role === "user");
            if (userMsgs.length > 0) {
              userMsgs.forEach(m => apiMessages.push({ role: m.role, content: m.content }));
            } else {
              apiMessages.push({ role: "user", content: "Your message here..." });
            }
            const snippets = chatSnippet({
              model: model || "openai/gpt-4o-mini",
              messages: apiMessages,
              temperature: settings.temperature,
              max_tokens: settings.maxTokens,
              stream: settings.stream,
            });
            return (
              <div className="border-t border-border px-6 py-3">
                <CodeSnippet
                  title="API Request"
                  curl={snippets.curl}
                  python={snippets.python}
                  node={snippets.node}
                />
              </div>
            );
          })()}

          {/* Input area */}
          <div className="border-t border-border px-6 py-4">
            <div className="mx-auto flex max-w-3xl gap-3">
              <textarea
                ref={textareaRef}
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={
                  model
                    ? "Type your message... (Enter to send, Shift+Enter for newline)"
                    : "Select a model to start chatting..."
                }
                disabled={!model || isGenerating}
                rows={1}
                className={cn(
                  "flex-1 resize-none rounded-md border border-border bg-background px-4 py-3 text-sm text-foreground",
                  "placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                  "disabled:cursor-not-allowed disabled:opacity-50"
                )}
              />
              {isGenerating ? (
                <button
                  onClick={handleStop}
                  className="flex h-[46px] shrink-0 items-center gap-2 rounded-md bg-destructive px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-destructive/90"
                >
                  <Square className="h-4 w-4" />
                  Stop
                </button>
              ) : (
                <button
                  onClick={handleSend}
                  disabled={!userInput.trim() || !model}
                  className={cn(
                    "flex h-[46px] shrink-0 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors",
                    "hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
                  )}
                >
                  <Send className="h-4 w-4" />
                  Send
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right panel - Settings sidebar */}
        <div className="hidden w-[320px] shrink-0 flex-col overflow-y-auto border-l border-border lg:flex">
          <div className="flex items-center gap-2 border-b border-border px-5 py-4">
            <Settings2 className="h-4 w-4 text-muted-foreground" />
            <h2 className="text-sm font-semibold text-foreground">Settings</h2>
          </div>

          <div className="flex-1 space-y-6 p-5">
            {/* Model selector */}
            <div className="space-y-2">
              <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Model
              </label>
              <ModelSelector
                value={model}
                onChange={setModel}
                filter={(m) => m.supportsChat}
                placeholder="Select a chat model..."
              />
            </div>

            {/* Temperature */}
            <SettingsSlider
              label="Temperature"
              value={settings.temperature}
              min={0}
              max={2}
              step={0.1}
              onChange={(v) => setSettings({ temperature: v })}
            />

            {/* Max Tokens */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Max Tokens
                </label>
                <span className="text-xs tabular-nums text-muted-foreground">
                  {settings.maxTokens}
                </span>
              </div>
              <input
                type="number"
                value={settings.maxTokens}
                onChange={(e) =>
                  setSettings({
                    maxTokens: Math.max(1, parseInt(e.target.value) || 1),
                  })
                }
                min={1}
                max={128000}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            {/* Top P */}
            <SettingsSlider
              label="Top P"
              value={settings.topP}
              min={0}
              max={1}
              step={0.01}
              onChange={(v) => setSettings({ topP: v })}
            />

            {/* Frequency Penalty */}
            <SettingsSlider
              label="Frequency Penalty"
              value={settings.frequencyPenalty}
              min={-2}
              max={2}
              step={0.1}
              onChange={(v) => setSettings({ frequencyPenalty: v })}
            />

            {/* Presence Penalty */}
            <SettingsSlider
              label="Presence Penalty"
              value={settings.presencePenalty}
              min={-2}
              max={2}
              step={0.1}
              onChange={(v) => setSettings({ presencePenalty: v })}
            />

            {/* Streaming toggle */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap className="h-3.5 w-3.5 text-muted-foreground" />
                <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Streaming
                </label>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.stream}
                onClick={() => setSettings({ stream: !settings.stream })}
                className={cn(
                  "relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full transition-colors",
                  settings.stream ? "bg-primary" : "bg-accent"
                )}
              >
                <span
                  className={cn(
                    "inline-block h-3.5 w-3.5 rounded-full bg-white shadow-sm transition-transform",
                    settings.stream ? "translate-x-4.5" : "translate-x-0.5"
                  )}
                />
              </button>
            </div>

            {/* Show code toggle */}
            <button
              onClick={() => setShowCode(!showCode)}
              className={cn(
                "flex w-full items-center justify-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium transition-colors",
                showCode
                  ? "bg-primary/10 text-primary border-primary/30"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              <Code2 className="h-4 w-4" />
              {showCode ? "Hide Code" : "Show Code"}
            </button>

            {/* Clear conversation */}
            <button
              onClick={handleClear}
              disabled={messages.length === 0}
              className={cn(
                "flex w-full items-center justify-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium transition-colors",
                "text-muted-foreground hover:bg-accent hover:text-foreground",
                "disabled:cursor-not-allowed disabled:opacity-50"
              )}
            >
              <Trash2 className="h-4 w-4" />
              Clear Conversation
            </button>

            {/* Last response stats */}
            {lastStats && (
              <div className="space-y-2 rounded-md border border-border bg-accent/30 p-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Last Response
                </h3>
                <div className="space-y-2">
                  {lastStats.usage && (
                    <>
                      <StatRow
                        icon={Hash}
                        label="Prompt Tokens"
                        value={lastStats.usage.prompt_tokens.toLocaleString()}
                      />
                      <StatRow
                        icon={Hash}
                        label="Completion Tokens"
                        value={lastStats.usage.completion_tokens.toLocaleString()}
                      />
                      <StatRow
                        icon={Hash}
                        label="Total Tokens"
                        value={lastStats.usage.total_tokens.toLocaleString()}
                      />
                    </>
                  )}
                  <StatRow
                    icon={Clock}
                    label="Latency"
                    value={formatLatency(lastStats.latencyMs)}
                  />
                  {lastStats.usage?.cost !== undefined && (
                    <StatRow
                      icon={Coins}
                      label="Cost"
                      value={formatCost(lastStats.usage.cost)}
                    />
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Sub-components                                                            */
/* -------------------------------------------------------------------------- */

function MessageBubble({
  message,
  isStreaming,
}: {
  message: ChatMessage;
  isStreaming?: boolean;
}) {
  const isUser = message.role === "user";
  const isError = message.role === "assistant" && message.content.startsWith("Error:");

  return (
    <div className={cn("flex items-start gap-3", isUser && "flex-row-reverse")}>
      <div
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
          isUser ? "bg-primary/15" : "bg-primary/15"
        )}
      >
        {isUser ? (
          <User className="h-4 w-4 text-primary" />
        ) : (
          <Bot className="h-4 w-4 text-primary" />
        )}
      </div>
      <div
        className={cn(
          "max-w-[80%] rounded-lg px-4 py-3",
          isUser
            ? "bg-primary text-primary-foreground"
            : isError
              ? "border border-destructive/30 bg-destructive/10 text-destructive"
              : "bg-card text-foreground"
        )}
      >
        <div className="mb-1 text-[10px] font-medium uppercase tracking-wider opacity-60">
          {isUser ? "You" : "Assistant"}
        </div>
        <div className="text-sm leading-relaxed">
          {isUser ? (
            <div className="whitespace-pre-wrap">{message.content}</div>
          ) : (
            <MarkdownRenderer content={message.content} />
          )}
          {isStreaming && (
            <span className="ml-0.5 inline-block h-4 w-1.5 animate-pulse bg-primary" />
          )}
        </div>
      </div>
    </div>
  );
}

function SettingsSlider({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {label}
        </label>
        <span className="text-xs tabular-nums text-muted-foreground">
          {value.toFixed(step < 0.1 ? 2 : 1)}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-accent accent-primary [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow-md"
      />
      <div className="flex justify-between text-[10px] text-muted-foreground/60">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}

function StatRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Clock;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between text-xs">
      <span className="flex items-center gap-1.5 text-muted-foreground">
        <Icon className="h-3 w-3" />
        {label}
      </span>
      <span className="font-medium tabular-nums text-foreground">{value}</span>
    </div>
  );
}

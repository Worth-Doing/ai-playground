import { create } from "zustand";
import type { ChatMessage, PlaygroundSettings } from "@/types/chat";

interface PlaygroundState {
  model: string;
  messages: ChatMessage[];
  settings: PlaygroundSettings;
  systemPrompt: string;
  isGenerating: boolean;
  streamContent: string;

  setModel: (model: string) => void;
  setSystemPrompt: (prompt: string) => void;
  addMessage: (msg: ChatMessage) => void;
  updateLastAssistant: (content: string) => void;
  clearMessages: () => void;
  setSettings: (settings: Partial<PlaygroundSettings>) => void;
  setIsGenerating: (generating: boolean) => void;
  setStreamContent: (content: string) => void;
  appendStreamContent: (chunk: string) => void;
}

const defaultSettings: PlaygroundSettings = {
  temperature: 1.0,
  maxTokens: 2048,
  topP: 1.0,
  frequencyPenalty: 0,
  presencePenalty: 0,
  stream: true,
};

export const usePlaygroundStore = create<PlaygroundState>((set) => ({
  model: "",
  messages: [],
  settings: { ...defaultSettings },
  systemPrompt: "",
  isGenerating: false,
  streamContent: "",

  setModel: (model) => set({ model }),
  setSystemPrompt: (systemPrompt) => set({ systemPrompt }),

  addMessage: (msg) =>
    set((s) => ({ messages: [...s.messages, msg] })),

  updateLastAssistant: (content) =>
    set((s) => {
      const msgs = [...s.messages];
      const lastIdx = msgs.length - 1;
      if (lastIdx >= 0 && msgs[lastIdx].role === "assistant") {
        msgs[lastIdx] = { ...msgs[lastIdx], content };
      }
      return { messages: msgs };
    }),

  clearMessages: () => set({ messages: [], streamContent: "" }),

  setSettings: (patch) =>
    set((s) => ({ settings: { ...s.settings, ...patch } })),

  setIsGenerating: (isGenerating) => set({ isGenerating }),
  setStreamContent: (streamContent) => set({ streamContent }),
  appendStreamContent: (chunk) =>
    set((s) => ({ streamContent: s.streamContent + chunk })),
}));

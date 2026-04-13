"use client";

import { create } from "zustand";

const STORAGE_KEY = "ai-playground-api-key";

interface SettingsState {
  apiKey: string;
  hasKey: boolean;
  showKeyModal: boolean;
  setApiKey: (key: string) => void;
  clearApiKey: () => void;
  setShowKeyModal: (show: boolean) => void;
  loadFromStorage: () => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  apiKey: "",
  hasKey: false,
  showKeyModal: false,

  setApiKey: (apiKey) => {
    const hasKey = apiKey.trim().length > 0;
    set({ apiKey: apiKey.trim(), hasKey });
    if (typeof window !== "undefined") {
      if (hasKey) {
        localStorage.setItem(STORAGE_KEY, apiKey.trim());
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  },

  clearApiKey: () => {
    set({ apiKey: "", hasKey: false });
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY);
    }
  },

  setShowKeyModal: (showKeyModal) => set({ showKeyModal }),

  loadFromStorage: () => {
    if (typeof window === "undefined") return;
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      set({ apiKey: saved, hasKey: true });
    }
  },
}));

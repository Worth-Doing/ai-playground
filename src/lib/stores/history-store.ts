import { create } from "zustand";
import type { HistoryEntry, RequestType } from "@/types/history";
import { generateId } from "@/lib/utils";

const MAX_HISTORY = 200;
const STORAGE_KEY = "ai-playground-history";

interface HistoryState {
  entries: HistoryEntry[];
  addEntry: (entry: Omit<HistoryEntry, "id" | "timestamp">) => void;
  removeEntry: (id: string) => void;
  clearHistory: () => void;
  getByType: (type: RequestType) => HistoryEntry[];
  loadFromStorage: () => void;
}

export const useHistoryStore = create<HistoryState>((set, get) => ({
  entries: [],

  addEntry: (entry) => {
    const newEntry: HistoryEntry = {
      ...entry,
      id: generateId(),
      timestamp: Date.now(),
    };
    set((state) => {
      const entries = [newEntry, ...state.entries].slice(0, MAX_HISTORY);
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
        } catch {
          // storage full
        }
      }
      return { entries };
    });
  },

  removeEntry: (id) => {
    set((state) => {
      const entries = state.entries.filter((e) => e.id !== id);
      if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
      }
      return { entries };
    });
  },

  clearHistory: () => {
    set({ entries: [] });
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY);
    }
  },

  getByType: (type) => get().entries.filter((e) => e.type === type),

  loadFromStorage: () => {
    if (typeof window === "undefined") return;
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (data) {
        set({ entries: JSON.parse(data) });
      }
    } catch {
      // corrupted data
    }
  },
}));

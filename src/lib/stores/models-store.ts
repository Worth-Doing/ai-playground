import { create } from "zustand";
import type { NormalizedModel, ModelFilters, ModelCategory } from "@/types/models";

interface ModelsState {
  models: NormalizedModel[];
  loading: boolean;
  error: string | null;
  filters: ModelFilters;
  selectedModel: NormalizedModel | null;

  setModels: (models: NormalizedModel[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setSearch: (search: string) => void;
  setCategory: (category: ModelCategory) => void;
  setProvider: (provider: string) => void;
  setMinContext: (ctx: number | null) => void;
  setMaxPrice: (price: number | null) => void;
  setSelectedModel: (model: NormalizedModel | null) => void;
  resetFilters: () => void;
  filteredModels: () => NormalizedModel[];
  providers: () => string[];
}

const defaultFilters: ModelFilters = {
  search: "",
  category: "all",
  provider: "",
  minContext: null,
  maxPrice: null,
};

export const useModelsStore = create<ModelsState>((set, get) => ({
  models: [],
  loading: false,
  error: null,
  filters: { ...defaultFilters },
  selectedModel: null,

  setModels: (models) => set({ models }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  setSearch: (search) => set((s) => ({ filters: { ...s.filters, search } })),
  setCategory: (category) => set((s) => ({ filters: { ...s.filters, category } })),
  setProvider: (provider) => set((s) => ({ filters: { ...s.filters, provider } })),
  setMinContext: (minContext) => set((s) => ({ filters: { ...s.filters, minContext } })),
  setMaxPrice: (maxPrice) => set((s) => ({ filters: { ...s.filters, maxPrice } })),
  setSelectedModel: (selectedModel) => set({ selectedModel }),
  resetFilters: () => set({ filters: { ...defaultFilters } }),

  providers: () => {
    const providers = new Set(get().models.map((m) => m.provider));
    return Array.from(providers).sort();
  },

  filteredModels: () => {
    const { models, filters } = get();
    return models.filter((m) => {
      if (filters.search) {
        const q = filters.search.toLowerCase();
        if (
          !m.id.toLowerCase().includes(q) &&
          !m.name.toLowerCase().includes(q) &&
          !m.provider.toLowerCase().includes(q) &&
          !m.description.toLowerCase().includes(q)
        )
          return false;
      }

      if (filters.category !== "all") {
        switch (filters.category) {
          case "chat": if (!m.supportsChat) return false; break;
          case "embedding": if (!m.supportsEmbeddings) return false; break;
          case "image": if (!m.supportsImages) return false; break;
          case "vision": if (!m.supportsVision) return false; break;
          case "audio": if (!m.supportsAudio) return false; break;
          case "reasoning": if (!m.supportsReasoning) return false; break;
          case "free": if (!m.isFree) return false; break;
        }
      }

      if (filters.provider && m.provider !== filters.provider) return false;
      if (filters.minContext && m.contextWindow < filters.minContext) return false;
      if (filters.maxPrice !== null && m.pricing.prompt > filters.maxPrice) return false;

      return true;
    });
  },
}));

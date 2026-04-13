"use client";

import { useEffect } from "react";
import { useHistoryStore } from "@/lib/stores/history-store";

export function useHistoryInit() {
  const loadFromStorage = useHistoryStore((s) => s.loadFromStorage);
  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);
}

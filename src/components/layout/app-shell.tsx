"use client";

import { useEffect } from "react";
import { Sidebar } from "./sidebar";
import { ApiKeyModal } from "@/components/shared/api-key-modal";
import { useHistoryInit } from "@/hooks/use-history";
import { useModels } from "@/hooks/use-models";
import { useSettingsStore } from "@/lib/stores/settings-store";
import { useThemeStore } from "@/lib/stores/theme-store";
import type { ReactNode } from "react";

export function AppShell({ children }: { children: ReactNode }) {
  useHistoryInit();
  useModels();

  const loadSettings = useSettingsStore((s) => s.loadFromStorage);
  const loadTheme = useThemeStore((s) => s.loadFromStorage);

  useEffect(() => {
    loadSettings();
    loadTheme();
  }, [loadSettings, loadTheme]);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="pl-64">
        <div className="min-h-screen">{children}</div>
      </main>
      <ApiKeyModal />
    </div>
  );
}

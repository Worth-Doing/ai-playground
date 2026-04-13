"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useSettingsStore } from "@/lib/stores/settings-store";
import { useThemeStore } from "@/lib/stores/theme-store";
import {
  Home,
  Search,
  MessageSquare,
  GitCompare,
  Binary,
  ImageIcon,
  History,
  Sparkles,
  Key,
  DollarSign,
  Sun,
  Moon,
} from "lucide-react";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/models", label: "Model Explorer", icon: Search },
  { href: "/playground", label: "Chat Playground", icon: MessageSquare },
  { href: "/compare", label: "Compare Lab", icon: GitCompare },
  { href: "/embeddings", label: "Embeddings Lab", icon: Binary },
  { href: "/images", label: "Image Lab", icon: ImageIcon },
  { href: "/costs", label: "Cost Tracker", icon: DollarSign },
  { href: "/history", label: "History", icon: History },
];

export function Sidebar() {
  const pathname = usePathname();
  const { hasKey, setShowKeyModal } = useSettingsStore();
  const { theme, toggleTheme } = useThemeStore();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-border bg-card">
      <div className="flex h-16 items-center gap-2 border-b border-border px-5">
        <Sparkles className="h-6 w-6 text-primary" />
        <div className="flex flex-col">
          <span className="text-sm font-bold text-foreground">AI Playground</span>
          <span className="text-[10px] font-medium text-muted-foreground">
            by WorthDoing.ai
          </span>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-2 border-t border-border p-4">
        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className={cn(
            "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
            "text-muted-foreground hover:bg-accent hover:text-foreground"
          )}
        >
          {theme === "light" ? (
            <Moon className="h-4 w-4 shrink-0" />
          ) : (
            <Sun className="h-4 w-4 shrink-0" />
          )}
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </button>

        {/* API Key button */}
        <button
          onClick={() => setShowKeyModal(true)}
          className={cn(
            "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
            "text-muted-foreground hover:bg-accent hover:text-foreground"
          )}
        >
          <Key className="h-4 w-4 shrink-0" />
          API Key
          <span
            className={cn(
              "ml-auto h-2 w-2 rounded-full",
              hasKey ? "bg-emerald-500" : "bg-amber-500"
            )}
          />
        </button>

        <div className="rounded-lg bg-accent/50 p-3">
          <p className="text-xs text-muted-foreground">
            Powered by OpenRouter API
          </p>
          <p className="mt-1 text-[10px] text-muted-foreground/60">
            350+ models · 55 providers
          </p>
        </div>
      </div>
    </aside>
  );
}

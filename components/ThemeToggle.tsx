"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const Icon = theme === "light" ? Moon : Sun;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="focus-ring grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-brand-electric hover:text-brand-blue dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
      aria-label="Toggle light and dark theme"
      title="Toggle theme"
    >
      <Icon className="h-4 w-4" />
    </button>
  );
}

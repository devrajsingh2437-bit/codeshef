"use client";

import * as React from "react";
import { useContestStore } from "@/core/store/useContestStore";

export default function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const theme = useContestStore((state) => state.theme);

  React.useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200 selection:bg-amber-500/20 selection:text-amber-500">
      {children}
    </div>
  );
}

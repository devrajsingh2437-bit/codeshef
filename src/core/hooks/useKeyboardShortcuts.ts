"use client";

import { useEffect } from "react";
import { useContestStore } from "@/core/store/useContestStore";

interface ShortcutConfig {
  key: string;
  altKey?: boolean;
  ctrlKey?: boolean;
  action: () => void;
}

export function useKeyboardShortcuts(
  setActiveTab: (tab: "dashboard" | "leaderboard" | "submissions" | "participants" | "control") => void
) {
  const {
    toggleSimulation,
    undoLastRejudge,
    theme,
    setTheme,
    freezeLeaderboard,
    setFreezeLeaderboard,
  } = useContestStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // We only trigger if Alt key is pressed (to prevent interfering with regular typing)
      if (!e.altKey) return;

      const key = e.key.toLowerCase();

      switch (key) {
        // Navigation Shortcuts
        case "d":
          e.preventDefault();
          setActiveTab("dashboard");
          break;
        case "l":
          e.preventDefault();
          setActiveTab("leaderboard");
          break;
        case "s":
          e.preventDefault();
          setActiveTab("submissions");
          break;
        case "p":
          e.preventDefault();
          setActiveTab("participants");
          break;
        case "c":
          e.preventDefault();
          setActiveTab("control");
          break;

        // Action Shortcuts
        case " ": // Space
          e.preventDefault();
          toggleSimulation();
          break;
        case "u":
          e.preventDefault();
          undoLastRejudge();
          break;
        case "t":
          e.preventDefault();
          setTheme(theme === "dark" ? "light" : "dark");
          break;
        case "f":
          e.preventDefault();
          setFreezeLeaderboard(!freezeLeaderboard);
          break;
        default:
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    setActiveTab,
    toggleSimulation,
    undoLastRejudge,
    theme,
    setTheme,
    freezeLeaderboard,
    setFreezeLeaderboard,
  ]);
}

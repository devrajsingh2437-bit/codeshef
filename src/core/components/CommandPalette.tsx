"use client";

import * as React from "react";
import { useContestStore } from "@/core/store/useContestStore";
import { TabType } from "./Shell";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  LayoutDashboard,
  Trophy,
  Activity as ActivityIcon,
  Users,
  Settings as SettingsIcon,
  Sun,
  Moon,
  Play,
  Pause,
  RotateCcw,
  BadgeAlert,
  Lock,
  Unlock,
  CornerDownLeft,
} from "lucide-react";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  setActiveTab: (tab: TabType) => void;
}

interface CommandItem {
  id: string;
  category: string;
  title: string;
  subtitle?: string;
  icon: React.ComponentType<any>;
  action: () => void;
  shortcut?: string[];
}

export default function CommandPalette({ isOpen, onClose, setActiveTab }: CommandPaletteProps) {
  const {
    status,
    isSimulating,
    theme,
    freezeLeaderboard,
    participants,
    setTheme,
    toggleSimulation,
    resetContest,
    setFreezeLeaderboard,
  } = useContestStore();

  const [query, setQuery] = React.useState("");
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const inputRef = React.useRef<HTMLInputElement>(null);

  // Focus input when palette opens
  React.useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Handle escape, arrow keys, and enter selection
  React.useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (filteredItems[selectedIndex]) {
          filteredItems[selectedIndex].action();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  // Base list of static command items
  const commands = React.useMemo<CommandItem[]>(() => {
    const list: CommandItem[] = [
      // Navigation
      {
        id: "nav-dash",
        category: "Navigation",
        title: "Go to Contest Dashboard",
        subtitle: "Contest overview, statistics, and charts",
        icon: LayoutDashboard,
        action: () => {
          setActiveTab("dashboard");
          onClose();
        },
        shortcut: ["Alt", "D"],
      },
      {
        id: "nav-standings",
        category: "Navigation",
        title: "Go to Live Standings",
        subtitle: "Contest rankings, problem matrices, and leaderboard",
        icon: Trophy,
        action: () => {
          setActiveTab("leaderboard");
          onClose();
        },
        shortcut: ["Alt", "L"],
      },
      {
        id: "nav-submissions",
        category: "Navigation",
        title: "Go to Submission Feed",
        subtitle: "View the real-time incoming submission logs",
        icon: ActivityIcon,
        action: () => {
          setActiveTab("submissions");
          onClose();
        },
        shortcut: ["Alt", "S"],
      },
      {
        id: "nav-participants",
        category: "Navigation",
        title: "Go to Participant Hub",
        subtitle: "Search, filter, and review college participants",
        icon: Users,
        action: () => {
          setActiveTab("participants");
          onClose();
        },
        shortcut: ["Alt", "P"],
      },
      {
        id: "nav-control",
        category: "Navigation",
        title: "Go to Control Center",
        subtitle: "Configure simulator, clock, and trigger rejudges",
        icon: SettingsIcon,
        action: () => {
          setActiveTab("control");
          onClose();
        },
        shortcut: ["Alt", "C"],
      },

      // Simulator Controls
      {
        id: "sim-toggle",
        category: "Simulator Controls",
        title: isSimulating ? "Pause Submission Simulator" : "Start Submission Simulator",
        subtitle: isSimulating ? "Pause mock real-time submission generation" : "Resume mock real-time submission generation",
        icon: isSimulating ? Pause : Play,
        action: () => {
          toggleSimulation();
          onClose();
        },
        shortcut: ["Alt", "Space"],
      },
      {
        id: "sim-reset",
        category: "Simulator Controls",
        title: "Reset Contest Simulation",
        subtitle: "Wipe all current submissions and restore default state",
        icon: RotateCcw,
        action: () => {
          if (confirm("Are you sure you want to reset all contest data? This cannot be undone.")) {
            resetContest();
            onClose();
          }
        },
      },

      // Leaderboard Freeze
      {
        id: "leaderboard-freeze",
        category: "Contest Rules",
        title: freezeLeaderboard ? "Unfreeze Live Leaderboard" : "Freeze Leaderboard Display",
        subtitle: freezeLeaderboard ? "Resume public updates to standings" : "Lock rankings publicly and obscure freeze window submissions",
        icon: freezeLeaderboard ? Unlock : Lock,
        action: () => {
          setFreezeLeaderboard(!freezeLeaderboard);
          onClose();
        },
        shortcut: ["Alt", "F"],
      },

      // Theme
      {
        id: "theme-toggle",
        category: "Preferences",
        title: theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
        subtitle: `Change visual appearance to ${theme === "dark" ? "light" : "dark"} theme`,
        icon: theme === "dark" ? Sun : Moon,
        action: () => {
          setTheme(theme === "dark" ? "light" : "dark");
          onClose();
        },
        shortcut: ["Alt", "T"],
      },
    ];

    return list;
  }, [isSimulating, freezeLeaderboard, theme, setActiveTab, toggleSimulation, resetContest, setFreezeLeaderboard, setTheme, onClose]);

  // Derived list combining commands and filtered participants
  const filteredItems = React.useMemo<CommandItem[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;

    // Filter standard commands
    const matchingCommands = commands.filter(
      (cmd) => cmd.title.toLowerCase().includes(q) || cmd.category.toLowerCase().includes(q)
    );

    // Search and append participants
    const matchingParticipants = participants
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.institution.toLowerCase().includes(q)
      )
      .slice(0, 5)
      .map((p) => ({
        id: `participant-${p.id}`,
        category: "Participants Quick Search",
        title: `${p.name} (#${p.rank})`,
        subtitle: `${p.institution} • ${p.solvedCount} Solved • ${p.totalPenalty} min penalty`,
        icon: Users,
        action: () => {
          setActiveTab("participants");
          onClose();
        },
        shortcut: undefined,
      }));

    return [...matchingCommands, ...matchingParticipants];
  }, [commands, query, participants, setActiveTab, onClose]);

  // Reset index if bounds are exceeded
  React.useEffect(() => {
    setSelectedIndex((prev) => (prev >= filteredItems.length ? 0 : prev));
  }, [filteredItems]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/60 dark:bg-slate-950/80 backdrop-blur-md"
        />

        {/* Console Body */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: -10 }}
          transition={{ type: "spring", stiffness: 350, damping: 30 }}
          className="relative w-full max-w-xl rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[60vh]"
        >
          {/* Search Header */}
          <div className="flex items-center space-x-3 px-4 py-3.5 border-b border-slate-100 dark:border-slate-800/60">
            <Search className="h-4.5 w-4.5 text-slate-400 dark:text-slate-550 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Type a command or participant username..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-transparent border-0 text-sm focus:outline-none text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 font-medium"
            />
            <kbd className="hidden sm:inline-flex items-center h-5 select-none rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-1.5 font-mono text-[9px] font-bold text-slate-400 dark:text-slate-550">
              ESC
            </kbd>
          </div>

          {/* Results Area */}
          <div className="flex-1 overflow-y-auto p-2">
            {filteredItems.length === 0 ? (
              <div className="py-8 text-center text-xs font-semibold text-slate-400 dark:text-slate-550 uppercase tracking-widest">
                No matching results found
              </div>
            ) : (
              <div className="space-y-1">
                {/* Group categories */}
                {filteredItems.map((item, idx) => {
                  const Icon = item.icon;
                  const isSelected = idx === selectedIndex;
                  const showCategoryHeader =
                    idx === 0 || filteredItems[idx - 1].category !== item.category;

                  return (
                    <React.Fragment key={item.id}>
                      {showCategoryHeader && (
                        <div className="px-3 pt-3 pb-1 text-[10px] font-black text-slate-400 dark:text-slate-550 uppercase tracking-widest select-none">
                          {item.category}
                        </div>
                      )}
                      <div
                        onClick={item.action}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`flex items-center justify-between px-3 py-2 rounded-xl cursor-pointer transition-all duration-100 ${
                          isSelected
                            ? "bg-slate-100 dark:bg-slate-800/60 text-slate-900 dark:text-white"
                            : "text-slate-655 dark:text-slate-400"
                        }`}
                      >
                        <div className="flex items-center space-x-3 truncate">
                          <div
                            className={`p-2 rounded-lg transition-colors shrink-0 ${
                              isSelected
                                ? "bg-white dark:bg-slate-700 text-amber-500"
                                : "bg-slate-50 dark:bg-slate-950/40 text-slate-455"
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="truncate">
                            <span className="text-sm font-semibold block leading-tight">
                              {item.title}
                            </span>
                            {item.subtitle && (
                              <span className="text-xs text-slate-400 dark:text-slate-500 leading-none">
                                {item.subtitle}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Shortcuts / Enter badge */}
                        <div className="flex items-center space-x-1 shrink-0">
                          {isSelected ? (
                            <span className="inline-flex items-center text-[10px] font-bold text-slate-455 dark:text-slate-500 uppercase tracking-wide bg-slate-200/50 dark:bg-slate-800 px-1.5 py-0.5 rounded gap-1">
                              Select <CornerDownLeft className="h-3 w-3" />
                            </span>
                          ) : item.shortcut ? (
                            <div className="flex space-x-0.5 select-none">
                              {item.shortcut.map((key) => (
                                <kbd
                                  key={key}
                                  className="h-4 px-1 rounded bg-slate-50 dark:bg-slate-950 border border-slate-250/60 dark:border-slate-850 text-[8px] font-bold font-mono text-slate-400 dark:text-slate-550 uppercase"
                                >
                                  {key}
                                </kbd>
                              ))}
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </React.Fragment>
                  );
                })}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

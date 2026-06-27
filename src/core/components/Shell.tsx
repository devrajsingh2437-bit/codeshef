"use client";

import * as React from "react";
import { useContestStore } from "@/core/store/useContestStore";
import {
  LayoutDashboard,
  Trophy,
  Activity as ActivityIcon,
  Users,
  Settings,
  Sun,
  Moon,
  Play,
  Pause,
  RotateCcw,
  Undo2,
  Clock,
  Zap,
  Menu,
  ChevronLeft,
  ChevronRight,
  Bell,
  Search,
  HelpCircle,
  Sparkles,
  Award,
} from "lucide-react";
import { cn } from "@/core/utils/cn";
import { Button } from "@/core/components/ui/Button";
import { Badge } from "@/core/components/ui/Badge";
import { motion, AnimatePresence } from "framer-motion";
import CommandPalette from "./CommandPalette";

// Feature Tabs
export type TabType = "dashboard" | "leaderboard" | "submissions" | "participants" | "control";

interface SidebarItem {
  id: TabType;
  label: string;
  icon: React.ComponentType<any>;
}

const SIDEBAR_ITEMS: SidebarItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "leaderboard", label: "Standings", icon: Trophy },
  { id: "submissions", label: "Submissions", icon: ActivityIcon },
  { id: "participants", label: "Participants", icon: Users },
  { id: "control", label: "Control Center", icon: Settings },
];

interface ShellProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  children: React.ReactNode;
}

export default function Shell({ activeTab, setActiveTab, children }: ShellProps) {
  // States
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);
  const [notificationsOpen, setNotificationsOpen] = React.useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = React.useState(false);
  const [showKeyboardHelp, setShowKeyboardHelp] = React.useState(false);

  // Store variables
  const {
    status,
    elapsedTime,
    duration,
    isSimulating,
    simulationSpeed,
    theme,
    rejudgeHistory,
    activityLog,
    tickTime,
    simulateTick,
    toggleSimulation,
    setTheme,
    undoLastRejudge,
    resetContest,
  } = useContestStore();

  // Tick timer & simulation trigger
  React.useEffect(() => {
    const interval = setInterval(() => {
      if (status === "RUNNING" || status === "FROZEN") {
        tickTime(1); // Increment contest time by 1 second every real second

        // If simulator is active, trigger ticks based on simulation speed
        if (isSimulating) {
          const ticksToRun = simulationSpeed === 10 ? 3 : 1;
          const chanceThreshold = simulationSpeed === 1 ? 0.2 : simulationSpeed === 5 ? 0.5 : 0.9;
          
          for (let i = 0; i < ticksToRun; i++) {
            if (Math.random() < chanceThreshold) {
              simulateTick();
            }
          }
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [status, isSimulating, simulationSpeed, tickTime, simulateTick]);

  // Command palette hotkey handler (Ctrl+K)
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Formatter for elapsed / remaining time
  const formatTime = (sec: number) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const remainingTime = Math.max(0, duration - elapsedTime);
  const isLastHour = remainingTime <= 3600 && remainingTime > 0;

  // Recent notifications count (severity = warning or danger, max 5)
  const recentAlerts = React.useMemo(() => {
    return activityLog.slice(0, 5);
  }, [activityLog]);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-50 dark:bg-[#07090e] transition-colors duration-250">
      
      {/* Keyboard shortcuts helper overlay */}
      <AnimatePresence>
        {showKeyboardHelp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 dark:bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center">
                  <HelpCircle className="h-5 w-5 mr-2 text-amber-500" /> Keyboard Shortcuts
                </h3>
                <Button variant="ghost" size="sm" onClick={() => setShowKeyboardHelp(false)}>
                  Close
                </Button>
              </div>
              <div className="space-y-2.5">
                {[
                  { keys: ["Ctrl", "K"], label: "Open Command Palette" },
                  { keys: ["Alt", "D"], label: "Go to Dashboard" },
                  { keys: ["Alt", "L"], label: "Go to Live Standings" },
                  { keys: ["Alt", "S"], label: "Go to Submission Feed" },
                  { keys: ["Alt", "P"], label: "Go to Participant Hub" },
                  { keys: ["Alt", "C"], label: "Go to Control Center" },
                  { keys: ["Alt", "Space"], label: "Start / Pause Simulator Stream" },
                  { keys: ["Alt", "F"], label: "Toggle Leaderboard Freeze" },
                  { keys: ["Alt", "T"], label: "Toggle Dark / Light Theme" },
                ].map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-sm">
                    <span className="text-slate-550 dark:text-slate-400 font-medium">{item.label}</span>
                    <div className="flex space-x-1">
                      {item.keys.map((k) => (
                        <kbd key={k} className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-mono font-bold text-slate-500 dark:text-slate-400 select-none">
                          {k}
                        </kbd>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Command Palette */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        setActiveTab={setActiveTab}
      />

      {/* Sidebar - Desktop */}
      <motion.aside
        animate={{ width: sidebarCollapsed ? 76 : 256 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="hidden md:flex flex-col bg-white dark:bg-slate-950 text-slate-500 dark:text-slate-400 border-r border-slate-200 dark:border-slate-850 p-4 shrink-0 relative overflow-hidden"
      >
        {/* Brand */}
        <div className="flex items-center space-x-2.5 px-2 py-4 mb-6 shrink-0">
          <div className="bg-gradient-to-tr from-amber-500 to-orange-600 p-2 rounded-lg text-white shadow-md shadow-orange-600/20">
            <Trophy className="h-5 w-5" />
          </div>
          {!sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h1 className="text-sm font-bold text-slate-900 dark:text-white tracking-wider uppercase leading-none flex items-center gap-1.5">
                CodeChef <Sparkles className="h-3 w-3 text-amber-550 animate-pulse" />
              </h1>
              <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">Control Center</span>
            </motion.div>
          )}
        </div>

        {/* Menu Navigation */}
        <nav className="flex-1 space-y-1.5">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "flex items-center w-full px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 cursor-pointer relative group",
                  {
                    "text-slate-950 dark:text-white": isActive,
                    "text-slate-550 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100/50 dark:hover:bg-slate-800/40": !isActive,
                  }
                )}
              >
                {/* Active Backdrop Pill */}
                {isActive && (
                  <motion.div
                    layoutId="activeTabBackdrop"
                    className="absolute inset-0 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl z-0"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                
                <span className="relative z-10 flex items-center space-x-3">
                  <Icon className={cn("h-4 w-4 shrink-0 transition-transform group-hover:scale-105", { "text-amber-500": isActive })} />
                  {!sidebarCollapsed && <span>{item.label}</span>}
                </span>

                {/* Collapsed Tooltip */}
                {sidebarCollapsed && (
                  <div className="absolute left-16 bg-slate-900 dark:bg-slate-950 text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-30 shadow-lg border border-slate-200 dark:border-slate-850">
                    {item.label}
                  </div>
                )}
              </button>
            );
          })}
        </nav>

        {/* Keyboard Shortcut Help Trigger */}
        <button
          onClick={() => setShowKeyboardHelp(true)}
          className="flex items-center space-x-3 w-full px-3.5 py-2 hover:bg-slate-100/50 dark:hover:bg-slate-800/30 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-300 mt-2 cursor-pointer transition-colors"
        >
          <HelpCircle className="h-4 w-4 shrink-0" />
          {!sidebarCollapsed && <span>Shortcuts (Alt+?)</span>}
        </button>

        {/* Collapsing toggle */}
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="hidden md:flex absolute top-1/2 -right-1.5 -translate-y-1/2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-full p-0.5 z-20 cursor-pointer shadow-md"
        >
          {sidebarCollapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
        </button>

        {/* Divider */}
        <div className="h-px bg-slate-200 dark:bg-slate-850 my-4 shrink-0" />

        {/* User profile block */}
        <div className="flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-2.5 min-w-0">
            <div className="relative h-9 w-9 rounded-xl overflow-hidden bg-gradient-to-tr from-amber-500 to-rose-600 flex items-center justify-center text-white font-extrabold text-sm shrink-0 border border-slate-200 dark:border-slate-700/60 shadow-md">
              T
              <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-950" />
            </div>
            {!sidebarCollapsed && (
              <div className="min-w-0">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block truncate">tourist</span>
                <span className="text-[10px] text-slate-455 dark:text-slate-500 font-bold block truncate uppercase tracking-wide">ITMO University</span>
              </div>
            )}
          </div>
        </div>
      </motion.aside>

      {/* Main Body */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Header bar */}
        <header className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between border-b border-slate-200/80 dark:border-slate-900/80 bg-white/80 dark:bg-[#080c12]/80 backdrop-blur-xl px-6 py-4 space-y-3 sm:space-y-0 z-30 sticky top-0">
          
          {/* Left: Tab Title / Breadcrumbs */}
          <div className="flex items-center space-x-3">
            <div className="md:hidden bg-gradient-to-tr from-amber-500 to-orange-600 p-1.5 rounded-lg text-white">
              <Trophy className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                <span>CodeChef</span>
                <span>/</span>
                <span className="text-slate-600 dark:text-slate-350">
                  {SIDEBAR_ITEMS.find((s) => s.id === activeTab)?.label}
                </span>
              </div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100 tracking-tight mt-0.5">
                {SIDEBAR_ITEMS.find((s) => s.id === activeTab)?.label}
              </h2>
            </div>
          </div>

          {/* Center: Search Console Trigger */}
          <div 
            onClick={() => setCommandPaletteOpen(true)}
            className="flex items-center bg-slate-100 hover:bg-slate-200/60 dark:bg-slate-900/60 dark:hover:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800/80 rounded-xl px-3 py-1.5 cursor-pointer max-w-sm w-full mx-0 sm:mx-4 transition-all duration-150 select-none group"
          >
            <Search className="h-4 w-4 text-slate-400 dark:text-slate-550 mr-2 shrink-0 group-hover:text-slate-650 dark:group-hover:text-slate-350 transition-colors" />
            <span className="text-xs font-semibold text-slate-455 dark:text-slate-500 flex-1 truncate">
              Search or command...
            </span>
            <kbd className="hidden sm:inline-flex items-center space-x-0.5 border border-slate-250/50 dark:border-slate-700 bg-white dark:bg-slate-800 px-1.5 py-0.5 rounded text-[8px] font-bold font-mono text-slate-400 dark:text-slate-500">
              <span>Ctrl</span>
              <span>+</span>
              <span>K</span>
            </kbd>
          </div>

          {/* Right Area: Countdown & Status Alerts */}
          <div className="flex items-center space-x-3.5 justify-end">
            
            {/* Contest Countdown */}
            <div className="flex items-center bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl px-3 py-1.5 space-x-2.5">
              <Clock className={cn("h-4 w-4", isLastHour ? "text-rose-550 animate-pulse" : "text-slate-455 dark:text-slate-500")} />
              <div className="text-right">
                <span className="text-[9px] font-extrabold text-slate-450 dark:text-slate-500 block uppercase tracking-wider leading-none mb-0.5">Remaining</span>
                <span
                  className={cn("text-sm font-mono font-bold leading-none tracking-tight", {
                    "text-rose-500": isLastHour,
                    "text-slate-850 dark:text-slate-205": !isLastHour,
                  })}
                >
                  {formatTime(remainingTime)}
                </span>
              </div>
            </div>

            {/* Notification Bell */}
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                className="h-9.5 w-9.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-900 border border-transparent dark:border-slate-850"
                onClick={() => setNotificationsOpen(!notificationsOpen)}
              >
                <Bell className="h-4.5 w-4.5 text-slate-500 hover:text-slate-900 dark:hover:text-white" />
                <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-orange-500 ring-2 ring-white dark:ring-slate-950" />
              </Button>

              {/* Notification Popover Panel */}
              <AnimatePresence>
                {notificationsOpen && (
                  <>
                    {/* Popover screen click blocking */}
                    <div className="fixed inset-0 z-40" onClick={() => setNotificationsOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2.5 w-72 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl z-50 overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                        <span className="text-xs font-bold text-slate-900 dark:text-white">Recent Activities</span>
                        <span className="text-[10px] text-slate-500 font-bold bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">
                          Live Log
                        </span>
                      </div>
                      <div className="max-h-60 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                        {recentAlerts.map((log) => (
                          <div key={log.id} className="p-3 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                            <p className="text-xs text-slate-700 dark:text-slate-300 font-medium leading-normal">
                              {log.message}
                            </p>
                            <span className="text-[9px] font-mono text-slate-400 mt-1 block">
                              {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="h-9.5 w-9.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-900 border border-transparent dark:border-slate-850"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              {theme === "dark" ? (
                <Sun className="h-4.5 w-4.5 text-amber-500 animate-spin-slow" />
              ) : (
                <Moon className="h-4.5 w-4.5 text-slate-655" />
              )}
            </Button>

          </div>
        </header>

        {/* Sub-view Area */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 bg-slate-50 dark:bg-[#07090f] transition-colors duration-200">
          {children}
        </main>
      </div>

      {/* Bottom Navigation - Mobile */}
      <footer className="md:hidden bg-slate-900 dark:bg-slate-950 border-t border-slate-800 p-2 flex justify-around items-center sticky bottom-0 z-40 text-slate-400 shrink-0">
        {SIDEBAR_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn("flex flex-col items-center justify-center p-1.5 rounded-xl text-xs font-semibold shrink-0 cursor-pointer transition-colors relative", {
                "text-amber-500": isActive,
                "text-slate-500": !isActive,
              })}
            >
              <Icon className="h-5 w-5 mb-0.5" />
              <span className="text-[9px] uppercase tracking-wider">{item.label.split(" ")[0]}</span>
            </button>
          );
        })}
      </footer>
    </div>
  );
}

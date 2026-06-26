"use client";

import * as React from "react";
import Shell, { TabType } from "@/core/components/Shell";
import DashboardView from "@/features/dashboard/components/DashboardView";
import LeaderboardView from "@/features/leaderboard/components/LeaderboardView";
import SubmissionsView from "@/features/submissions/components/SubmissionsView";
import ParticipantsView from "@/features/participants/components/ParticipantsView";
import ControlPanelView from "@/features/control-panel/components/ControlPanelView";
import { useKeyboardShortcuts } from "@/core/hooks/useKeyboardShortcuts";
import { useContestStore } from "@/core/store/useContestStore";

export default function Home() {
  const [mounted, setMounted] = React.useState(false);
  const [activeTabState, setActiveTabState] = React.useState<TabType>("dashboard");
  const recompileParticipants = useContestStore((state) => state.recompileParticipants);

  // Client Hydration Check
  React.useEffect(() => {
    setMounted(true);
    // Force recompile standing variables once store is hydrated on the client
    recompileParticipants();
  }, [recompileParticipants]);

  // Keyboard Shortcuts Hook
  useKeyboardShortcuts(setActiveTabState);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center space-y-4">
        {/* Loading Spinner */}
        <div className="relative flex h-10 w-10">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-10 w-10 bg-amber-600"></span>
        </div>
        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest animate-pulse">
          Hydrating Contest State...
        </span>
      </div>
    );
  }

  // Active view renderer
  const renderActiveView = (tab: TabType) => {
    switch (tab) {
      case "dashboard":
        return <DashboardView />;
      case "leaderboard":
        return <LeaderboardView />;
      case "submissions":
        return <SubmissionsView />;
      case "participants":
        return <ParticipantsView />;
      case "control":
        return <ControlPanelView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <Shell activeTab={activeTabState} setActiveTab={setActiveTabState}>
      {renderActiveView(activeTabState)}
    </Shell>
  );
}

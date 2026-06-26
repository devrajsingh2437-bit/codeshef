"use client";

import * as React from "react";
import { useContestStore } from "@/core/store/useContestStore";
import { Reorder, useDragControls } from "framer-motion";
import { GripVertical } from "lucide-react";
import StatsGrid from "./StatsGrid";
import SubmissionChart from "./SubmissionChart";
import ProblemStats from "./ProblemStats";
import ActivityWidget from "./ActivityWidget";
import { Button } from "@/core/components/ui/Button";

interface DashboardWidgetItemProps {
  widgetKey: string;
  title: string;
  children: React.ReactNode;
}

function DashboardWidgetItem({ widgetKey, title, children }: DashboardWidgetItemProps) {
  const dragControls = useDragControls();

  return (
    <Reorder.Item
      value={widgetKey}
      dragListener={false}
      dragControls={dragControls}
      className="bg-transparent rounded-xl focus:outline-none"
      style={{ y: 0 }}
    >
      <div className="relative group/widget">
        {/* Drag Handle Indicator */}
        <div
          onPointerDown={(e) => dragControls.start(e)}
          className="absolute left-1/2 -top-3 -translate-x-1/2 opacity-0 group-hover/widget:opacity-100 transition-opacity bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-1 rounded-full cursor-grab active:cursor-grabbing flex items-center space-x-1.5 z-20 shadow-sm select-none"
          title="Drag to rearrange widget"
        >
          <GripVertical className="h-3 w-3 text-slate-450 dark:text-slate-500" />
          <span className="text-[10px] font-bold text-slate-500 uppercase">
            {title}
          </span>
        </div>

        {/* Rendered Widget */}
        <div className="pt-2">{children}</div>
      </div>
    </Reorder.Item>
  );
}

export default function DashboardView() {
  const { dragLayout, setDragLayout } = useContestStore();

  const widgetTitles: Record<string, string> = {
    charts: "Submissions & Language Analytics Panels",
    problems: "Problem Solving Progress & Live Activity Timeline",
  };

  const defaultLayout = ["charts", "problems"];

  const handleResetLayout = () => {
    setDragLayout(defaultLayout);
  };

  const currentLayout = React.useMemo(() => {
    const layout = dragLayout.filter(item => defaultLayout.includes(item));
    return layout.length > 0 ? layout : defaultLayout;
  }, [dragLayout]);

  return (
    <div className="space-y-6">
      {/* Top Banner stats (Fixed) */}
      <StatsGrid />

      {/* Header controls for widgets layout */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
          Dashboard Widgets (Drag handles to rearrange)
        </span>
        <Button variant="ghost" size="sm" className="text-xs text-slate-500 hover:text-slate-900" onClick={handleResetLayout}>
          Reset Layout
        </Button>
      </div>

      {/* Reorderable widget area */}
      <Reorder.Group
        axis="y"
        values={currentLayout}
        onReorder={setDragLayout}
        className="space-y-6"
      >
        {currentLayout.map((key) => {
          let content = null;
          if (key === "charts") {
            content = <SubmissionChart />;
          } else if (key === "problems") {
            content = (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ProblemStats />
                <ActivityWidget />
              </div>
            );
          }

          return (
            <DashboardWidgetItem
              key={key}
              widgetKey={key}
              title={widgetTitles[key] || "Widget"}
            >
              {content}
            </DashboardWidgetItem>
          );
        })}
      </Reorder.Group>
    </div>
  );
}

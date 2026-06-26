"use client";

import * as React from "react";
import { useContestStore } from "@/core/store/useContestStore";
import { Card, CardHeader, CardTitle, CardContent } from "@/core/components/ui/Card";
import { Badge } from "@/core/components/ui/Badge";
import { motion, AnimatePresence } from "framer-motion";
import { GitCommit, Activity as ActivityIcon, ShieldCheck, Lock, Unlock, PlaySquare } from "lucide-react";

export default function ActivityWidget() {
  const { activityLog } = useContestStore();

  // Get most recent 8 activities
  const recentActivities = activityLog.slice(0, 8);

  const formatActivityTime = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    } catch (e) {
      return "";
    }
  };

  const getSeverityVariant = (severity: string) => {
    switch (severity) {
      case "success": return "success";
      case "danger": return "danger";
      case "warning": return "warning";
      case "info":
      default:
        return "info";
    }
  };

  // Helper to get matching icons for activity type
  const getActivityIcon = (type: string) => {
    switch (type) {
      case "SUBMISSION":
        return <GitCommit className="h-3 w-3" />;
      case "REJUDGE":
        return <ShieldCheck className="h-3 w-3" />;
      case "FREEZE":
        return <Lock className="h-3 w-3" />;
      case "UNFREEZE":
        return <Unlock className="h-3 w-3" />;
      case "SYSTEM":
      default:
        return <PlaySquare className="h-3 w-3" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "success":
        return "bg-emerald-500 border-emerald-400 dark:border-emerald-600 text-white";
      case "danger":
        return "bg-rose-500 border-rose-450 dark:border-rose-600 text-white";
      case "warning":
        return "bg-amber-500 border-amber-400 dark:border-amber-600 text-white";
      case "info":
      default:
        return "bg-blue-500 border-blue-400 dark:border-blue-600 text-white";
    }
  };

  return (
    <Card className="glass-panel border-slate-200/80 dark:border-slate-800/80 w-full h-full flex flex-col justify-between">
      <CardHeader>
        <CardTitle className="text-[10px] font-black tracking-widest text-slate-400 dark:text-slate-550 uppercase">
          Live Activity Feed
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 overflow-y-auto min-h-[320px] relative">
        {recentActivities.length === 0 ? (
          <div className="h-full flex items-center justify-center text-slate-455 text-sm uppercase tracking-widest">
            No activity logged yet.
          </div>
        ) : (
          <div className="relative pl-6 border-l border-slate-200/60 dark:border-slate-800/80 space-y-5 py-1">
            <AnimatePresence initial={false}>
              {recentActivities.map((act) => (
                <motion.div
                  key={act.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="relative space-y-1 group"
                >
                  {/* Timeline icon circle indicator */}
                  <span
                    className={`absolute -left-[32px] top-0.5 h-5 w-5 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center shadow-sm shrink-0 z-10 transition-transform group-hover:scale-110 ${getSeverityColor(
                      act.severity
                    )}`}
                    title={act.type}
                  >
                    {getActivityIcon(act.type)}
                  </span>
                  
                  {/* Log Details */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500">
                      {formatActivityTime(act.timestamp)}
                    </span>
                    <Badge variant={getSeverityVariant(act.severity)} className="w-fit text-[9px] font-bold py-0 px-2 scale-90 origin-left rounded-lg uppercase">
                      {act.type}
                    </Badge>
                  </div>
                  
                  <p className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 pr-2 leading-relaxed">
                    {act.message}
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

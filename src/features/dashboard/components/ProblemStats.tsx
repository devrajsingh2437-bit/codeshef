"use client";

import * as React from "react";
import { useContestStore } from "@/core/store/useContestStore";
import { Card, CardHeader, CardTitle, CardContent } from "@/core/components/ui/Card";
import { CheckCircle2, AlertCircle } from "lucide-react";

export default function ProblemStats() {
  const { problems, participants, submissions } = useContestStore();

  const problemMetrics = React.useMemo(() => {
    return problems.map((prob) => {
      const solves = participants.filter((p) => p.problems[prob.id]?.solved).length;
      const totalSub = submissions.filter((s) => s.problemId === prob.id).length;
      const acSub = submissions.filter((s) => s.problemId === prob.id && s.verdict === "AC").length;
      
      const solvePercentage = participants.length > 0 ? Math.round((solves / participants.length) * 100) : 0;
      const successRate = totalSub > 0 ? Math.round((acSub / totalSub) * 100) : 0;

      return {
        ...prob,
        solves,
        totalSub,
        solvePercentage,
        successRate,
      };
    });
  }, [problems, participants, submissions]);

  return (
    <Card className="glass-panel border-slate-200/80 dark:border-slate-800/80 w-full h-full flex flex-col justify-between">
      <CardHeader>
        <CardTitle className="text-[10px] font-black tracking-widest text-slate-400 dark:text-slate-550 uppercase">
          Problem Solved Breakdown
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5 flex-1 justify-center flex flex-col">
        {problemMetrics.map((prob) => (
          <div key={prob.id} className="space-y-2.5">
            
            {/* Metadata headers */}
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center space-x-3">
                <span className="h-6 w-6 font-bold rounded-lg flex items-center justify-center bg-slate-100 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 font-mono">
                  {prob.id}
                </span>
                <span className="font-bold text-slate-900 dark:text-slate-200 truncate max-w-[140px] sm:max-w-none">
                  {prob.title}
                </span>
              </div>
              <div className="flex items-center space-x-4 text-slate-500 font-semibold dark:text-slate-450">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                  {prob.solves} solves
                </span>
                <span className="hidden sm:flex items-center gap-1">
                  <AlertCircle className="h-3 w-3 text-amber-500" />
                  {prob.successRate}% rate
                </span>
              </div>
            </div>
            
            {/* Beautiful Progress Slider */}
            <div className="flex items-center space-x-3.5">
              <div className="flex-1 h-2 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-250/30 dark:border-slate-850 overflow-hidden relative">
                {/* Neon progress bar glow */}
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-orange-550 rounded-full transition-all duration-500 relative"
                  style={{ width: `${prob.solvePercentage}%` }}
                >
                  <div className="absolute top-0 right-0 w-2 h-full bg-white opacity-40 blur-xs" />
                </div>
              </div>
              <span className="text-[11px] font-black font-mono text-slate-655 dark:text-slate-300 w-10 text-right">
                {prob.solvePercentage}%
              </span>
            </div>

          </div>
        ))}
      </CardContent>
    </Card>
  );
}

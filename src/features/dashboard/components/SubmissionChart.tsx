"use client";

import * as React from "react";
import { useContestStore } from "@/core/store/useContestStore";
import { Card, CardHeader, CardTitle, CardContent } from "@/core/components/ui/Card";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  Legend,
  CartesianGrid,
} from "recharts";

// Custom Tooltip component for a high-fidelity glass design
function CustomChartTooltip({ active, payload, label, isDark }: any) {
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-250/60 dark:border-slate-800/80 rounded-xl p-3.5 shadow-xl text-xs space-y-1.5 select-none z-50">
      <p className="font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider text-[9px]">
        Time: {label}
      </p>
      {payload.map((pld: any) => (
        <div key={pld.name} className="flex items-center space-x-3.5">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: pld.color || pld.fill }} />
          <span className="font-semibold text-slate-655 dark:text-slate-350">
            {pld.name}:
          </span>
          <span className="font-mono font-black text-slate-900 dark:text-white">
            {pld.value}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function SubmissionChart() {
  const { submissions, theme } = useContestStore();

  // Process data for submissions over time (10-minute buckets)
  const timelineData = React.useMemo(() => {
    if (submissions.length === 0) return [];
    
    const maxTime = Math.max(...submissions.map((s) => s.timestamp), 600);
    const bucketSize = 600; // 10 minutes
    const bucketCount = Math.ceil(maxTime / bucketSize);

    const buckets = Array.from({ length: bucketCount }, (_, i) => ({
      timeLabel: `${Math.floor((i * bucketSize) / 60)}m`,
      total: 0,
      accepted: 0,
    }));

    for (const sub of submissions) {
      const bIdx = Math.floor(sub.timestamp / bucketSize);
      if (bIdx >= 0 && bIdx < bucketCount) {
        buckets[bIdx].total += 1;
        if (sub.verdict === "AC") {
          buckets[bIdx].accepted += 1;
        }
      }
    }

    return buckets;
  }, [submissions]);

  // Process data for language breakdown
  const languageData = React.useMemo(() => {
    const langCounts: Record<string, number> = { cpp: 0, java: 0, python: 0, go: 0 };
    for (const sub of submissions) {
      if (langCounts[sub.language] !== undefined) {
        langCounts[sub.language] += 1;
      }
    }

    return [
      { name: "C++", value: langCounts.cpp, color: "url(#gradCpp)", colorRaw: "#3b82f6" },
      { name: "Java", value: langCounts.java, color: "url(#gradJava)", colorRaw: "#f59e0b" },
      { name: "Python", value: langCounts.python, color: "url(#gradPython)", colorRaw: "#10b981" },
      { name: "Go", value: langCounts.go, color: "url(#gradGo)", colorRaw: "#06b6d4" },
    ].filter((item) => item.value > 0);
  }, [submissions]);

  const isDark = theme === "dark";
  const gridColor = isDark ? "rgba(30,41,59,0.3)" : "rgba(226,232,240,0.6)";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Timeline Chart (2/3 width on desktop) */}
      <Card className="lg:col-span-2 glass-panel border-slate-200/80 dark:border-slate-800/80">
        <CardHeader className="pb-2">
          <CardTitle className="text-[10px] font-black tracking-widest text-slate-400 dark:text-slate-550 uppercase">
            Submission Rate Over Time
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-2">
          <div className="h-64 w-full">
            {timelineData.length === 0 ? (
              <div className="h-full flex items-center justify-center text-slate-455 text-sm">
                No submissions data to display yet.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={timelineData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f97316" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorAccepted" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                  <XAxis
                    dataKey="timeLabel"
                    stroke={isDark ? "#475569" : "#94a3b8"}
                    fontSize={10}
                    tickLine={false}
                    axisLine={false}
                    dy={8}
                  />
                  <YAxis
                    stroke={isDark ? "#475569" : "#94a3b8"}
                    fontSize={10}
                    tickLine={false}
                    axisLine={false}
                    dx={-8}
                  />
                  <Tooltip content={<CustomChartTooltip isDark={isDark} />} />
                  <Legend
                    verticalAlign="top"
                    height={36}
                    iconType="circle"
                    iconSize={6}
                    wrapperStyle={{ fontSize: "11px", fontWeight: "bold", paddingBottom: "10px" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="total"
                    name="Total Runs"
                    stroke="#f97316"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorTotal)"
                  />
                  <Area
                    type="monotone"
                    dataKey="accepted"
                    name="Accepted (AC)"
                    stroke="#10b981"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorAccepted)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Language breakdown (1/3 width) */}
      <Card className="glass-panel border-slate-200/80 dark:border-slate-800/80">
        <CardHeader className="pb-2">
          <CardTitle className="text-[10px] font-black tracking-widest text-slate-400 dark:text-slate-550 uppercase">
            Language Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-2">
          <div className="h-64 w-full">
            {languageData.length === 0 ? (
              <div className="h-full flex items-center justify-center text-slate-455 text-sm">
                No submissions yet.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={languageData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gradCpp" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#1d4ed8" />
                    </linearGradient>
                    <linearGradient id="gradJava" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f59e0b" />
                      <stop offset="100%" stopColor="#d97706" />
                    </linearGradient>
                    <linearGradient id="gradPython" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#047857" />
                    </linearGradient>
                    <linearGradient id="gradGo" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#06b6d4" />
                      <stop offset="100%" stopColor="#0891b2" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                  <XAxis
                    dataKey="name"
                    stroke={isDark ? "#475569" : "#94a3b8"}
                    fontSize={10}
                    tickLine={false}
                    axisLine={false}
                    dy={8}
                  />
                  <YAxis
                    stroke={isDark ? "#475569" : "#94a3b8"}
                    fontSize={10}
                    tickLine={false}
                    axisLine={false}
                    dx={-8}
                  />
                  <Tooltip
                    content={<CustomChartTooltip isDark={isDark} />}
                    cursor={{ fill: "rgba(148, 163, 184, 0.04)" }}
                  />
                  <Bar dataKey="value" name="Submissions" radius={[6, 6, 0, 0]}>
                    {languageData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

"use client";

import * as React from "react";
import { useContestStore } from "@/core/store/useContestStore";
import { Card, CardContent } from "@/core/components/ui/Card";
import { Activity, Award, CheckCircle2, Users, FileCode, Check } from "lucide-react";
import { motion } from "framer-motion";

// Reusable Animated Counter component
function AnimatedCounter({ value, duration = 1000 }: { value: number | string; duration?: number }) {
  const [displayValue, setDisplayValue] = React.useState(0);
  const target = typeof value === "number" ? value : parseInt(value.toString().replace(/[^0-9]/g, ""), 10) || 0;

  React.useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setDisplayValue(Math.floor(progress * target));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [target, duration]);

  if (typeof value === "string" && value.includes("%")) {
    return <span>{displayValue}%</span>;
  }
  return <span>{displayValue.toLocaleString()}</span>;
}

// Reusable Mini SVG Sparkline
function Sparkline({ data, color }: { data: number[]; color: string }) {
  if (data.length < 2) return null;
  const width = 100;
  const height = 30;
  const padding = 2;
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const range = max - min;

  const points = data
    .map((val, index) => {
      const x = (index / (data.length - 1)) * (width - padding * 2) + padding;
      const y = height - ((val - min) / range) * (height - padding * 2) - padding;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg className="w-20 h-8 opacity-80" viewBox={`0 0 ${width} ${height}`}>
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

export default function StatsGrid() {
  const { submissions, participants, problems } = useContestStore();

  const totalSubmissions = submissions.length;
  const acSubmissions = submissions.filter((s) => s.verdict === "AC").length;
  const solveRate = totalSubmissions > 0 ? Math.round((acSubmissions / totalSubmissions) * 100) : 0;

  const activeParticipantsCount = React.useMemo(() => {
    const uniqueIds = new Set(submissions.map((s) => s.participantId));
    return uniqueIds.size;
  }, [submissions]);

  const topPerformance = React.useMemo(() => {
    if (participants.length === 0) return { name: "N/A", solved: 0 };
    const sorted = [...participants].sort((a, b) => b.solvedCount - a.solvedCount);
    return {
      name: sorted[0].name,
      solved: sorted[0].solvedCount,
    };
  }, [participants]);

  // Generate mock sparkline trends based on actual submissions bucket sizes
  const submissionTrend = React.useMemo(() => {
    if (submissions.length === 0) return [0, 0, 0, 0, 0];
    const buckets = [0, 0, 0, 0, 0, 0, 0, 0];
    const range = Math.max(...submissions.map((s) => s.timestamp), 1);
    const step = range / buckets.length;
    for (const s of submissions) {
      const idx = Math.min(Math.floor(s.timestamp / step), buckets.length - 1);
      buckets[idx]++;
    }
    return buckets;
  }, [submissions]);

  const acTrend = React.useMemo(() => {
    if (submissions.length === 0) return [0, 0, 0, 0, 0];
    const buckets = [0, 0, 0, 0, 0, 0, 0, 0];
    const range = Math.max(...submissions.map((s) => s.timestamp), 1);
    const step = range / buckets.length;
    for (const s of submissions) {
      if (s.verdict === "AC") {
        const idx = Math.min(Math.floor(s.timestamp / step), buckets.length - 1);
        buckets[idx]++;
      }
    }
    return buckets;
  }, [submissions]);

  const cards = [
    {
      title: "Total Submissions",
      value: totalSubmissions,
      sub: "Active runs compiled",
      icon: Activity,
      gradient: "from-blue-500/20 to-indigo-600/5 dark:from-blue-500/10 dark:to-indigo-500/5 text-blue-600 dark:text-blue-400",
      glowColor: "rgba(59,130,246,0.12)",
      sparklineData: submissionTrend,
      sparklineColor: "#3b82f6",
      isNumeric: true,
    },
    {
      title: "Accepted Solutions",
      value: acSubmissions,
      sub: `${solveRate}% Acceptance Rate`,
      icon: CheckCircle2,
      gradient: "from-emerald-500/20 to-teal-600/5 dark:from-emerald-500/10 dark:to-teal-500/5 text-emerald-600 dark:text-emerald-400",
      glowColor: "rgba(16,185,129,0.12)",
      sparklineData: acTrend,
      sparklineColor: "#10b981",
      isNumeric: true,
    },
    {
      title: "Active Contenders",
      value: `${activeParticipantsCount} / ${participants.length}`,
      sub: "Active in last hour",
      icon: Users,
      gradient: "from-purple-500/20 to-pink-600/5 dark:from-purple-500/10 dark:to-pink-500/5 text-purple-600 dark:text-purple-450",
      glowColor: "rgba(168,85,247,0.12)",
      sparklineData: submissionTrend.map((v) => Math.max(1, Math.round(v * 0.7))),
      sparklineColor: "#a855f7",
      isNumeric: false,
    },
    {
      title: "Top Competitor",
      value: topPerformance.name,
      sub: `${topPerformance.solved} / ${problems.length} solved`,
      icon: Award,
      gradient: "from-amber-500/20 to-orange-600/5 dark:from-amber-500/10 dark:to-orange-500/5 text-amber-500 dark:text-amber-400",
      glowColor: "rgba(245,158,11,0.12)",
      sparklineData: [1, 2, 2, 3, 3, 4, 4, topPerformance.solved],
      sparklineColor: "#f59e0b",
      isNumeric: false,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={idx}
            whileHover={{ y: -4, boxShadow: `0 8px 30px ${card.glowColor}` }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <Card className="glass-panel border-slate-200/80 dark:border-slate-800/80 relative overflow-hidden group">
              {/* Subtle accent hover glow background */}
              <div className="absolute -right-10 -top-10 w-24 h-24 rounded-full bg-slate-400/10 blur-xl group-hover:scale-150 transition-transform duration-350" />
              
              <CardContent className="p-6 flex flex-col justify-between h-36">
                
                {/* Upper block */}
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] font-black text-slate-400 dark:text-slate-550 uppercase tracking-widest block leading-none">
                      {card.title}
                    </span>
                    <div className="text-2xl font-black font-sans text-slate-900 dark:text-white leading-none pt-1">
                      {card.isNumeric ? (
                        <AnimatedCounter value={card.value as number} />
                      ) : (
                        <span>{card.value}</span>
                      )}
                    </div>
                  </div>
                  <div className={`p-2.5 rounded-xl bg-gradient-to-tr ${card.gradient} shrink-0 shadow-sm border border-slate-200/20 dark:border-slate-800/20`}>
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                </div>

                {/* Bottom block: Sparkline and subtitle */}
                <div className="flex items-end justify-between mt-auto">
                  <span className="text-xs text-slate-500 font-semibold dark:text-slate-450 truncate pr-2">
                    {card.sub}
                  </span>
                  <Sparkline data={card.sparklineData} color={card.sparklineColor} />
                </div>

              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}

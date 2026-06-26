"use client";

import * as React from "react";
import { useContestStore, compileStandings } from "@/core/store/useContestStore";
import { Card, CardHeader, CardTitle, CardContent } from "@/core/components/ui/Card";
import { Badge } from "@/core/components/ui/Badge";
import { Button } from "@/core/components/ui/Button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/core/components/ui/Table";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Lock, RefreshCw, Eye, EyeOff, Trophy, Sparkles, AlertTriangle, Snowflake } from "lucide-react";

// Podium Card Component (Gold, Silver, Bronze)
function PodiumCard({
  participant,
  rank,
}: {
  participant: any;
  rank: 1 | 2 | 3;
}) {
  if (!participant) return null;

  const config = {
    1: {
      color: "from-amber-400 via-yellow-500 to-amber-600",
      glow: "rgba(245,158,11,0.25)",
      bg: "bg-amber-500/10 border-amber-500/40 dark:border-amber-500/30",
      text: "text-amber-500",
      icon: "🥇",
      scale: 1.05,
      h: "h-56",
      label: "Gold Contender",
    },
    2: {
      color: "from-slate-300 via-slate-400 to-slate-500",
      glow: "rgba(148,163,184,0.18)",
      bg: "bg-slate-500/10 border-slate-450/40 dark:border-slate-500/20",
      text: "text-slate-400",
      icon: "🥈",
      scale: 0.98,
      h: "h-48",
      label: "Silver Runner",
    },
    3: {
      color: "from-amber-600 via-orange-700 to-amber-800",
      glow: "rgba(217,119,6,0.18)",
      bg: "bg-amber-700/10 border-amber-700/40 dark:border-amber-700/20",
      text: "text-amber-700 dark:text-amber-600",
      icon: "🥉",
      scale: 0.94,
      h: "h-44",
      label: "Bronze Seeder",
    },
  }[rank];

  return (
    <motion.div
      whileHover={{ y: -6, scale: config.scale * 1.02, boxShadow: `0 12px 35px ${config.glow}` }}
      style={{ scale: config.scale }}
      transition={{ type: "spring", stiffness: 450, damping: 20 }}
      className={`relative w-full ${config.h} rounded-2xl border ${config.bg} backdrop-blur-md overflow-hidden flex flex-col justify-between p-5 select-none`}
    >
      {/* Sparkles on Gold */}
      {rank === 1 && (
        <div className="absolute top-2 right-2 animate-bounce">
          <Sparkles className="h-4.5 w-4.5 text-amber-400" />
        </div>
      )}

      {/* Medal Icon Badge */}
      <div className="absolute -left-1.5 -top-1.5 text-3xl font-bold select-none rotate-[-12deg]">
        {config.icon}
      </div>

      {/* User Avatar Circle */}
      <div className="flex flex-col items-center text-center mt-3 space-y-1.5">
        <div className="h-14 w-14 rounded-full bg-gradient-to-tr from-slate-100 to-slate-200 dark:from-slate-900 dark:to-slate-800 border-2 border-slate-300 dark:border-slate-700 flex items-center justify-center font-black text-slate-800 dark:text-slate-200 text-lg shadow-md relative">
          {participant.name.slice(0, 2).toUpperCase()}
          <span className="absolute -bottom-1 -right-1 flex h-4.5 w-4.5 rounded-full bg-slate-900/60 dark:bg-slate-950/60 text-[10px] font-black items-center justify-center text-white border border-slate-750">
            #{rank}
          </span>
        </div>
        <div className="w-full">
          <span className="text-sm font-black text-slate-900 dark:text-white truncate block">
            {participant.name}
          </span>
          <span className="text-[10px] text-slate-500 font-semibold truncate block max-w-[130px] mx-auto">
            {participant.institution}
          </span>
        </div>
      </div>

      {/* Stats Summary Footer */}
      <div className="flex items-center justify-around border-t border-slate-200/20 dark:border-slate-800/40 pt-2 text-xs">
        <div className="text-center">
          <span className="text-[9px] font-extrabold text-slate-400 dark:text-slate-550 block uppercase tracking-wider">Solved</span>
          <span className="font-black text-emerald-500 text-sm leading-none block mt-0.5">
            {participant.solvedCount}
          </span>
        </div>
        <div className="text-center">
          <span className="text-[9px] font-extrabold text-slate-400 dark:text-slate-550 block uppercase tracking-wider">Penalty</span>
          <span className="font-bold text-slate-655 dark:text-slate-400 leading-none block mt-0.5">
            {participant.totalPenalty}m
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function LeaderboardView() {
  const {
    participants,
    submissions,
    problems,
    freezeLeaderboard,
    status,
    setFreezeLeaderboard,
  } = useContestStore();

  const [showLiveActual, setShowLiveActual] = React.useState(false);

  // Compute standings
  const activeStandings = React.useMemo(() => {
    if (freezeLeaderboard && !showLiveActual) {
      return participants;
    }
    
    return compileStandings(
      participants.map((p) => ({ id: p.id, name: p.name, institution: p.institution })),
      submissions,
      problems.map((p) => p.id),
      false
    );
  }, [participants, submissions, problems, freezeLeaderboard, showLiveActual]);

  // Split standings for Podium (Top 3) and Table List (Rank 4+)
  const topThree = React.useMemo(() => activeStandings.slice(0, 3), [activeStandings]);
  const remainingList = React.useMemo(() => activeStandings.slice(3), [activeStandings]);

  // Export CSV
  const handleExportCSV = () => {
    try {
      const headers = ["Rank", "Username", "Institution", "Problems Solved", "Total Penalty (min)"];
      const problemHeaders = problems.map((p) => `Problem ${p.id}`);
      const csvContent = [
        [...headers, ...problemHeaders].join(","),
        ...activeStandings.map((p) => {
          const row = [
            p.rank,
            `"${p.name}"`,
            `"${p.institution}"`,
            p.solvedCount,
            p.totalPenalty,
          ];
          const problemStatuses = problems.map((prob) => {
            const status = p.problems[prob.id];
            if (!status) return "Unattempted";
            if (status.solved) {
              return `Solved (${status.solvedTime ? Math.floor(status.solvedTime / 60) : 0}m, ${status.attempts} attempts)`;
            }
            if (status.attempts > 0) {
              return `Failed (${status.attempts} attempts)`;
            }
            if (status.hasPendingFreeze) {
              return `Pending Freeze (${status.pendingFreezeCount} submissions)`;
            }
            return "Unattempted";
          });
          return [...row, ...problemStatuses].join(",");
        }),
      ].join("\n");

      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.setAttribute("href", url);
      link.setAttribute("download", `leaderboard_export_${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("CSV Export failed", error);
    }
  };

  return (
    <div className="space-y-8 relative">
      {/* Top Banner Warning if Frozen */}
      <AnimatePresence>
        {freezeLeaderboard && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="flex items-center justify-between gap-3 p-4 bg-blue-500/10 dark:bg-blue-950/20 border border-blue-400/40 dark:border-blue-900/40 rounded-2xl text-blue-800 dark:text-blue-450 z-20 shadow-md backdrop-blur-md"
          >
            <div className="flex items-center space-x-3">
              <Snowflake className="h-5 w-5 animate-spin-slow shrink-0 text-blue-500" />
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider">Contest Leaderboard Frozen</h4>
                <p className="text-[11px] font-semibold opacity-90 leading-tight">
                  Public display is locked at 4h 00m. Incoming run outcomes are obscured on the board.
                </p>
              </div>
            </div>
            {freezeLeaderboard && (
              <Badge variant="info" glow className="hidden sm:inline-flex shrink-0">
                FROZEN MODE ACTIVE
              </Badge>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Standings Mode Panel */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 p-5 bg-white/70 dark:bg-slate-900/40 backdrop-blur-md rounded-2xl border border-slate-200/60 dark:border-slate-800/60">
        <div className="flex items-center space-x-3.5">
          <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500 shrink-0">
            <Trophy className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-tight">Leaderboard Feed</h3>
            <p className="text-xs text-slate-500 font-medium">
              {freezeLeaderboard
                ? "Showing frozen standings log. Switch to Admin view to inspect live ratings."
                : "Real-time leaderboard standings calculated via contest rules."}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Admin Controls */}
          {status !== "FINISHED" && (
            <Button
              variant={freezeLeaderboard ? "success" : "primary"}
              size="sm"
              onClick={() => setFreezeLeaderboard(!freezeLeaderboard)}
              className="text-xs cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5 mr-1.5 animate-spin-slow" />
              {freezeLeaderboard ? "Unfreeze Standing" : "Freeze Board"}
            </Button>
          )}

          {/* Toggle Live Standings */}
          {freezeLeaderboard && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowLiveActual(!showLiveActual)}
              className="text-xs border-amber-500/20 text-amber-500 hover:bg-amber-500/10 cursor-pointer"
            >
              {showLiveActual ? <EyeOff className="h-3.5 w-3.5 mr-1.5" /> : <Eye className="h-3.5 w-3.5 mr-1.5" />}
              {showLiveActual ? "Show Public Frozen" : "Show Admin Live"}
            </Button>
          )}

          {/* Export CSV */}
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportCSV}
            className="text-xs cursor-pointer"
          >
            <Download className="h-3.5 w-3.5 mr-1.5" />
            Export CSV
          </Button>
        </div>
      </div>

      {/* Hero Section: Olympic podium Top 3 */}
      {activeStandings.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end max-w-4xl mx-auto pt-4 relative">
          
          {/* Rank 2 (Silver) */}
          <div className="order-2 md:order-1 flex justify-center">
            <PodiumCard participant={topThree[1]} rank={2} />
          </div>

          {/* Rank 1 (Gold) */}
          <div className="order-1 md:order-2 flex justify-center z-10">
            <PodiumCard participant={topThree[0]} rank={1} />
          </div>

          {/* Rank 3 (Bronze) */}
          <div className="order-3 md:order-3 flex justify-center">
            <PodiumCard participant={topThree[2]} rank={3} />
          </div>

        </div>
      )}

      {/* Remaining Contenders Table list */}
      <Card className="glass-panel overflow-hidden border-slate-200/80 dark:border-slate-800/80 relative">
        
        {/* Frost blur screen overlay if frozen and public */}
        {freezeLeaderboard && !showLiveActual && (
          <div className="absolute inset-x-0 bottom-0 top-[60px] bg-slate-950/[0.04] dark:bg-slate-950/[0.12] backdrop-blur-[1px] pointer-events-none z-10 flex items-center justify-center select-none" />
        )}

        <CardHeader className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-200/60 dark:border-slate-850 pb-4 gap-2">
          <div>
            <CardTitle className="text-[10px] font-black tracking-widest text-slate-400 dark:text-slate-550 uppercase">
              Standings Board
            </CardTitle>
            <p className="text-xs text-slate-400 font-semibold mt-1">
              {freezeLeaderboard && !showLiveActual ? (
                <span className="text-amber-500 font-bold uppercase tracking-wider flex items-center">
                  <Lock className="h-3.5 w-3.5 mr-1.5" /> Public Standings Locked
                </span>
              ) : (
                <span className="text-emerald-500 font-bold uppercase tracking-wider flex items-center">
                  Live Standings Feed
                </span>
              )}
            </p>
          </div>
          {/* Fast Legend */}
          <div className="flex items-center space-x-3 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            <span className="flex items-center"><span className="h-2 w-2 rounded-full bg-emerald-500 mr-1.5" /> Solved</span>
            <span className="flex items-center"><span className="h-2 w-2 rounded-full bg-rose-500 mr-1.5" /> Failed</span>
            {freezeLeaderboard && (
              <span className="flex items-center"><span className="h-2 w-2 rounded-full bg-purple-500 mr-1.5 animate-pulse" /> Frozen</span>
            )}
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-16 text-center">Rank</TableHead>
                <TableHead>Contender</TableHead>
                <TableHead className="hidden md:table-cell">Institution</TableHead>
                <TableHead className="text-center w-24">Solved</TableHead>
                <TableHead className="text-center w-28">Penalty</TableHead>
                {/* Problem headers */}
                {problems.map((p) => (
                  <TableHead key={p.id} className="text-center w-16">{p.id}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              <AnimatePresence initial={false}>
                {remainingList.map((p) => (
                  <motion.tr
                    key={p.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    className="border-b border-slate-200/50 dark:border-slate-850 transition-colors hover:bg-slate-50/50 dark:hover:bg-slate-800/10"
                  >
                    <TableCell className="text-center font-extrabold text-slate-800 dark:text-slate-350 text-sm">
                      #{p.rank}
                    </TableCell>
                    <TableCell className="font-bold text-slate-900 dark:text-slate-200">
                      {p.name}
                      <span className="block md:hidden text-[10px] text-slate-400 font-medium">
                        {p.institution}
                      </span>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-xs text-slate-500 dark:text-slate-400 truncate max-w-[160px]">
                      {p.institution}
                    </TableCell>
                    <TableCell className="text-center font-black text-sm font-mono text-emerald-650 dark:text-emerald-450 bg-emerald-500/[0.02]">
                      {p.solvedCount}
                    </TableCell>
                    <TableCell className="text-center font-mono text-xs text-slate-500 dark:text-slate-400">
                      {p.totalPenalty} min
                    </TableCell>
                    
                    {/* Problem grid states */}
                    {problems.map((prob) => {
                      const status = p.problems[prob.id];
                      if (!status) {
                        return <TableCell key={prob.id} className="text-center text-slate-300 dark:text-slate-800">-</TableCell>;
                      }

                      const hasPending = status.hasPendingFreeze;

                      return (
                        <TableCell key={prob.id} className="p-1.5 text-center align-middle">
                          {status.solved ? (
                            <div className="flex flex-col items-center justify-center py-1 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.05)]">
                              <span className="text-xs font-black font-mono leading-none">
                                {Math.floor((status.solvedTime || 0) / 60)}
                              </span>
                              <span className="text-[8px] font-extrabold opacity-75 mt-0.5">
                                {status.attempts > 1 ? `+${status.attempts - 1}` : "ok"}
                              </span>
                            </div>
                          ) : hasPending ? (
                            <div className="flex flex-col items-center justify-center py-1 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-700 dark:text-purple-400 animate-pulse shadow-[0_0_8px_rgba(168,85,247,0.05)]">
                              <span className="text-xs font-black font-mono leading-none">?</span>
                              <span className="text-[8px] font-extrabold opacity-80 mt-0.5">
                                {status.attempts > 0 ? `+${status.attempts}` : "+1"}
                              </span>
                            </div>
                          ) : status.attempts > 0 ? (
                            <div className="flex flex-col items-center justify-center py-1 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-700 dark:text-rose-455">
                              <span className="text-xs font-black font-mono leading-none">-</span>
                              <span className="text-[8px] font-extrabold opacity-75 mt-0.5">
                                {status.attempts}
                              </span>
                            </div>
                          ) : (
                            "-"
                          )}
                        </TableCell>
                      );
                    })}
                  </motion.tr>
                ))}
              </AnimatePresence>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

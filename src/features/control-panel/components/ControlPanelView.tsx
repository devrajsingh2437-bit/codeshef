"use client";

import * as React from "react";
import { useContestStore } from "@/core/store/useContestStore";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/core/components/ui/Card";
import { Button } from "@/core/components/ui/Button";
import { Select } from "@/core/components/ui/Select";
import { Badge } from "@/core/components/ui/Badge";
import {
  Settings,
  Play,
  Pause,
  RotateCcw,
  Undo2,
  ListTodo,
  Activity as ActivityIcon,
  ShieldAlert,
  Send,
  Zap,
  Lock,
  Unlock,
} from "lucide-react";
import { Submission } from "@/core/types";
import { motion, AnimatePresence } from "framer-motion";

export default function ControlPanelView() {
  const {
    status,
    isSimulating,
    simulationSpeed,
    rejudgeHistory,
    activityLog,
    participants,
    problems,
    startContest,
    pauseContest,
    setSimulationSpeed,
    toggleSimulation,
    resetContest,
    undoLastRejudge,
    addSubmission,
  } = useContestStore();

  // Manual Submission State
  const [selectedPart, setSelectedPart] = React.useState("");
  const [selectedProb, setSelectedProb] = React.useState(problems[0]?.id || "");
  const [selectedLang, setSelectedLang] = React.useState<Submission["language"]>("cpp");
  const [selectedVerdict, setSelectedVerdict] = React.useState<Submission["verdict"]>("AC");

  // Determine active values (handling empty select state fallback)
  const activePart = selectedPart || participants[0]?.id || "";

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const partId = activePart;
    if (!partId) return;
    const p = participants.find((part) => part.id === partId);
    if (!p) return;

    addSubmission({
      participantId: partId,
      participantName: p.name,
      problemId: selectedProb,
      language: selectedLang,
      verdict: selectedVerdict,
    });
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "success": return "success";
      case "danger": return "danger";
      case "warning": return "warning";
      case "info":
      default:
        return "info";
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      
      {/* Column 1: Simulator & Contest Controls */}
      <div className="space-y-6 xl:col-span-2">
        <Card className="glass-panel border-slate-200/80 dark:border-slate-800/80">
          <CardHeader>
            <CardTitle className="text-[10px] font-black tracking-widest text-slate-400 dark:text-slate-550 uppercase">
              State & Simulator Control Center
            </CardTitle>
            <CardDescription className="text-xs">
              Manage overall clock state, adjust submission triggers, and clear standings database logs.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            
            {/* Contest Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2 flex items-center space-x-3.5 bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border border-slate-100 dark:border-slate-850">
                <span className="relative flex h-3 w-3 shrink-0">
                  {status === "RUNNING" && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-450 opacity-75"></span>}
                  <span className={`relative inline-flex rounded-full h-3 w-3 ${status === "RUNNING" ? "bg-emerald-500" : "bg-rose-500"}`} />
                </span>
                <div>
                  <h4 className="text-xs font-bold text-slate-850 dark:text-slate-200 uppercase tracking-wide">
                    Contest Clock: {status === "RUNNING" ? "ACTIVE" : "PAUSED"}
                  </h4>
                  <p className="text-[11px] font-semibold text-slate-450 dark:text-slate-500 pt-0.5">Time tracking is running in the background</p>
                </div>
              </div>
              <div className="flex items-center">
                <Button
                  variant={status === "RUNNING" ? "outline" : "primary"}
                  onClick={status === "RUNNING" ? pauseContest : startContest}
                  className="w-full h-11 rounded-xl cursor-pointer text-xs font-bold"
                  disabled={status === "FINISHED"}
                >
                  {status === "RUNNING" ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
                  {status === "RUNNING" ? "Pause Clock" : "Resume Clock"}
                </Button>
              </div>
            </div>

            {/* Simulation Feed Toggle & Speed */}
            <div className="p-5 border border-slate-200 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-900/20 rounded-xl space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-black text-slate-800 dark:text-slate-200 uppercase tracking-wider">Stream Simulation Deck</h4>
                  <p className="text-[11px] font-semibold text-slate-450 dark:text-slate-500 pt-0.5">Feeds randomized test submissions to simulate scoreboard updates</p>
                </div>
                <Badge variant={isSimulating ? "success" : "secondary"} glow={isSimulating} className="rounded-lg text-[9px] font-bold">
                  {isSimulating ? "ACTIVE" : "OFF"}
                </Badge>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <Button
                  variant={isSimulating ? "danger" : "success"}
                  onClick={toggleSimulation}
                  className="sm:w-1/3 h-10 rounded-xl cursor-pointer text-xs font-bold shrink-0"
                  disabled={status === "FINISHED"}
                >
                  {isSimulating ? "Pause Feed" : "Start Live Feed"}
                </Button>

                {/* Speed Controls */}
                <div className="flex-1 space-y-1.5">
                  <span className="text-[9px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">
                    Speed Multiplier
                  </span>
                  <div className="flex items-center space-x-2">
                    {[1, 5, 10].map((speed) => (
                      <Button
                        key={speed}
                        variant={simulationSpeed === speed ? "primary" : "outline"}
                        size="sm"
                        className="font-mono text-xs w-10 p-0 h-8 rounded-lg cursor-pointer"
                        onClick={() => setSimulationSpeed(speed)}
                      >
                        {speed}x
                      </Button>
                    ))}
                    <span className="text-[10px] text-slate-455 dark:text-slate-500 font-semibold pl-2">
                      {simulationSpeed === 1 ? "1 run/sec" : simulationSpeed === 5 ? "5 runs/sec" : "Burst batch submissions"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* System Actions Area */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-850">
              <h4 className="text-[10px] font-black text-rose-500 uppercase tracking-widest mb-3">System Actions</h4>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant="outline"
                  className="border-rose-500/20 text-rose-500 hover:bg-rose-500/10 text-xs py-2 rounded-xl cursor-pointer font-bold w-fit"
                  onClick={() => {
                    if (confirm("Reset all standings? All simulated submission logs will be deleted.")) {
                      resetContest();
                    }
                  }}
                >
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Reset Contest Standings
                </Button>
              </div>
            </div>

          </CardContent>
        </Card>

        {/* Manual submission injector form */}
        <Card className="glass-panel border-slate-200/80 dark:border-slate-800/80">
          <CardHeader>
            <CardTitle className="text-[10px] font-black tracking-widest text-slate-400 dark:text-slate-550 uppercase">
              Manual Submission Injector
            </CardTitle>
            <CardDescription className="text-xs">
              Directly compile and push manual contender actions onto the live feed.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleManualSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Participant */}
                <Select
                  label="Contender"
                  value={activePart}
                  onChange={(e) => setSelectedPart(e.target.value)}
                  options={participants.map((p) => ({
                    value: p.id,
                    label: p.name,
                  }))}
                />

                {/* Problem */}
                <Select
                  label="Problem ID"
                  value={selectedProb}
                  onChange={(e) => setSelectedProb(e.target.value)}
                  options={problems.map((p) => ({
                    value: p.id,
                    label: `Problem ${p.id}`,
                  }))}
                />

                {/* Language */}
                <Select
                  label="Language"
                  value={selectedLang}
                  onChange={(e) => setSelectedLang(e.target.value as Submission["language"])}
                  options={[
                    { value: "cpp", label: "C++" },
                    { value: "java", label: "Java" },
                    { value: "python", label: "Python" },
                    { value: "go", label: "Go" },
                  ]}
                />

                {/* Verdict */}
                <Select
                  label="Run Outcome"
                  value={selectedVerdict}
                  onChange={(e) => setSelectedVerdict(e.target.value as Submission["verdict"])}
                  options={[
                    { value: "AC", label: "Accepted (AC)" },
                    { value: "WA", label: "Wrong Answer (WA)" },
                    { value: "TLE", label: "Time Limit (TLE)" },
                    { value: "RE", label: "Runtime Error (RE)" },
                    { value: "CE", label: "Compile Error (CE)" },
                  ]}
                />
              </div>

              <div className="flex justify-end pt-3">
                <Button type="submit" variant="primary" className="text-xs h-10 px-5 rounded-xl cursor-pointer font-bold" disabled={status === "FINISHED"}>
                  <Send className="h-3.5 w-3.5 mr-2" />
                  Inject Submission
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Column 2: Rejudge Logs Audit & Full Timeline */}
      <div className="space-y-6">
        
        {/* Rejudge undo stack history */}
        <Card className="glass-panel border-slate-200/80 dark:border-slate-800/80">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-[10px] font-black tracking-widest text-slate-400 dark:text-slate-550 uppercase">
                Rejudge Audit Log
              </CardTitle>
              {rejudgeHistory.length > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 text-xs text-rose-500 border-rose-500/20 hover:bg-rose-500/10 py-0.5 px-2.5 rounded-lg font-bold cursor-pointer"
                  onClick={undoLastRejudge}
                >
                  <Undo2 className="h-3 w-3 mr-1" />
                  Undo Last
                </Button>
              )}
            </div>
            <CardDescription className="text-xs">History of manual action updates.</CardDescription>
          </CardHeader>
          <CardContent className="max-h-[220px] overflow-y-auto space-y-3">
            {rejudgeHistory.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-455 font-semibold uppercase tracking-widest select-none">
                No rejudges executed.
              </div>
            ) : (
              rejudgeHistory.map((rej) => (
                <div key={rej.id} className="p-3 bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-850 rounded-xl text-xs space-y-1">
                  <div className="flex justify-between font-bold text-slate-800 dark:text-slate-350">
                    <span>Sub #{rej.submissionId} - {rej.participantName}</span>
                    <span className="font-mono text-[10px] text-slate-400">
                      {new Date(rej.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-slate-500 text-[11px] font-medium leading-relaxed">
                    Problem {rej.problemId}: Changed verdict from{" "}
                    <span className="font-bold text-rose-500">{rej.previousVerdict}</span> to{" "}
                    <span className="font-bold text-emerald-500">{rej.newVerdict}</span>.
                  </p>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Full Activity log panel */}
        <Card className="glass-panel border-slate-200/80 dark:border-slate-800/80 flex flex-col h-[350px]">
          <CardHeader>
            <CardTitle className="text-[10px] font-black tracking-widest text-slate-400 dark:text-slate-550 uppercase">
              Full Activity Timeline
            </CardTitle>
            <CardDescription className="text-xs">Chronological track of all occurrences.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto pl-4">
            {activityLog.length === 0 ? (
              <div className="py-12 text-center text-slate-455 text-sm font-semibold uppercase tracking-widest">
                No timeline records.
              </div>
            ) : (
              <div className="relative border-l border-slate-200 dark:border-slate-800/80 pl-4 space-y-3.5 py-1">
                {activityLog.map((act) => (
                  <div key={act.id} className="relative text-xs">
                    <span
                      className={`absolute -left-[20px] top-1.5 h-2 w-2 rounded-full border border-white dark:border-slate-950 ${
                        act.severity === "success"
                          ? "bg-emerald-500"
                          : act.severity === "danger"
                          ? "bg-rose-500"
                          : act.severity === "warning"
                          ? "bg-amber-500"
                          : "bg-blue-500"
                      }`}
                    />
                    <div className="flex items-center space-x-2 text-slate-450 dark:text-slate-500 font-bold mb-0.5">
                      <span>
                        {new Date(act.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                      </span>
                      <Badge variant={getSeverityBadge(act.severity)} className="scale-75 origin-left py-0 rounded-lg uppercase">
                        {act.type}
                      </Badge>
                    </div>
                    <p className="font-semibold text-slate-700 dark:text-slate-300 pr-2">
                      {act.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

      </div>

    </div>
  );
}

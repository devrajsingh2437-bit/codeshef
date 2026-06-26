"use client";

import * as React from "react";
import { useContestStore } from "@/core/store/useContestStore";
import { Card, CardHeader, CardTitle, CardContent } from "@/core/components/ui/Card";
import { Input } from "@/core/components/ui/Input";
import { Select } from "@/core/components/ui/Select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/core/components/ui/Table";
import { Button } from "@/core/components/ui/Button";
import { Badge } from "@/core/components/ui/Badge";
import { Dialog } from "@/core/components/ui/Dialog";
import { Search, RotateCcw, Filter, Eye, Lock } from "lucide-react";
import { Submission } from "@/core/types";
import { motion, AnimatePresence } from "framer-motion";

export default function SubmissionsView() {
  const { submissions, rejudgeSubmission, problems } = useContestStore();

  // Search & Filter State
  const [search, setSearch] = React.useState("");
  const [selectedProb, setSelectedProb] = React.useState("ALL");
  const [selectedVerdict, setSelectedVerdict] = React.useState("ALL");
  const [selectedLang, setSelectedLang] = React.useState("ALL");

  // Pagination State
  const [currentPage, setCurrentPage] = React.useState(1);
  const itemsPerPage = 10;

  // Rejudge Modal State
  const [isRejudgeOpen, setIsRejudgeOpen] = React.useState(false);
  const [rejudgeSub, setRejudgeSub] = React.useState<Submission | null>(null);
  const [newVerdict, setNewVerdict] = React.useState<Submission["verdict"]>("AC");

  // Filtered Submissions (Reverse chronological order)
  const filteredSubmissions = React.useMemo(() => {
    let result = [...submissions].reverse();

    if (search.trim() !== "") {
      const q = search.toLowerCase();
      result = result.filter((s) => s.participantName.toLowerCase().includes(q));
    }

    if (selectedProb !== "ALL") {
      result = result.filter((s) => s.problemId === selectedProb);
    }

    if (selectedVerdict !== "ALL") {
      result = result.filter((s) => s.verdict === selectedVerdict);
    }

    if (selectedLang !== "ALL") {
      result = result.filter((s) => s.language === selectedLang.toLowerCase());
    }

    return result;
  }, [submissions, search, selectedProb, selectedVerdict, selectedLang]);

  // Paginated Submissions
  const totalPages = Math.max(1, Math.ceil(filteredSubmissions.length / itemsPerPage));
  const paginatedSubmissions = React.useMemo(() => {
    const startIdx = (currentPage - 1) * itemsPerPage;
    return filteredSubmissions.slice(startIdx, startIdx + itemsPerPage);
  }, [filteredSubmissions, currentPage]);

  // Reset page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [search, selectedProb, selectedVerdict, selectedLang]);

  const handleOpenRejudge = (sub: Submission) => {
    setRejudgeSub(sub);
    setNewVerdict(sub.verdict);
    setIsRejudgeOpen(true);
  };

  const handleExecuteRejudge = () => {
    if (!rejudgeSub) return;
    rejudgeSubmission(rejudgeSub.id, newVerdict);
    setIsRejudgeOpen(false);
    setRejudgeSub(null);
  };

  const getVerdictBadge = (verdict: Submission["verdict"]) => {
    switch (verdict) {
      case "AC":
        return <Badge variant="success" glow className="shadow-[0_0_8px_rgba(16,185,129,0.2)]">AC</Badge>;
      case "WA":
        return <Badge variant="danger" glow className="shadow-[0_0_8px_rgba(239,68,68,0.2)]">WA</Badge>;
      case "TLE":
        return <Badge variant="warning" className="shadow-[0_0_8px_rgba(245,158,11,0.15)] text-amber-500 bg-amber-500/10 border-amber-500/20">TLE</Badge>;
      case "RE":
        return <Badge variant="danger" className="text-orange-550 bg-orange-500/10 border-orange-500/20">RE</Badge>;
      case "CE":
        return <Badge variant="secondary" className="text-slate-500 bg-slate-500/10 border-slate-500/20">CE</Badge>;
      case "PENDING":
      default:
        return <Badge variant="info" className="animate-pulse shadow-[0_0_8px_rgba(59,130,246,0.2)]">PENDING</Badge>;
    }
  };

  const handleClearFilters = () => {
    setSearch("");
    setSelectedProb("ALL");
    setSelectedVerdict("ALL");
    setSelectedLang("ALL");
  };

  return (
    <div className="space-y-6">
      {/* Filtering Header Panel */}
      <Card className="glass-panel border-slate-200/80 dark:border-slate-800/80">
        <CardContent className="p-6">
          <div className="flex flex-col xl:flex-row gap-4 items-end">
            {/* Search */}
            <div className="w-full xl:w-1/3">
              <Input
                placeholder="Search participant username..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                icon={<Search className="h-4.5 w-4.5" />}
                className="h-10 rounded-xl"
              />
            </div>

            {/* Problem Selection */}
            <div className="w-full sm:w-1/3 xl:w-1/6">
              <Select
                value={selectedProb}
                onChange={(e) => setSelectedProb(e.target.value)}
                options={["ALL", ...problems.map((p) => p.id)].map((p) => ({
                  value: p,
                  label: p === "ALL" ? "All Problems" : `Problem ${p}`,
                }))}
              />
            </div>

            {/* Verdict Selection */}
            <div className="w-full sm:w-1/3 xl:w-1/6">
              <Select
                value={selectedVerdict}
                onChange={(e) => setSelectedVerdict(e.target.value)}
                options={[
                  { value: "ALL", label: "All Verdicts" },
                  { value: "AC", label: "Accepted (AC)" },
                  { value: "WA", label: "Wrong Answer (WA)" },
                  { value: "TLE", label: "Time Limit (TLE)" },
                  { value: "RE", label: "Runtime Error (RE)" },
                  { value: "CE", label: "Compile Error (CE)" },
                  { value: "PENDING", label: "Pending Review" },
                ]}
              />
            </div>

            {/* Language Selection */}
            <div className="w-full sm:w-1/3 xl:w-1/6">
              <Select
                value={selectedLang}
                onChange={(e) => setSelectedLang(e.target.value)}
                options={[
                  { value: "ALL", label: "All Languages" },
                  { value: "cpp", label: "C++" },
                  { value: "java", label: "Java" },
                  { value: "python", label: "Python" },
                  { value: "go", label: "Go" },
                ]}
              />
            </div>

            {/* Clear filters Button */}
            <div className="w-full xl:w-auto">
              <Button
                variant="outline"
                className="w-full xl:w-auto text-xs h-10 rounded-xl border-slate-200/80 dark:border-slate-805 cursor-pointer"
                onClick={handleClearFilters}
              >
                <Filter className="h-3.5 w-3.5 mr-1.5" />
                Clear Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Submissions list container */}
      <Card className="glass-panel border-slate-200/80 dark:border-slate-800/80">
        <CardHeader>
          <CardTitle className="text-[10px] font-black tracking-widest text-slate-400 dark:text-slate-550 uppercase">
            Submission Log ({filteredSubmissions.length} matches)
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {paginatedSubmissions.length === 0 ? (
            <div className="py-16 text-center text-slate-455 text-sm font-semibold uppercase tracking-widest">
              No matching submissions found
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-24">Run ID</TableHead>
                  <TableHead>Time (Elapsed)</TableHead>
                  <TableHead>Participant</TableHead>
                  <TableHead className="text-center w-24">Problem</TableHead>
                  <TableHead className="w-24">Language</TableHead>
                  <TableHead className="w-24">Verdict</TableHead>
                  <TableHead className="w-28">Status</TableHead>
                  <TableHead className="text-right w-32">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <AnimatePresence initial={false}>
                  {paginatedSubmissions.map((sub) => (
                    <motion.tr
                      key={sub.id}
                      layout
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ type: "spring", stiffness: 350, damping: 28 }}
                      className="border-b border-slate-200/50 dark:border-slate-850 transition-colors hover:bg-slate-50/50 dark:hover:bg-slate-800/10"
                    >
                      <TableCell className="font-bold text-slate-450 dark:text-slate-500 font-mono text-xs">
                        #{sub.id}
                      </TableCell>
                      <TableCell className="font-mono text-xs text-slate-500 dark:text-slate-400 font-semibold">
                        {sub.submittedAt}
                      </TableCell>
                      <TableCell className="font-bold text-slate-900 dark:text-slate-200">
                        {sub.participantName}
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="inline-flex h-6 w-6 font-black rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs items-center justify-center font-mono">
                          {sub.problemId}
                        </span>
                      </TableCell>
                      <TableCell className="uppercase font-bold text-[10px] font-mono text-slate-450 dark:text-slate-500">
                        {sub.language}
                      </TableCell>
                      <TableCell>{getVerdictBadge(sub.verdict)}</TableCell>
                      <TableCell>
                        {sub.frozen ? (
                          <Badge variant="amber" className="flex items-center space-x-1.5 py-0.5 px-2 w-fit select-none rounded-lg text-[9px] font-bold">
                            <Lock className="h-2.5 w-2.5" />
                            <span>FROZEN</span>
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="text-[9px] font-bold uppercase py-0.5 px-2 w-fit rounded-lg border-emerald-500/20 text-emerald-500 dark:bg-emerald-950/20 bg-emerald-50/20">
                            PUBLIC
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-[10px] py-1 border-slate-200/80 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg cursor-pointer font-bold shrink-0"
                          onClick={() => handleOpenRejudge(sub)}
                        >
                          <RotateCcw className="h-3 w-3 mr-1" />
                          Rejudge
                        </Button>
                      </TableCell>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </TableBody>
            </Table>
          )}

          {/* Pagination Footer */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-6 py-4.5 border-t border-slate-100 dark:border-slate-850 shrink-0">
              <span className="text-xs text-slate-550 font-bold">
                Page {currentPage} of {totalPages}
              </span>
              <div className="flex space-x-2.5">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((c) => Math.max(1, c - 1))}
                  className="cursor-pointer text-xs"
                >
                  Prev
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((c) => Math.min(totalPages, c + 1))}
                  className="cursor-pointer text-xs"
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Rejudge Modal Dialog */}
      <Dialog
        isOpen={isRejudgeOpen}
        onClose={() => setIsRejudgeOpen(false)}
        title="Execute Verdict Rejudge"
      >
        {rejudgeSub && (
          <div className="space-y-4">
            <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-200/80 dark:border-slate-850 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-455 font-semibold">Submission Run:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">#{rejudgeSub.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-455 font-semibold">Contender:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{rejudgeSub.participantName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-455 font-semibold">Problem & Lang:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  Problem {rejudgeSub.problemId} ({rejudgeSub.language.toUpperCase()})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-455 font-semibold">Original Verdict:</span>
                <span>{getVerdictBadge(rejudgeSub.verdict)}</span>
              </div>
            </div>

            {/* Selection */}
            <Select
              label="Choose New Verdict"
              value={newVerdict}
              onChange={(e) => setNewVerdict(e.target.value as Submission["verdict"])}
              options={[
                { value: "AC", label: "Accepted (AC)" },
                { value: "WA", label: "Wrong Answer (WA)" },
                { value: "TLE", label: "Time Limit Exceeded (TLE)" },
                { value: "RE", label: "Runtime Error (RE)" },
                { value: "CE", label: "Compilation Error (CE)" },
              ]}
            />

            <div className="flex justify-end space-x-3.5 pt-4.5 border-t border-slate-100 dark:border-slate-800 shrink-0">
              <Button variant="ghost" onClick={() => setIsRejudgeOpen(false)} className="cursor-pointer text-xs">
                Cancel
              </Button>
              <Button variant="primary" onClick={handleExecuteRejudge} className="cursor-pointer text-xs">
                Apply Rejudge
              </Button>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}

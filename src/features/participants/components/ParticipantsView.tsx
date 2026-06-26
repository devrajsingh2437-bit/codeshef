"use client";

import * as React from "react";
import { useContestStore } from "@/core/store/useContestStore";
import { Card, CardHeader, CardTitle, CardContent } from "@/core/components/ui/Card";
import { Input } from "@/core/components/ui/Input";
import { Select } from "@/core/components/ui/Select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/core/components/ui/Table";
import { Button } from "@/core/components/ui/Button";
import { Badge } from "@/core/components/ui/Badge";
import { Search, SlidersHorizontal, ArrowUpDown, X, User, School, Award, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Helper to generate a colorful gradient from a string hash (e.g. for university initial logo)
function getGradientLogo(str: string) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const c1 = Math.abs(hash % 360);
  const c2 = (c1 + 40) % 360;
  return `linear-gradient(135deg, hsl(${c1}, 75%, 65%), hsl(${c2}, 85%, 55%))`;
}

export default function ParticipantsView() {
  const { participants } = useContestStore();

  // Search & Filter State
  const [search, setSearch] = React.useState("");
  const [selectedInst, setSelectedInst] = React.useState("ALL");
  const [minSolved, setMinSolved] = React.useState("0");
  const [sortBy, setSortBy] = React.useState<"rank" | "name" | "solved" | "penalty">("rank");
  const [sortOrder, setSortOrder] = React.useState<"asc" | "desc">("asc");
  const [filterDrawerOpen, setFilterDrawerOpen] = React.useState(false);

  // Pagination State
  const [currentPage, setCurrentPage] = React.useState(1);
  const itemsPerPage = 8;

  // Derive unique institutions for filter
  const uniqueInstitutions = React.useMemo(() => {
    const list = new Set(participants.map((p) => p.institution));
    return ["ALL", ...Array.from(list)];
  }, [participants]);

  // Filter participants
  const filteredParticipants = React.useMemo(() => {
    let result = [...participants];

    // Search filter
    if (search.trim() !== "") {
      const q = search.toLowerCase();
      result = result.filter(
        (p) => p.name.toLowerCase().includes(q) || p.institution.toLowerCase().includes(q)
      );
    }

    // Institution filter
    if (selectedInst !== "ALL") {
      result = result.filter((p) => p.institution === selectedInst);
    }

    // Min Solved filter
    const minS = parseInt(minSolved, 10);
    if (!isNaN(minS) && minS > 0) {
      result = result.filter((p) => p.solvedCount >= minS);
    }

    // Sorting
    result.sort((a, b) => {
      let comparison = 0;
      if (sortBy === "rank") {
        comparison = a.rank - b.rank;
      } else if (sortBy === "name") {
        comparison = a.name.localeCompare(b.name);
      } else if (sortBy === "solved") {
        comparison = b.solvedCount - a.solvedCount;
      } else if (sortBy === "penalty") {
        comparison = a.totalPenalty - b.totalPenalty;
      }

      return sortOrder === "asc" ? comparison : -comparison;
    });

    return result;
  }, [participants, search, selectedInst, minSolved, sortBy, sortOrder]);

  // Pagination calculation
  const totalPages = Math.max(1, Math.ceil(filteredParticipants.length / itemsPerPage));
  const paginatedParticipants = React.useMemo(() => {
    const startIdx = (currentPage - 1) * itemsPerPage;
    return filteredParticipants.slice(startIdx, startIdx + itemsPerPage);
  }, [filteredParticipants, currentPage]);

  // Reset page on filter changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [search, selectedInst, minSolved, sortBy]);

  const toggleSort = (field: typeof sortBy) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("asc");
    }
  };

  const handleClearFilters = () => {
    setSearch("");
    setSelectedInst("ALL");
    setMinSolved("0");
    setSortBy("rank");
    setSortOrder("asc");
  };

  const getInstitutionInitials = (inst: string) => {
    return inst
      .split(" ")
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 3);
  };

  return (
    <div className="space-y-6 relative">
      
      {/* Upper search panel */}
      <div className="flex items-center justify-between gap-4">
        {/* Search Input */}
        <div className="max-w-md w-full relative">
          <Input
            placeholder="Search participant username or college..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            icon={<Search className="h-4.5 w-4.5 text-slate-400 dark:text-slate-500" />}
            className="h-10.5 rounded-xl border-slate-200/80 dark:border-slate-800"
          />
        </div>

        {/* Filter Trigger Button */}
        <Button
          variant="outline"
          onClick={() => setFilterDrawerOpen(true)}
          className="flex items-center space-x-2 h-10.5 rounded-xl border-slate-200/80 dark:border-slate-800 cursor-pointer text-xs"
        >
          <SlidersHorizontal className="h-4 w-4" />
          <span>Filters</span>
          {(selectedInst !== "ALL" || minSolved !== "0") && (
            <span className="h-2 w-2 rounded-full bg-amber-500" />
          )}
        </Button>
      </div>

      {/* Advanced Filter Drawer (Slide-out) */}
      <AnimatePresence>
        {filterDrawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFilterDrawerOpen(false)}
              className="fixed inset-0 bg-slate-950/40 dark:bg-slate-950/70 backdrop-blur-sm z-40"
            />

            {/* Drawer Container */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
              className="fixed top-0 right-0 h-full w-80 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl z-50 p-6 flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                    Advanced Filters
                  </h3>
                  <button
                    onClick={() => setFilterDrawerOpen(false)}
                    className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-655 cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Filters Input Stack */}
                <div className="space-y-4">
                  {/* Institution Selection */}
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">
                      Filter College
                    </span>
                    <Select
                      value={selectedInst}
                      onChange={(e) => setSelectedInst(e.target.value)}
                      options={uniqueInstitutions.map((inst) => ({
                        value: inst,
                        label: inst === "ALL" ? "All Institutions" : inst,
                      }))}
                    />
                  </div>

                  {/* Solved Selection */}
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">
                      Minimum Solved
                    </span>
                    <Select
                      value={minSolved}
                      onChange={(e) => setMinSolved(e.target.value)}
                      options={[
                        { value: "0", label: "Any count" },
                        { value: "1", label: ">= 1 solved" },
                        { value: "2", label: ">= 2 solved" },
                        { value: "3", label: ">= 3 solved" },
                        { value: "4", label: ">= 4 solved" },
                      ]}
                    />
                  </div>

                  {/* Sort By Field */}
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">
                      Sort Parameters
                    </span>
                    <Select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as any)}
                      options={[
                        { value: "rank", label: "Leaderboard Rank" },
                        { value: "name", label: "Username" },
                        { value: "solved", label: "Solved Count" },
                        { value: "penalty", label: "Contest Penalty" },
                      ]}
                    />
                  </div>

                  {/* Sort Order */}
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">
                      Sort Direction
                    </span>
                    <Select
                      value={sortOrder}
                      onChange={(e) => setSortOrder(e.target.value as any)}
                      options={[
                        { value: "asc", label: "Ascending" },
                        { value: "desc", label: "Descending" },
                      ]}
                    />
                  </div>
                </div>
              </div>

              {/* Drawer footer actions */}
              <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex space-x-2 shrink-0">
                <Button
                  variant="outline"
                  className="flex-1 cursor-pointer text-xs"
                  onClick={handleClearFilters}
                >
                  Reset
                </Button>
                <Button
                  variant="primary"
                  className="flex-1 cursor-pointer text-xs"
                  onClick={() => setFilterDrawerOpen(false)}
                >
                  Apply Filters
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Grid Directory List */}
      <Card className="glass-panel overflow-hidden border-slate-200/80 dark:border-slate-800/80">
        <CardHeader className="flex flex-row items-center justify-between border-b border-slate-200/60 dark:border-slate-850 pb-4">
          <CardTitle className="text-[10px] font-black tracking-widest text-slate-400 dark:text-slate-550 uppercase">
            Participant Hub ({filteredParticipants.length} total)
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {paginatedParticipants.length === 0 ? (
            <div className="py-16 text-center text-slate-455 text-sm font-semibold uppercase tracking-widest">
              No matching participants found
            </div>
          ) : (
            <>
              {/* Desktop Table View */}
              <div className="hidden sm:block">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-20">
                        <button
                          onClick={() => toggleSort("rank")}
                          className="flex items-center space-x-1.5 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer font-bold"
                        >
                          <span>Rank</span>
                          <ArrowUpDown className="h-3 w-3 text-slate-455" />
                        </button>
                      </TableHead>
                      <TableHead>
                        <button
                          onClick={() => toggleSort("name")}
                          className="flex items-center space-x-1.5 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer font-bold"
                        >
                          <span>Username</span>
                          <ArrowUpDown className="h-3 w-3 text-slate-455" />
                        </button>
                      </TableHead>
                      <TableHead className="font-bold">Institution</TableHead>
                      <TableHead className="text-right w-24">
                        <button
                          onClick={() => toggleSort("solved")}
                          className="flex items-center justify-end space-x-1.5 ml-auto hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer font-bold"
                        >
                          <span>Solved</span>
                          <ArrowUpDown className="h-3 w-3 text-slate-455" />
                        </button>
                      </TableHead>
                      <TableHead className="text-right w-28">
                        <button
                          onClick={() => toggleSort("penalty")}
                          className="flex items-center justify-end space-x-1.5 ml-auto hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer font-bold"
                        >
                          <span>Penalty</span>
                          <ArrowUpDown className="h-3 w-3 text-slate-455" />
                        </button>
                      </TableHead>
                      <TableHead className="text-center w-52 font-bold">Solved Matrix</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedParticipants.map((p) => (
                      <TableRow key={p.id} className="border-b border-slate-200/50 dark:border-slate-850 hover:bg-slate-50/50 dark:hover:bg-slate-800/10">
                        <TableCell className="font-extrabold text-slate-800 dark:text-slate-350">
                          #{p.rank}
                        </TableCell>
                        <TableCell className="font-bold text-slate-900 dark:text-slate-200">
                          {p.name}
                        </TableCell>
                        <TableCell className="text-xs font-semibold text-slate-500 dark:text-slate-450 flex items-center space-x-3.5 min-h-[56px]">
                          {/* Institution initial logo badge */}
                          <div
                            style={{ background: getGradientLogo(p.institution) }}
                            className="h-7 w-7 rounded-xl flex items-center justify-center text-white font-extrabold text-[9px] shadow-sm select-none shrink-0"
                          >
                            {getInstitutionInitials(p.institution)}
                          </div>
                          <span className="truncate max-w-[170px] xl:max-w-none">
                            {p.institution}
                          </span>
                        </TableCell>
                        <TableCell className="text-right font-black font-mono text-emerald-600 dark:text-emerald-450 text-sm">
                          {p.solvedCount}
                        </TableCell>
                        <TableCell className="text-right font-mono text-xs text-slate-655 dark:text-slate-400">
                          {p.totalPenalty} min
                        </TableCell>
                        <TableCell className="p-0">
                          <div className="flex items-center justify-center space-x-1">
                            {Object.keys(p.problems).sort().map((probId) => {
                              const prob = p.problems[probId];
                              return (
                                <Badge
                                  key={probId}
                                  variant={
                                    prob.solved
                                      ? "success"
                                      : prob.attempts > 0
                                      ? "danger"
                                      : "outline"
                                  }
                                  className="h-6 w-6 p-0 flex items-center justify-center font-bold font-mono text-[9px] rounded-lg shrink-0"
                                  title={`Problem ${probId}: ${prob.solved ? "Solved" : "Unsolved"} (${prob.attempts} attempts)`}
                                >
                                  {probId}
                                </Badge>
                              );
                            })}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Mobile Stacked Card View */}
              <div className="block sm:hidden divide-y divide-slate-100 dark:divide-slate-850">
                {paginatedParticipants.map((p) => (
                  <div key={p.id} className="p-5 space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center space-x-3">
                        <div
                          style={{ background: getGradientLogo(p.institution) }}
                          className="h-8 w-8 rounded-xl flex items-center justify-center text-white font-black text-[10px] shadow-sm shrink-0"
                        >
                          {getInstitutionInitials(p.institution)}
                        </div>
                        <div>
                          <h4 className="font-extrabold text-slate-900 dark:text-white leading-tight">
                            {p.name}
                          </h4>
                          <span className="text-[10px] text-slate-500 font-semibold block leading-tight pt-0.5">
                            {p.institution}
                          </span>
                        </div>
                      </div>
                      <Badge variant="secondary" className="font-extrabold">
                        #{p.rank}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-950/40 p-3 rounded-xl border border-slate-105 dark:border-slate-850 text-xs">
                      <div>
                        <span className="text-[9px] font-black text-slate-400 dark:text-slate-550 block uppercase tracking-wider">Solved</span>
                        <span className="font-mono font-black text-emerald-500 block pt-0.5">{p.solvedCount} Problems</span>
                      </div>
                      <div>
                        <span className="text-[9px] font-black text-slate-400 dark:text-slate-550 block uppercase tracking-wider">Penalty</span>
                        <span className="font-mono font-bold text-slate-655 dark:text-slate-400 block pt-0.5">{p.totalPenalty} min</span>
                      </div>
                    </div>

                    {/* Solve Badges Matrix */}
                    <div className="flex items-center space-x-1.5 overflow-x-auto pb-1">
                      {Object.keys(p.problems).sort().map((probId) => {
                        const prob = p.problems[probId];
                        return (
                          <Badge
                            key={probId}
                            variant={
                              prob.solved
                                ? "success"
                                : prob.attempts > 0
                                ? "danger"
                                : "outline"
                            }
                            className="h-6.5 w-6.5 p-0 flex items-center justify-center font-bold font-mono text-[9px] rounded-lg shrink-0"
                          >
                            {probId}
                          </Badge>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Pagination Footer */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-6 py-4.5 border-t border-slate-100 dark:border-slate-850 shrink-0">
              <span className="text-xs text-slate-500 font-bold">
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
    </div>
  );
}

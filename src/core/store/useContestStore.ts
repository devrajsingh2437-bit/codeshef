import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  ContestStatus,
  ProblemDetail,
  Participant,
  Submission,
  Activity,
  RejudgeHistory,
} from "@/core/types";
import {
  calculateParticipantProblems,
  calculateParticipantScore,
  rankParticipants,
} from "@/core/utils/ranking";

interface ContestState {
  // State
  status: ContestStatus;
  elapsedTime: number; // in seconds
  duration: number; // in seconds (5 hours = 18000)
  problems: ProblemDetail[];
  participants: Participant[];
  submissions: Submission[];
  freezeLeaderboard: boolean;
  freezeTimestamp: number; // in seconds (4 hours = 14400)
  rejudgeHistory: RejudgeHistory[];
  activityLog: Activity[];
  isSimulating: boolean;
  simulationSpeed: number; // 1x, 5x, 10x
  dragLayout: string[];
  theme: "light" | "dark";

  // Actions
  setTheme: (theme: "light" | "dark") => void;
  startContest: () => void;
  pauseContest: () => void;
  tickTime: (amount: number) => void;
  setElapsedTime: (seconds: number) => void;
  addSubmission: (submission: Omit<Submission, "id" | "submittedAt" | "timestamp" | "frozen">) => void;
  rejudgeSubmission: (submissionId: string, newVerdict: Submission["verdict"]) => void;
  undoLastRejudge: () => void;
  setFreezeLeaderboard: (frozen: boolean) => void;
  setSimulationSpeed: (speed: number) => void;
  toggleSimulation: () => void;
  setDragLayout: (layout: string[]) => void;
  addActivity: (message: string, type: Activity["type"], severity: Activity["severity"]) => void;
  resetContest: () => void;
  simulateTick: () => void;
  recompileParticipants: () => void;
}

// Seed Initial Data
const INITIAL_PROBLEMS: ProblemDetail[] = [
  { id: "A", title: "Chef and Queries", points: 100 },
  { id: "B", title: "Subarray Sums", points: 200 },
  { id: "C", title: "Tree Operations", points: 300 },
  { id: "D", title: "String Minimization", points: 400 },
  { id: "E", title: "Graph Coloring", points: 500 },
  { id: "F", title: "Matrix Exponentiation", points: 600 },
];

const INITIAL_PARTICIPANTS: Omit<Participant, "problems" | "rank" | "solvedCount" | "totalPenalty" | "lastAcceptedTime">[] = [
  { id: "P1", name: "tourist", institution: "ITMO University" },
  { id: "P2", name: "ecnerwala", institution: "Harvard University" },
  { id: "P3", name: "um_nik", institution: "Ural Federal University" },
  { id: "P4", name: "ksun48", institution: "MIT" },
  { id: "P5", name: "radewoosh", institution: "Warsaw University" },
  { id: "P6", name: "Benq", institution: "Clemson University" },
  { id: "P7", name: "striker", institution: "IIT Roorkee" },
  { id: "P8", name: "charlie", institution: "IIIT Hyderabad" },
  { id: "P9", name: "dev_coder", institution: "IIT Bombay" },
  { id: "P10", name: "binary_boss", institution: "BITS Pilani" },
];

const INITIAL_SUBMISSIONS: Omit<Submission, "submittedAt">[] = [
  { id: "S1", participantId: "P1", participantName: "tourist", problemId: "A", language: "cpp", verdict: "AC", timestamp: 120, frozen: false },
  { id: "S2", participantId: "P2", participantName: "ecnerwala", problemId: "A", language: "cpp", verdict: "AC", timestamp: 180, frozen: false },
  { id: "S3", participantId: "P3", participantName: "um_nik", problemId: "A", language: "python", verdict: "AC", timestamp: 240, frozen: false },
  { id: "S4", participantId: "P4", participantName: "ksun48", problemId: "A", language: "cpp", verdict: "WA", timestamp: 300, frozen: false },
  { id: "S5", participantId: "P4", participantName: "ksun48", problemId: "A", language: "cpp", verdict: "AC", timestamp: 420, frozen: false },
  { id: "S6", participantId: "P5", participantName: "radewoosh", problemId: "A", language: "go", verdict: "AC", timestamp: 500, frozen: false },
  
  { id: "S7", participantId: "P1", participantName: "tourist", problemId: "B", language: "cpp", verdict: "WA", timestamp: 900, frozen: false },
  { id: "S8", participantId: "P1", participantName: "tourist", problemId: "B", language: "cpp", verdict: "AC", timestamp: 1100, frozen: false },
  { id: "S9", participantId: "P2", participantName: "ecnerwala", problemId: "B", language: "cpp", verdict: "AC", timestamp: 1200, frozen: false },
  { id: "S10", participantId: "P3", participantName: "um_nik", problemId: "B", language: "cpp", verdict: "TLE", timestamp: 1300, frozen: false },
  { id: "S11", participantId: "P3", participantName: "um_nik", problemId: "B", language: "cpp", verdict: "AC", timestamp: 1500, frozen: false },
  
  { id: "S12", participantId: "P1", participantName: "tourist", problemId: "C", language: "cpp", verdict: "AC", timestamp: 2400, frozen: false },
  { id: "S13", participantId: "P2", participantName: "ecnerwala", problemId: "C", language: "cpp", verdict: "AC", timestamp: 2600, frozen: false },
  { id: "S14", participantId: "P4", participantName: "ksun48", problemId: "B", language: "cpp", verdict: "AC", timestamp: 3200, frozen: false },
  { id: "S15", participantId: "P6", participantName: "Benq", problemId: "A", language: "java", verdict: "AC", timestamp: 3500, frozen: false },
  { id: "S16", participantId: "P6", participantName: "Benq", problemId: "B", language: "java", verdict: "AC", timestamp: 4200, frozen: false },
  
  { id: "S17", participantId: "P7", participantName: "striker", problemId: "A", language: "cpp", verdict: "AC", timestamp: 4500, frozen: false },
  { id: "S18", participantId: "P8", participantName: "charlie", problemId: "A", language: "cpp", verdict: "AC", timestamp: 4800, frozen: false },
  { id: "S19", participantId: "P9", participantName: "dev_coder", problemId: "A", language: "cpp", verdict: "WA", timestamp: 5000, frozen: false },
  { id: "S20", participantId: "P9", participantName: "dev_coder", problemId: "A", language: "cpp", verdict: "AC", timestamp: 5300, frozen: false },
  
  { id: "S21", participantId: "P1", participantName: "tourist", problemId: "D", language: "cpp", verdict: "AC", timestamp: 6000, frozen: false },
  { id: "S22", participantId: "P2", participantName: "ecnerwala", problemId: "D", language: "cpp", verdict: "AC", timestamp: 6500, frozen: false },
  { id: "S23", participantId: "P3", participantName: "um_nik", problemId: "C", language: "python", verdict: "AC", timestamp: 7000, frozen: false },
  { id: "S24", participantId: "P5", participantName: "radewoosh", problemId: "B", language: "go", verdict: "AC", timestamp: 7200, frozen: false },
  { id: "S25", participantId: "P5", participantName: "radewoosh", problemId: "C", language: "go", verdict: "WA", timestamp: 8000, frozen: false },
];

const INITIAL_ACTIVITIES: Activity[] = [
  { id: "act_init", type: "SYSTEM", message: "Contest control center initialized successfully.", timestamp: new Date(Date.now() - 3600000).toISOString(), severity: "success" },
  { id: "act_start", type: "SYSTEM", message: "Contest status set to RUNNING.", timestamp: new Date(Date.now() - 3000000).toISOString(), severity: "info" },
  { id: "act_sub1", type: "SUBMISSION", message: "tourist submitted Problem A: Chef and Queries (AC)", timestamp: new Date(Date.now() - 2500000).toISOString(), severity: "success" },
  { id: "act_sub2", type: "SUBMISSION", message: "ecnerwala submitted Problem A: Chef and Queries (AC)", timestamp: new Date(Date.now() - 2400000).toISOString(), severity: "success" },
];

// Helper to compute participant list with rankings and scores
export function compileStandings(
  participantsBase: typeof INITIAL_PARTICIPANTS,
  submissions: Submission[],
  problems: string[],
  ignoreFrozen: boolean = false
): Participant[] {
  const baseStandings = participantsBase.map((p) => {
    const pProblems = calculateParticipantProblems(p.id, submissions, problems, ignoreFrozen);
    const score = calculateParticipantScore(pProblems);
    return {
      ...p,
      problems: pProblems,
      ...score,
    };
  });

  return rankParticipants(baseStandings);
}

export const useContestStore = create<ContestState>()(
  persist(
    (set, get) => {
      const formatContestTime = (sec: number) => {
        const h = Math.floor(sec / 3600);
        const m = Math.floor((sec % 3600) / 60);
        const s = sec % 60;
        return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
      };

      const initialSubmissionsWithTime = INITIAL_SUBMISSIONS.map((s) => ({
        ...s,
        submittedAt: formatContestTime(s.timestamp),
      })) as Submission[];

      const initialParticipants = compileStandings(
        INITIAL_PARTICIPANTS,
        initialSubmissionsWithTime,
        INITIAL_PROBLEMS.map((p) => p.id),
        false
      );

      return {
        // Initial State
        status: "RUNNING",
        elapsedTime: 9500, // starting partly into the contest
        duration: 18000,
        problems: INITIAL_PROBLEMS,
        participants: initialParticipants,
        submissions: initialSubmissionsWithTime,
        freezeLeaderboard: false,
        freezeTimestamp: 14400, // 4 hours
        rejudgeHistory: [],
        activityLog: INITIAL_ACTIVITIES,
        isSimulating: false,
        simulationSpeed: 1,
        dragLayout: ["charts", "problems"],
        theme: "dark",

        // Actions
        setTheme: (theme) => set({ theme }),

        startContest: () => {
          set({ status: "RUNNING" });
          get().addActivity("Contest resumed / started.", "SYSTEM", "info");
        },

        pauseContest: () => {
          set({ status: "NOT_STARTED" });
          get().addActivity("Contest paused.", "SYSTEM", "warning");
        },

        tickTime: (amount) => {
          const { elapsedTime, duration, status } = get();
          if (status !== "RUNNING" && status !== "FROZEN") return;

          const newTime = Math.min(elapsedTime + amount, duration);
          
          // Auto freeze check
          let nextStatus: ContestStatus = status;
          let wasFrozen = get().freezeLeaderboard;
          let nextFreeze = get().freezeLeaderboard;

          if (newTime >= get().freezeTimestamp && newTime < duration && !wasFrozen) {
            nextFreeze = true;
            nextStatus = "FROZEN";
          } else if (newTime >= duration) {
            nextStatus = "FINISHED";
            nextFreeze = false; // unfreeze automatically at end of contest
          }

          set({
            elapsedTime: newTime,
            status: nextStatus,
            freezeLeaderboard: nextFreeze,
          });

          // Recompile standings in case time progression alters them (e.g. at end)
          get().recompileParticipants();

          if (nextStatus === "FINISHED") {
            get().addActivity("Contest has ended!", "SYSTEM", "danger");
          } else if (nextStatus === "FROZEN" && status !== "FROZEN") {
            get().addActivity("Contest entered Freeze mode (Last hour). Standings are frozen.", "FREEZE", "warning");
          }
        },

        setElapsedTime: (seconds) => {
          const { duration } = get();
          const newTime = Math.max(0, Math.min(seconds, duration));
          
          // Set status based on time
          let nextStatus: ContestStatus = "RUNNING";
          let nextFreeze = get().freezeLeaderboard;
          
          if (newTime >= duration) {
            nextStatus = "FINISHED";
            nextFreeze = false;
          } else if (newTime >= get().freezeTimestamp) {
            nextStatus = "FROZEN";
            nextFreeze = true;
          } else {
            nextStatus = "RUNNING";
          }

          set({
            elapsedTime: newTime,
            status: nextStatus,
            freezeLeaderboard: nextFreeze,
          });
          
          get().recompileParticipants();
        },

        addSubmission: (submissionData) => {
          const { submissions, elapsedTime, freezeLeaderboard, freezeTimestamp, status } = get();
          if (status === "FINISHED") return;

          const id = "S" + (submissions.length + 1);
          const timestamp = elapsedTime;
          const isFrozen = freezeLeaderboard || timestamp >= freezeTimestamp;

          const newSubmission: Submission = {
            ...submissionData,
            id,
            timestamp,
            submittedAt: formatContestTime(timestamp),
            frozen: isFrozen,
          };

          const updatedSubmissions = [...submissions, newSubmission];

          // Logs activity
          const severity = newSubmission.verdict === "AC" ? "success" : newSubmission.verdict === "WA" ? "danger" : "warning";
          const freezeMsg = isFrozen ? " (Standings Frozen)" : "";
          const activityMsg = `${newSubmission.participantName} submitted Problem ${newSubmission.problemId} - Verdict: ${newSubmission.verdict}${freezeMsg}`;

          set((state) => ({
            submissions: updatedSubmissions,
            activityLog: [
              {
                id: `act_${Date.now()}`,
                type: "SUBMISSION" as const,
                message: activityMsg,
                timestamp: new Date().toISOString(),
                severity: severity as Activity["severity"],
              },
              ...state.activityLog,
            ].slice(0, 100), // Cap at 100 items
          }));

          get().recompileParticipants();
        },

        rejudgeSubmission: (submissionId, newVerdict) => {
          const { submissions, rejudgeHistory } = get();
          const subIdx = submissions.findIndex((s) => s.id === submissionId);
          if (subIdx === -1) return;

          const originalSubmission = submissions[subIdx];
          const previousVerdict = originalSubmission.verdict;

          // Update the submission verdict
          const updatedSubmissions = [...submissions];
          updatedSubmissions[subIdx] = {
            ...originalSubmission,
            verdict: newVerdict,
          };

          // Record in rejudge history
          const historyItem: RejudgeHistory = {
            id: `rej_${Date.now()}`,
            submissionId,
            participantName: originalSubmission.participantName,
            problemId: originalSubmission.problemId,
            previousVerdict,
            newVerdict,
            timestamp: new Date().toISOString(),
          };

          const logMsg = `Rejudged submission #${submissionId} (${originalSubmission.participantName} - Problem ${originalSubmission.problemId}): Changed verdict from ${previousVerdict} to ${newVerdict}.`;

          set((state) => ({
            submissions: updatedSubmissions,
            rejudgeHistory: [historyItem, ...rejudgeHistory],
            activityLog: [
              {
                id: `act_rej_${Date.now()}`,
                type: "REJUDGE" as const,
                message: logMsg,
                timestamp: new Date().toISOString(),
                severity: "info",
              },
              ...state.activityLog,
            ],
          }));

          get().recompileParticipants();
        },

        undoLastRejudge: () => {
          const { rejudgeHistory, submissions } = get();
          if (rejudgeHistory.length === 0) return;

          const lastRejudge = rejudgeHistory[0];
          const subIdx = submissions.findIndex((s) => s.id === lastRejudge.submissionId);
          if (subIdx === -1) return;

          // Revert the verdict
          const updatedSubmissions = [...submissions];
          updatedSubmissions[subIdx] = {
            ...submissions[subIdx],
            verdict: lastRejudge.previousVerdict,
          };

          const logMsg = `Undid rejudge of submission #${lastRejudge.submissionId}. Reverted verdict from ${lastRejudge.newVerdict} back to ${lastRejudge.previousVerdict}.`;

          set((state) => ({
            submissions: updatedSubmissions,
            rejudgeHistory: rejudgeHistory.slice(1),
            activityLog: [
              {
                id: `act_undo_${Date.now()}`,
                type: "REJUDGE" as const,
                message: logMsg,
                timestamp: new Date().toISOString(),
                severity: "info",
              },
              ...state.activityLog,
            ],
          }));

          get().recompileParticipants();
        },

        setFreezeLeaderboard: (frozen) => {
          const { status } = get();
          let nextStatus = status;

          if (frozen && status === "RUNNING") {
            nextStatus = "FROZEN";
          } else if (!frozen && status === "FROZEN") {
            nextStatus = "RUNNING";
          }

          set({
            freezeLeaderboard: frozen,
            status: nextStatus,
          });

          get().recompileParticipants();

          get().addActivity(
            frozen ? "Leaderboard frozen manually." : "Leaderboard unfrozen manually. Standings updated.",
            frozen ? "FREEZE" : "UNFREEZE",
            frozen ? "warning" : "success"
          );
        },

        setSimulationSpeed: (speed) => set({ simulationSpeed: speed }),

        toggleSimulation: () => {
          const current = get().isSimulating;
          set({ isSimulating: !current });
          get().addActivity(
            !current ? "Real-time submission simulator started." : "Real-time submission simulator paused.",
            "SYSTEM",
            "info"
          );
        },

        setDragLayout: (layout) => set({ dragLayout: layout }),

        addActivity: (message, type, severity) => {
          set((state) => ({
            activityLog: [
              {
                id: `act_${Date.now()}`,
                type,
                message,
                timestamp: new Date().toISOString(),
                severity,
              },
              ...state.activityLog,
            ].slice(0, 100),
          }));
        },

        resetContest: () => {
          const initialStandings = compileStandings(
            INITIAL_PARTICIPANTS,
            initialSubmissionsWithTime,
            INITIAL_PROBLEMS.map((p) => p.id),
            false
          );

          set({
            status: "RUNNING",
            elapsedTime: 9500,
            duration: 18000,
            participants: initialStandings,
            submissions: initialSubmissionsWithTime,
            freezeLeaderboard: false,
            rejudgeHistory: [],
            activityLog: [
              {
                id: `act_reset_${Date.now()}`,
                type: "SYSTEM" as const,
                message: "Contest state reset to seed configuration.",
                timestamp: new Date().toISOString(),
                severity: "info",
              },
            ],
            isSimulating: false,
            simulationSpeed: 1,
          });
        },

        simulateTick: () => {
          const { status, participants, problems } = get();
          if (status === "FINISHED" || status === "NOT_STARTED") return;

          const randParticipant = participants[Math.floor(Math.random() * participants.length)];
          const randProblem = problems[Math.floor(Math.random() * problems.length)];
          const languages: Submission["language"][] = ["cpp", "java", "python", "go"];
          const randLang = languages[Math.floor(Math.random() * languages.length)];
          
          const rand = Math.random();
          let verdict: Submission["verdict"] = "WA";
          if (rand < 0.45) verdict = "AC";
          else if (rand < 0.80) verdict = "WA";
          else if (rand < 0.92) verdict = "TLE";
          else if (rand < 0.97) verdict = "RE";
          else verdict = "CE";

          get().addSubmission({
            participantId: randParticipant.id,
            participantName: randParticipant.name,
            problemId: randProblem.id,
            language: randLang,
            verdict,
          });
        },

        recompileParticipants: () => {
          const { submissions, problems, freezeLeaderboard } = get();
          const updated = compileStandings(
            INITIAL_PARTICIPANTS,
            submissions,
            problems.map((p) => p.id),
            freezeLeaderboard
          );
          set({ participants: updated });
        },
      };
    },
    {
      name: "contest-control-center-persist-store",
      partialize: (state) => ({
        submissions: state.submissions,
        rejudgeHistory: state.rejudgeHistory,
        activityLog: state.activityLog,
        dragLayout: state.dragLayout,
        theme: state.theme,
        freezeLeaderboard: state.freezeLeaderboard,
        elapsedTime: state.elapsedTime,
        status: state.status,
      }),
    }
  )
);

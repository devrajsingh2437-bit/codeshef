import { Participant, Submission, ProblemStatus } from "@/core/types";

// Constant: penalty per wrong attempt (in minutes)
export const PENALTY_PER_FAILED_ATTEMPT = 20;

/**
 * Calculates a participant's problem status and penalty based on their submissions.
 * Supports freeze logic: if frozen is active, submissions made during the freeze
 * are counted as "pending" and do not update the solved/penalty state visible in the frozen leaderboard.
 */
export function calculateParticipantProblems(
  participantId: string,
  submissions: Submission[],
  problems: string[], // list of problem IDs: ['A', 'B', 'C', ...]
  ignoreFrozenSubmissions: boolean = false
): Record<string, ProblemStatus> {
  const result: Record<string, ProblemStatus> = {};

  // Initialize
  for (const probId of problems) {
    result[probId] = {
      problemId: probId,
      solved: false,
      attempts: 0,
      pendingFreezeCount: 0,
      hasPendingFreeze: false,
      verdicts: [],
    };
  }

  // Sort submissions by timestamp ascending to process in chronological order
  const participantSubmissions = submissions
    .filter((s) => s.participantId === participantId)
    .sort((a, b) => a.timestamp - b.timestamp);

  for (const sub of participantSubmissions) {
    const prob = result[sub.problemId];
    if (!prob) continue;

    // Record verdict
    prob.verdicts.push(sub.verdict);

    // If it's a frozen submission and we want to ignore frozen ones (for frozen leaderboard view)
    if (sub.frozen && ignoreFrozenSubmissions) {
      prob.pendingFreezeCount += 1;
      prob.hasPendingFreeze = true;
      // Do not process this submission further for the frozen view
      continue;
    }

    // If already solved, further submissions do not affect solved status or penalty
    if (prob.solved) {
      continue;
    }

    if (sub.verdict === 'AC') {
      prob.solved = true;
      prob.solvedTime = sub.timestamp;
      prob.attempts += 1; // Count the successful attempt
    } else if (sub.verdict !== 'CE' && sub.verdict !== 'PENDING') {
      // CE (Compilation Error) and PENDING do not count towards attempts/penalty in standard rules
      prob.attempts += 1;
    }
  }

  return result;
}

/**
 * Calculates the score of a participant: solvedCount and totalPenalty
 */
export function calculateParticipantScore(problems: Record<string, ProblemStatus>) {
  let solvedCount = 0;
  let totalPenalty = 0;
  let lastAcceptedTime = 0;

  for (const probId in problems) {
    const prob = problems[probId];
    if (prob.solved && prob.solvedTime !== undefined) {
      solvedCount += 1;
      
      // Penalty: solved time in minutes + 20 mins for each failed attempt before solved
      const solvedTimeInMinutes = Math.floor(prob.solvedTime / 60);
      const failedAttempts = prob.attempts - 1; // attempts includes the solved one
      const problemPenalty = solvedTimeInMinutes + failedAttempts * PENALTY_PER_FAILED_ATTEMPT;
      
      totalPenalty += problemPenalty;
      if (prob.solvedTime > lastAcceptedTime) {
        lastAcceptedTime = prob.solvedTime;
      }
    }
  }

  return { solvedCount, totalPenalty, lastAcceptedTime };
}

/**
 * Computes ranks for a list of participants according to ICPC rules:
 * 1. Solved problems (descending)
 * 2. Total penalty (ascending)
 * 3. Last accepted submission timestamp (ascending)
 * 4. Ties share the same rank, next rank is offset
 */
export function rankParticipants(participants: Omit<Participant, "rank">[]): Participant[] {
  // Clone to avoid mutating inputs
  const sorted = [...participants].sort((a, b) => {
    // 1. Solved count (descending)
    if (b.solvedCount !== a.solvedCount) {
      return b.solvedCount - a.solvedCount;
    }
    // 2. Penalty (ascending)
    if (a.totalPenalty !== b.totalPenalty) {
      return a.totalPenalty - b.totalPenalty;
    }
    // 3. Last accepted time (ascending) - earlier is better
    return a.lastAcceptedTime - b.lastAcceptedTime;
  });

  const ranked: Participant[] = [];
  let currentRank = 1;

  for (let i = 0; i < sorted.length; i++) {
    const current = sorted[i];
    if (i > 0) {
      const prev = sorted[i - 1];
      const isTied =
        current.solvedCount === prev.solvedCount &&
        current.totalPenalty === prev.totalPenalty &&
        current.lastAcceptedTime === prev.lastAcceptedTime;

      if (!isTied) {
        currentRank = i + 1;
      }
    }
    ranked.push({
      ...current,
      rank: currentRank,
    } as Participant);
  }

  return ranked;
}

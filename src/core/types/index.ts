export type ContestStatus = 'NOT_STARTED' | 'RUNNING' | 'FROZEN' | 'FINISHED';

export interface ProblemDetail {
  id: string; // 'A', 'B', etc.
  title: string;
  points: number;
}

export interface ProblemStatus {
  problemId: string;
  solved: boolean;
  attempts: number;
  solvedTime?: number; // in seconds from start
  pendingFreezeCount: number; // number of submissions pending verdict review due to freeze
  hasPendingFreeze: boolean;
  verdicts: string[]; // list of verdicts in order
}

export interface Participant {
  id: string;
  name: string;
  institution: string;
  solvedCount: number;
  totalPenalty: number; // in minutes
  problems: Record<string, ProblemStatus>; // keyed by problemId ('A', 'B', etc.)
  rank: number;
  lastAcceptedTime: number; // timestamp of last accepted submission (in seconds from start)
}

export interface Submission {
  id: string;
  participantId: string;
  participantName: string;
  problemId: string; // 'A', 'B', etc.
  language: 'cpp' | 'java' | 'python' | 'go';
  verdict: 'AC' | 'WA' | 'TLE' | 'RE' | 'CE' | 'PENDING';
  timestamp: number; // seconds from start of contest
  submittedAt: string; // ISO datetime string or formatted time
  frozen: boolean; // true if submitted during freeze period
}

export interface Activity {
  id: string;
  type: 'SUBMISSION' | 'REJUDGE' | 'FREEZE' | 'UNFREEZE' | 'SYSTEM';
  message: string;
  timestamp: string; // ISO datetime string
  severity: 'info' | 'success' | 'warning' | 'danger';
}

export interface RejudgeHistory {
  id: string;
  submissionId: string;
  participantName: string;
  problemId: string;
  previousVerdict: 'AC' | 'WA' | 'TLE' | 'RE' | 'CE' | 'PENDING';
  newVerdict: 'AC' | 'WA' | 'TLE' | 'RE' | 'CE' | 'PENDING';
  timestamp: string; // ISO datetime string
}

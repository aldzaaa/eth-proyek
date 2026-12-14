export interface AuthUser {
  editorRole?: string | null;
  id: string;
  username: string;
  isAdmin: boolean;
  points?: number;
  solvesCount?: number;
  groupId?: string | null;
  groupName?: string | null;
}

export interface ChallengeHint {
  id: string;
  cost: number;
  content: string;
  position?: number;
  isUnlocked?: boolean;
  unlockedBy?: string | null;
}

export interface ChallengeItem {
  id: string;
  title: string;
  category: string;
  categoryName?: string;
  points: number;
  pointsAwarded?: number;
  description?: string;
  solvers: number;
  solved: boolean;
  solvedBy?: string | null;
  firstBloodUser?: string | null;
  isPrivate: boolean;
  difficulty: "Easy" | "Medium" | "Hard" | "Expert";
  hints?: ChallengeHint[];
  attachments?: Array<{ id: string; filename: string; url: string }>;
}

export interface AdminChallengeHint {
  id?: string;
  cost: number;
  content: string;
  position?: number;
}

export interface AdminChallengeAttachment {
  id?: string;
  filename: string;
  url: string;
}

export interface AdminChallenge {
  id: string;
  title: string;
  category: string;
  points: number;
  flag: string;
  description: string;
  solvers: number;
  isPrivate: boolean;
  difficulty: "Easy" | "Medium" | "Hard" | "Expert";
  hints?: AdminChallengeHint[];
  attachments?: AdminChallengeAttachment[];
}

export interface AdminCategory {
  id: string;
  name: string;
  challengesCount?: number;
}

export interface AdminGroup {
  id: string;
  name: string;
  code?: string | null;
  description?: string | null;
  customPoints?: number | null;
  isAutoPoints?: boolean;
  membersCount: number;
  activeMembersCount?: number;
  totalPoints: number;
  totalSolves: number;
  createdAt: string;
  members?: Array<{ id: string; username: string; points: number; solvesCount: number; status: string }>;
}

export interface AdminUser {
  id: string;
  username: string;
  isAdmin: boolean;
  points: number;
  solvesCount: number;
  status: "ACTIVE" | "BANNED";
  joinedAt: string;
  groupId?: string | null;
  groupName?: string | null;
}

export interface GroupLeaderboardEntry {
  rank: number;
  id: string;
  name: string;
  code?: string | null;
  customPoints?: number | null;
  membersCount: number;
  totalSolves: number;
  totalPoints: number;
  lastSolve: string;
}

export interface SubmissionLog {
  id: string;
  type: "SUBMISSION" | "HINT_UNLOCK" | "SOLVE";
  username: string;
  groupName?: string | null;
  challengeId?: string;
  challengeTitle: string;
  category?: string;
  detail: string;
  pointsDelta: number;
  isCorrect?: boolean;
  isFirstBlood?: boolean;
  timestamp: string;
  createdAt: string;
}

export interface LogMetrics {
  totalSubmissions: number;
  totalCorrect: number;
  totalWrong: number;
  totalHintsUnlocked: number;
  totalHintPenalty: number;
  accuracyRate: number;
}

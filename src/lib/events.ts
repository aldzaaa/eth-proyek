import { EventEmitter } from "events";

export interface LiveSolveEvent {
  id: string;
  username: string;
  groupName?: string | null;
  challengeTitle: string;
  category: string;
  pointsAwarded: number;
  isFirstBlood?: boolean;
  solvedAt: string;
}

export interface LiveAuditEvent {
  type: "SOLVE" | "SUBMISSION_FAILED" | "HINT_UNLOCK";
  username: string;
  challengeTitle?: string;
  timestamp: string;
}

const globalForEvents = globalThis as unknown as {
  solveEventEmitter?: EventEmitter;
};

export const solveEventEmitter =
  globalForEvents.solveEventEmitter ?? new EventEmitter();

solveEventEmitter.setMaxListeners(200);

if (process.env.NODE_ENV !== "production") {
  globalForEvents.solveEventEmitter = solveEventEmitter;
}

export function broadcastSolve(event: LiveSolveEvent) {
  solveEventEmitter.emit("solve", event);
  solveEventEmitter.emit("audit", {
    type: "SOLVE",
    username: event.username,
    challengeTitle: event.challengeTitle,
    timestamp: event.solvedAt,
  });
}

export function broadcastAuditEvent(event: LiveAuditEvent) {
  solveEventEmitter.emit("audit", event);
}

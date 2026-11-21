"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import LoginModal from "@/components/LoginModal";
import LiveSolveNotifier from "@/components/LiveSolveNotifier";
import type { AuthUser, GroupLeaderboardEntry } from "@/lib/types";
import { Trophy, Crown, Medal, Clock, Shield, User } from "lucide-react";

interface LeaderboardEntry {
  rank: number;
  id: string;
  username: string;
  solves: number;
  totalPoints: number;
  groupId?: string | null;
  groupName?: string | null;
  lastSolve: string;
}

function ScoreboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
        <div className="h-36 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 animate-pulse" />
        <div className="h-44 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 animate-pulse" />
        <div className="h-36 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 animate-pulse" />
      </div>
      <div className="space-y-1.5">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-12 rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 animate-pulse" />
        ))}
      </div>
    </div>
  );
}

function PodiumCard({
  rank,
  title,
  subtitle,
  totalPoints,
  lastSolve,
}: {
  rank: number;
  title: string;
  subtitle: string;
  totalPoints: number;
  lastSolve: string;
  isGroup?: boolean;
}) {
  const config: Record<number, { border: string; bg: string; accent: string; icon: React.ReactNode; label: string }> = {
    1: {
      border: "border-emerald-300 dark:border-emerald-700",
      bg: "bg-emerald-50 dark:bg-emerald-950",
      accent: "text-emerald-700 dark:text-emerald-400",
      icon: <Crown className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />,
      label: "1ST",
    },
    2: {
      border: "border-zinc-300 dark:border-zinc-700",
      bg: "bg-zinc-100 dark:bg-zinc-900",
      accent: "text-zinc-800 dark:text-zinc-300",
      icon: <Medal className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />,
      label: "2ND",
    },
    3: {
      border: "border-amber-300 dark:border-amber-700",
      bg: "bg-amber-50 dark:bg-amber-950",
      accent: "text-amber-700 dark:text-amber-400",
      icon: <Medal className="h-4 w-4 text-amber-600 dark:text-amber-400" />,
      label: "3RD",
    },
  };

  const c = config[rank];

  return (
    <div className={`rounded-lg border ${c.border} ${c.bg} p-4 sm:p-5 flex flex-col justify-between shadow-sm dark:shadow-none transition-colors`}>
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          {c.icon}
          <span className={`font-mono-tech text-[10px] font-bold tracking-wider ${c.accent}`}>{c.label}</span>
        </div>
        <div>
          <p className="font-mono-tech text-base sm:text-lg font-bold text-zinc-950 dark:text-white truncate">{title}</p>
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-mono-tech">{subtitle}</p>
        </div>
        <div className="flex items-baseline justify-between border-t border-zinc-200 dark:border-zinc-800 pt-2.5">
          <span className={`font-mono-tech text-xl sm:text-2xl font-black ${c.accent}`}>
            {totalPoints.toLocaleString()}
          </span>
          <span className="font-mono-tech text-[10px] text-zinc-500 dark:text-zinc-400 uppercase">PTS</span>
        </div>
        <p className="flex items-center gap-1 text-[10px] text-zinc-500 dark:text-zinc-400 font-mono-tech">
          <Clock className="h-3 w-3" />
          {lastSolve}
        </p>
      </div>
    </div>
  );
}

export default function ScoreboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const [leaderboardMode, setLeaderboardMode] = useState<"individual" | "team">("team");
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [groupLeaderboard, setGroupLeaderboard] = useState<GroupLeaderboardEntry[]>([]);
  const [totalChallenges, setTotalChallenges] = useState(0);
  const [isFrozen, setIsFrozen] = useState(false);

  const fetchLeaderboardData = useCallback(async () => {
    try {
      const res = await fetch("/api/leaderboard");
      if (res.ok) {
        const data = await res.json();
        setLeaderboard(data.leaderboard || []);
        setGroupLeaderboard(data.groupLeaderboard || []);
        if (data.totalChallenges !== undefined) {
          setTotalChallenges(data.totalChallenges);
        }
        setIsFrozen(Boolean(data.isFrozen));
      }
    } catch {
      // Keep state
    }
  }, []);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.user) setUser(data.user);
        return fetchLeaderboardData();
      })
      .catch(() => {})
      .finally(() => {
        setIsLoading(false);
      });

    const interval = setInterval(() => {
      void fetchLeaderboardData();
    }, 5000);

    return () => clearInterval(interval);
  }, [fetchLeaderboardData]);

  const handleLoginSuccess = (loggedInUser: AuthUser) => {
    setUser(loggedInUser);
    if (loggedInUser.isAdmin) {
      router.push("/admin");
    } else {
      router.push("/challenges");
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      setUser(null);
    }
  };

  const top3Individual = leaderboard.slice(0, 3);
  const restIndividual = leaderboard.slice(3);

  const top3Group = groupLeaderboard.slice(0, 3);
  const restGroup = groupLeaderboard.slice(3);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-100 flex flex-col pb-28 sm:pb-0 transition-colors duration-250">
      <Navbar
        user={user}
        onLoginClick={() => setIsLoginOpen(true)}
        onLogoutClick={handleLogout}
      />

      <main className="flex-1 py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6 sm:mb-8">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tighter text-zinc-950 dark:text-white uppercase">
                  LEADERBOARD
                </h1>
                {isFrozen && (
                  <span className="rounded bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/40 px-2 py-0.5 text-xs font-mono-tech font-bold uppercase">
                    FROZEN
                  </span>
                )}
              </div>
              <p className="font-mono-tech text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                TIE-BREAKER: LAST SOLVE TIMESTAMP
              </p>
            </div>

            {/* Switch Mode: Team vs Individual */}
            <div className="flex items-center gap-3">
              <div className="flex items-center p-1 rounded-lg border border-zinc-300 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 font-mono-tech text-xs font-bold">
                <button
                  onClick={() => setLeaderboardMode("team")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all ${
                    leaderboardMode === "team"
                      ? "bg-white dark:bg-zinc-800 text-emerald-600 dark:text-emerald-400 shadow-sm"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                  }`}
                >
                  <Shield className="h-3.5 w-3.5" />
                  <span>Team Leaderboard</span>
                </button>
                <button
                  onClick={() => setLeaderboardMode("individual")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all ${
                    leaderboardMode === "individual"
                      ? "bg-white dark:bg-zinc-800 text-amber-600 dark:text-amber-400 shadow-sm"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                  }`}
                >
                  <User className="h-3.5 w-3.5" />
                  <span>Individual</span>
                </button>
              </div>

              <div className="hidden sm:flex items-center gap-1.5 rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1 text-xs font-mono-tech text-zinc-500 dark:text-zinc-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                <span className="font-bold tracking-wider uppercase">LIVE</span>
              </div>
            </div>
          </div>

          {isLoading ? (
            <ScoreboardSkeleton />
          ) : leaderboardMode === "team" ? (
            /* TEAM LEADERBOARD VIEW */
            <div className="space-y-6 sm:space-y-8">
              {top3Group.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 items-end">
                  {top3Group[1] && (
                    <div className="order-2 md:order-1">
                      <PodiumCard
                        rank={2}
                        title={top3Group[1].name}
                        subtitle={`${top3Group[1].membersCount} Members • ${top3Group[1].totalSolves} Solves`}
                        totalPoints={top3Group[1].totalPoints}
                        lastSolve={top3Group[1].lastSolve}
                        isGroup
                      />
                    </div>
                  )}
                  {top3Group[0] && (
                    <div className="order-1 md:order-2">
                      <PodiumCard
                        rank={1}
                        title={top3Group[0].name}
                        subtitle={`${top3Group[0].membersCount} Members • ${top3Group[0].totalSolves} Solves`}
                        totalPoints={top3Group[0].totalPoints}
                        lastSolve={top3Group[0].lastSolve}
                        isGroup
                      />
                    </div>
                  )}
                  {top3Group[2] && (
                    <div className="order-3">
                      <PodiumCard
                        rank={3}
                        title={top3Group[2].name}
                        subtitle={`${top3Group[2].membersCount} Members • ${top3Group[2].totalSolves} Solves`}
                        totalPoints={top3Group[2].totalPoints}
                        lastSolve={top3Group[2].lastSolve}
                        isGroup
                      />
                    </div>
                  )}
                </div>
              ) : null}

              <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden shadow-sm dark:shadow-none transition-colors">
                <div className="w-full">
                  {/* Table Header */}
                  <div className="grid grid-cols-[38px_1fr_65px_85px] sm:grid-cols-[55px_1fr_100px_90px_120px_110px] gap-2 px-3 sm:px-4 py-2.5 text-[10px] font-mono-tech font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
                    <span>Rank</span>
                    <span>Team / Group</span>
                    <span className="hidden sm:inline">Code</span>
                    <span className="text-center">Members</span>
                    <span className="text-right">Points</span>
                    <span className="hidden sm:inline text-right">Last Solve</span>
                  </div>

                  {top3Group.map((entry) => (
                    <div
                      key={entry.id}
                      className={`grid grid-cols-[38px_1fr_65px_85px] sm:grid-cols-[55px_1fr_100px_90px_120px_110px] gap-2 px-3 sm:px-4 py-2.5 sm:py-3 border-b border-zinc-100 dark:border-zinc-800 text-xs sm:text-sm items-center ${
                        user?.groupId === entry.id
                          ? "bg-emerald-50 dark:bg-emerald-950 border-l-2 border-l-emerald-500"
                          : "hover:bg-zinc-50 dark:hover:bg-zinc-900"
                      } transition-colors`}
                    >
                      <span className="font-mono-tech font-black text-emerald-600 dark:text-emerald-400 text-xs sm:text-sm">
                        #{String(entry.rank).padStart(2, "0")}
                      </span>
                      <div className="flex flex-col min-w-0 pr-1">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="font-mono-tech font-bold text-zinc-900 dark:text-white truncate text-xs sm:text-sm">
                            {entry.name}
                          </span>
                          {user?.groupId === entry.id && (
                            <span className="rounded bg-emerald-500/20 px-1 py-0.2 text-[8px] sm:text-[9px] font-mono-tech font-bold text-emerald-700 dark:text-emerald-400 shrink-0">
                              YOU
                            </span>
                          )}
                        </div>
                        {entry.code && (
                          <span className="font-mono-tech text-[10px] text-zinc-500 sm:hidden">
                            [{entry.code}]
                          </span>
                        )}
                      </div>
                      <span className="hidden sm:inline font-mono-tech text-xs text-zinc-500 dark:text-zinc-400">
                        {entry.code || "-"}
                      </span>
                      <span className="font-mono-tech text-zinc-600 dark:text-zinc-400 text-center text-[11px] sm:text-xs">
                        {entry.membersCount}
                      </span>
                      <span className="font-mono-tech font-black text-emerald-600 dark:text-emerald-400 text-right text-xs sm:text-sm">
                        {entry.totalPoints.toLocaleString()} <span className="text-[10px] sm:text-xs font-normal text-zinc-500">PTS</span>
                      </span>
                      <span className="hidden sm:inline font-mono-tech text-[11px] text-zinc-500 dark:text-zinc-400 text-right">
                        {entry.lastSolve}
                      </span>
                    </div>
                  ))}

                  {restGroup.map((entry) => (
                    <div
                      key={entry.id}
                      className={`grid grid-cols-[38px_1fr_65px_85px] sm:grid-cols-[55px_1fr_100px_90px_120px_110px] gap-2 px-3 sm:px-4 py-2.5 sm:py-3 border-b border-zinc-100 dark:border-zinc-800 text-xs sm:text-sm items-center ${
                        user?.groupId === entry.id
                          ? "bg-emerald-50 dark:bg-emerald-950 border-l-2 border-l-emerald-500"
                          : "hover:bg-zinc-50 dark:hover:bg-zinc-900"
                      } transition-colors`}
                    >
                      <span className="font-mono-tech font-bold text-zinc-400 dark:text-zinc-500 text-xs sm:text-sm">
                        #{String(entry.rank).padStart(2, "0")}
                      </span>
                      <div className="flex flex-col min-w-0 pr-1">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="font-mono-tech font-bold text-zinc-700 dark:text-zinc-300 truncate text-xs sm:text-sm">
                            {entry.name}
                          </span>
                          {user?.groupId === entry.id && (
                            <span className="rounded bg-emerald-500/20 px-1 py-0.2 text-[8px] sm:text-[9px] font-mono-tech font-bold text-emerald-700 dark:text-emerald-400 shrink-0">
                              YOU
                            </span>
                          )}
                        </div>
                        {entry.code && (
                          <span className="font-mono-tech text-[10px] text-zinc-500 sm:hidden">
                            [{entry.code}]
                          </span>
                        )}
                      </div>
                      <span className="hidden sm:inline font-mono-tech text-xs text-zinc-500 dark:text-zinc-400">
                        {entry.code || "-"}
                      </span>
                      <span className="font-mono-tech text-zinc-600 dark:text-zinc-400 text-center text-[11px] sm:text-xs">
                        {entry.membersCount}
                      </span>
                      <span className="font-mono-tech font-bold text-zinc-700 dark:text-zinc-300 text-right text-xs sm:text-sm">
                        {entry.totalPoints.toLocaleString()} <span className="text-[10px] sm:text-xs font-normal text-zinc-500">PTS</span>
                      </span>
                      <span className="hidden sm:inline font-mono-tech text-[11px] text-zinc-500 dark:text-zinc-400 text-right">
                        {entry.lastSolve}
                      </span>
                    </div>
                  ))}

                  {groupLeaderboard.length === 0 && (
                    <div className="p-8 text-center text-xs font-mono-tech text-zinc-500">
                      Belum ada data kelompok / tim.
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* INDIVIDUAL LEADERBOARD VIEW */
            <div className="space-y-6 sm:space-y-8">
              {top3Individual.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 items-end">
                  {top3Individual[1] && (
                    <div className="order-2 md:order-1">
                      <PodiumCard
                        rank={2}
                        title={top3Individual[1].username}
                        subtitle={`${top3Individual[1].groupName || "Individual"} • ${top3Individual[1].solves}/${totalChallenges} solved`}
                        totalPoints={top3Individual[1].totalPoints}
                        lastSolve={top3Individual[1].lastSolve}
                      />
                    </div>
                  )}
                  {top3Individual[0] && (
                    <div className="order-1 md:order-2">
                      <PodiumCard
                        rank={1}
                        title={top3Individual[0].username}
                        subtitle={`${top3Individual[0].groupName || "Individual"} • ${top3Individual[0].solves}/${totalChallenges} solved`}
                        totalPoints={top3Individual[0].totalPoints}
                        lastSolve={top3Individual[0].lastSolve}
                      />
                    </div>
                  )}
                  {top3Individual[2] && (
                    <div className="order-3">
                      <PodiumCard
                        rank={3}
                        title={top3Individual[2].username}
                        subtitle={`${top3Individual[2].groupName || "Individual"} • ${top3Individual[2].solves}/${totalChallenges} solved`}
                        totalPoints={top3Individual[2].totalPoints}
                        lastSolve={top3Individual[2].lastSolve}
                      />
                    </div>
                  )}
                </div>
              ) : null}

              <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden shadow-sm dark:shadow-none transition-colors">
                <div className="w-full">
                  {/* Table Header */}
                  <div className="grid grid-cols-[38px_1fr_65px_85px] sm:grid-cols-[55px_1fr_110px_90px_110px_110px] gap-2 px-3 sm:px-4 py-2.5 text-[10px] font-mono-tech font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
                    <span>Rank</span>
                    <span>Handle</span>
                    <span className="hidden sm:inline">Team</span>
                    <span className="text-right">Solves</span>
                    <span className="text-right">Points</span>
                    <span className="hidden sm:inline text-right">Last Solve</span>
                  </div>

                  {top3Individual.map((entry) => (
                    <div
                      key={entry.id || entry.rank}
                      className={`grid grid-cols-[38px_1fr_65px_85px] sm:grid-cols-[55px_1fr_110px_90px_110px_110px] gap-2 px-3 sm:px-4 py-2.5 sm:py-3 border-b border-zinc-100 dark:border-zinc-800 text-xs sm:text-sm items-center ${
                        user?.username === entry.username
                          ? "bg-emerald-50 dark:bg-emerald-950 border-l-2 border-l-emerald-500"
                          : "hover:bg-zinc-50 dark:hover:bg-zinc-900"
                      } transition-colors`}
                    >
                      <span className="font-mono-tech font-black text-emerald-600 dark:text-emerald-400 text-xs sm:text-sm">
                        #{String(entry.rank).padStart(2, "0")}
                      </span>
                      <div className="flex flex-col min-w-0 pr-1">
                        <span className="font-mono-tech font-bold text-zinc-900 dark:text-white truncate text-xs sm:text-sm">
                          {entry.username}
                        </span>
                        {entry.groupName && (
                          <span className="font-mono-tech text-[10px] text-zinc-500 truncate sm:hidden">
                            {entry.groupName}
                          </span>
                        )}
                      </div>
                      <span className="hidden sm:inline font-mono-tech text-zinc-500 dark:text-zinc-400 text-xs truncate">
                        {entry.groupName || "-"}
                      </span>
                      <span className="font-mono-tech text-zinc-600 dark:text-zinc-400 text-right text-[11px] sm:text-xs">
                        {entry.solves}/{totalChallenges}
                      </span>
                      <span className="font-mono-tech font-black text-zinc-900 dark:text-white text-right text-xs sm:text-sm">
                        {entry.totalPoints.toLocaleString()} <span className="text-[10px] sm:text-xs font-normal text-zinc-500">PTS</span>
                      </span>
                      <span className="hidden sm:inline font-mono-tech text-[11px] text-zinc-500 dark:text-zinc-400 text-right">
                        {entry.lastSolve}
                      </span>
                    </div>
                  ))}

                  {restIndividual.map((entry) => (
                    <div
                      key={entry.id || entry.rank}
                      className={`grid grid-cols-[38px_1fr_65px_85px] sm:grid-cols-[55px_1fr_110px_90px_110px_110px] gap-2 px-3 sm:px-4 py-2.5 sm:py-3 border-b border-zinc-100 dark:border-zinc-800 text-xs sm:text-sm items-center ${
                        user?.username === entry.username
                          ? "bg-emerald-50 dark:bg-emerald-950 border-l-2 border-l-emerald-500"
                          : "hover:bg-zinc-50 dark:hover:bg-zinc-900"
                      } transition-colors`}
                    >
                      <span className="font-mono-tech font-bold text-zinc-400 dark:text-zinc-500 text-xs sm:text-sm">
                        #{String(entry.rank).padStart(2, "0")}
                      </span>
                      <div className="flex flex-col min-w-0 pr-1">
                        <span className="font-mono-tech font-bold text-zinc-700 dark:text-zinc-300 truncate text-xs sm:text-sm">
                          {entry.username}
                        </span>
                        {entry.groupName && (
                          <span className="font-mono-tech text-[10px] text-zinc-500 truncate sm:hidden">
                            {entry.groupName}
                          </span>
                        )}
                      </div>
                      <span className="hidden sm:inline font-mono-tech text-zinc-500 dark:text-zinc-400 text-xs truncate">
                        {entry.groupName || "-"}
                      </span>
                      <span className="font-mono-tech text-zinc-600 dark:text-zinc-400 text-right text-[11px] sm:text-xs">
                        {entry.solves}/{totalChallenges}
                      </span>
                      <span className="font-mono-tech font-bold text-zinc-700 dark:text-zinc-300 text-right text-xs sm:text-sm">
                        {entry.totalPoints.toLocaleString()} <span className="text-[10px] sm:text-xs font-normal text-zinc-500">PTS</span>
                      </span>
                      <span className="hidden sm:inline font-mono-tech text-[11px] text-zinc-500 dark:text-zinc-400 text-right">
                        {entry.lastSolve}
                      </span>
                    </div>
                  ))}

                  {leaderboard.length === 0 && (
                    <div className="p-8 text-center text-xs font-mono-tech text-zinc-500">
                      Belum ada data peserta di leaderboard.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

        </div>
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black py-6 transition-colors">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono-tech text-zinc-500 dark:text-zinc-400">
          <div className="flex items-center gap-2">
            <Trophy className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400" />
            <span className="font-bold text-zinc-900 dark:text-white">ETH-0</span>
            <span>&copy; 2026</span>
          </div>
          <div>Rankings refreshed</div>
        </div>
      </footer>

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      <LiveSolveNotifier />
    </div>
  );
}

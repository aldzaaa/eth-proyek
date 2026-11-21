"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import LoginModal from "@/components/LoginModal";
import ChallengeModal from "@/components/challenges/ChallengeModal";
import ChallengesSkeleton from "@/components/challenges/ChallengesSkeleton";
import LiveSolveNotifier from "@/components/LiveSolveNotifier";
import type { ChallengeItem, AuthUser } from "@/lib/types";
import { CATEGORY_TAG_COLORS, DEFAULT_CATEGORY_TAG_COLOR, DIFFICULTY_COLORS } from "@/lib/mock-data";
import {
  Terminal,
  Search,
  CheckCircle2,
  Users,
  Clock,
} from "lucide-react";

interface CategoryOption {
  id: string;
  name: string;
  count: number;
}

export default function ChallengesPage() {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const [challenges, setChallenges] = useState<ChallengeItem[]>([]);
  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "solved" | "unsolved">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedChallenge, setSelectedChallenge] = useState<ChallengeItem | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isNotStarted, setIsNotStarted] = useState(false);
  const [startAtTime, setStartAtTime] = useState<string | null>(null);

  const [flagPrefix, setFlagPrefix] = useState("ETH0{");

  const fetchChallenges = useCallback(async () => {
    try {
      const [chalRes, eventRes] = await Promise.all([
        fetch("/api/challenges"),
        fetch("/api/event"),
      ]);

      if (eventRes.ok) {
        const evData = await eventRes.json();
        setIsPaused(Boolean(evData.isPaused));
        if (evData.flagPrefix) setFlagPrefix(evData.flagPrefix);
      }

      if (chalRes.ok) {
        const data = await chalRes.json();
        if (data.eventNotStarted) {
          setIsNotStarted(true);
          setStartAtTime(data.startAt || null);
          setChallenges([]);
          setCategories([]);
          return;
        }

        setIsNotStarted(false);
        const chs: ChallengeItem[] = data.challenges || [];
        setChallenges(chs);

        const cats: Array<{ id: string; name: string }> = data.categories || [];
        const formattedCats: CategoryOption[] = [
          { id: "all", name: "All", count: chs.length },
          ...cats.map((c) => ({
            id: c.id,
            name: c.name,
            count: chs.filter((ch) => ch.category === c.id).length,
          })),
        ];
        setCategories(formattedCats);
      }
    } catch {
      // Keep state as is on error
    }
  }, []);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => {
        if (!res.ok) {
          router.push("/arena");
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (data?.user) {
          setUser(data.user);
          return fetchChallenges();
        }
      })
      .catch(() => {
        router.push("/arena");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [router, fetchChallenges]);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      setUser(null);
      router.push("/arena");
    }
  };

  const handleLoginSuccess = (loggedInUser: AuthUser) => {
    setUser(loggedInUser);
    fetchChallenges();
  };

  const handleSolvedSuccess = (challengeId: string, pointsAwarded: number) => {
    setChallenges((prev) =>
      prev.map((c) =>
        c.id === challengeId
          ? { ...c, solved: true, solvers: c.solvers + 1, pointsAwarded }
          : c
      )
    );

    setUser((prev) =>
      prev
        ? {
            ...prev,
            points: (prev.points || 0) + pointsAwarded,
            solvesCount: (prev.solvesCount || 0) + 1,
          }
        : prev
    );

    setSelectedChallenge((prev) =>
      prev && prev.id === challengeId ? { ...prev, solved: true, pointsAwarded } : prev
    );
  };

  const handleHintUnlocked = (challengeId: string, hintId: string, content: string) => {
    setChallenges((prev) =>
      prev.map((c) => {
        if (c.id !== challengeId) return c;
        const updatedHints = (c.hints || []).map((h) =>
          h.id === hintId ? { ...h, content, isUnlocked: true } : h
        );
        return { ...c, hints: updatedHints };
      })
    );

    setSelectedChallenge((prev) => {
      if (!prev || prev.id !== challengeId) return prev;
      const updatedHints = (prev.hints || []).map((h) =>
        h.id === hintId ? { ...h, content, isUnlocked: true } : h
      );
      return { ...prev, hints: updatedHints };
    });
  };

  const filteredChallenges = challenges.filter((c) => {
    if (activeCategory !== "all" && c.category !== activeCategory) return false;
    if (statusFilter === "solved" && !c.solved) return false;
    if (statusFilter === "unsolved" && c.solved) return false;
    if (searchQuery && !c.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const solvedCount = challenges.filter((c) => c.solved).length;
  const totalPoints = challenges
    .filter((c) => c.solved)
    .reduce((sum, c) => sum + (c.pointsAwarded !== undefined ? c.pointsAwarded : c.points), 0);

  if (!user && isLoading) return null;
  if (!user) return null;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-100 flex flex-col pb-28 sm:pb-0 transition-colors duration-250">
      <Navbar
        user={user}
        onLoginClick={() => setIsLoginOpen(true)}
        onLogoutClick={handleLogout}
      />

      <main className="flex-1 py-6 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-6">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tighter text-zinc-950 dark:text-white uppercase">
                  CHALLENGE ARENA
                </h1>
                {isPaused && (
                  <span className="rounded bg-amber-500/20 text-amber-700 dark:text-amber-400 border border-amber-500/40 px-2 py-0.5 text-xs font-mono-tech font-bold uppercase animate-pulse">
                    EVENT PAUSED
                  </span>
                )}
              </div>
              <p className="font-mono-tech text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Player: <span className="text-emerald-600 dark:text-emerald-400 font-bold">{user.username}</span>
                {user.groupName && (
                  <span className="ml-2 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 px-1.5 py-0.2 text-[10px] font-bold border border-emerald-500/30">
                    Team: {user.groupName}
                  </span>
                )}
                {user.isAdmin && <span className="ml-2 text-amber-700 dark:text-amber-400 font-bold">(Staff View)</span>}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-2.5 sm:px-4 sm:py-2 text-center text-xs font-mono-tech w-full sm:w-auto shadow-sm dark:shadow-none transition-colors shrink-0">
              <div>
                <span className="block text-base sm:text-lg font-black text-zinc-900 dark:text-white">{solvedCount}</span>
                <span className="text-[10px] text-zinc-500 dark:text-zinc-400 uppercase">Solved</span>
              </div>
              <div className="border-x border-zinc-200 dark:border-zinc-800 px-2 sm:px-3">
                <span className="block text-base sm:text-lg font-black text-emerald-600 dark:text-emerald-400">{totalPoints.toLocaleString()}</span>
                <span className="text-[10px] text-zinc-500 dark:text-zinc-400 uppercase">Points</span>
              </div>
              <div>
                <span className="block text-base sm:text-lg font-black text-amber-600 dark:text-amber-400">
                  {user.points !== undefined ? `${user.points} PTS` : "-"}
                </span>
                <span className="text-[10px] text-zinc-500 dark:text-zinc-400 uppercase">User Total</span>
              </div>
            </div>
          </div>

          {isLoading ? (
            <ChallengesSkeleton />
          ) : isNotStarted ? (
            <div className="flex flex-col items-center justify-center py-16 px-4 text-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/30">
                <Clock className="h-6 w-6 animate-pulse" />
              </div>
              <div className="max-w-md space-y-1">
                <h2 className="font-mono-tech text-base sm:text-lg font-bold text-zinc-950 dark:text-white uppercase">
                  Event Belum Dimulai
                </h2>
                <p className="text-xs font-mono-tech text-zinc-500 dark:text-zinc-400">
                  Arena tantangan akan dibuka sesuai waktu yang telah ditentukan oleh panitia.
                  {startAtTime && (
                    <span className="block pt-1 font-bold text-zinc-800 dark:text-zinc-200">
                      Jadwal Mulai: {new Date(startAtTime).toLocaleString()}
                    </span>
                  )}
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-5">

              <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by title..."
                    className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 pl-9 pr-3 py-2 font-mono-tech text-xs text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:border-zinc-400 dark:focus:border-zinc-700 focus:outline-none transition-colors"
                  />
                </div>
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
                  {(["all", "solved", "unsolved"] as const).map((status) => (
                    <button
                      key={status}
                      onClick={() => setStatusFilter(status)}
                      className={`rounded px-3 py-1.5 text-xs font-mono-tech font-bold uppercase transition-colors whitespace-nowrap shrink-0 ${
                        statusFilter === status
                          ? "bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white border border-zinc-900 dark:border-zinc-700"
                          : "border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-2 pr-4 scrollbar-none">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`rounded px-3 py-1 text-xs font-mono-tech font-bold transition-colors whitespace-nowrap shrink-0 ${
                      activeCategory === cat.id
                        ? "bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-700"
                        : "border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-600 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300"
                    }`}
                  >
                    {cat.name}
                    <span className="ml-1 text-[10px] text-zinc-400 dark:text-zinc-600">({cat.count})</span>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {filteredChallenges.map((challenge) => (
                  <button
                    key={challenge.id}
                    onClick={() => setSelectedChallenge(challenge)}
                    className={`group text-left rounded-lg border bg-white dark:bg-zinc-950 p-4 shadow-sm dark:shadow-none transition-colors ${
                      challenge.solved
                        ? "border-emerald-300 dark:border-emerald-500/30 hover:border-emerald-500"
                        : challenge.isPrivate
                        ? "border-amber-300 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-950 hover:border-amber-500/50"
                        : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-700"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2.5">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className={`rounded border px-1.5 py-0.2 text-[10px] font-mono-tech font-bold uppercase ${CATEGORY_TAG_COLORS[challenge.category] || DEFAULT_CATEGORY_TAG_COLOR}`}>
                          {challenge.categoryName || challenge.category}
                        </span>
                        {challenge.firstBloodUser && (
                          <span className="rounded bg-rose-500/15 border border-rose-500/30 text-rose-600 dark:text-rose-400 px-1.5 py-0.2 text-[9px] font-bold font-mono-tech flex items-center gap-1">
                            🩸 1st: {challenge.firstBloodUser}
                          </span>
                        )}
                        {challenge.isPrivate && (
                          <span className="rounded bg-amber-100 dark:bg-amber-950 px-1 py-0.2 text-[9px] font-black text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700">
                            PRIVATE
                          </span>
                        )}
                      </div>
                      {challenge.solved && (
                        <span className="flex items-center gap-1 text-[10px] font-mono-tech text-emerald-600 dark:text-emerald-400 font-bold shrink-0 ml-1">
                          <CheckCircle2 className="h-3 w-3" />
                          <span>{challenge.solvedBy ? `SOLVED (${challenge.solvedBy})` : "SOLVED"}</span>
                        </span>
                      )}
                    </div>

                    <h3 className="font-mono-tech text-sm font-bold text-zinc-900 dark:text-white mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors truncate">
                      {challenge.title}
                    </h3>

                    <div className="flex items-center justify-between text-xs font-mono-tech border-t border-zinc-100 dark:border-zinc-900 pt-2.5 mt-2.5">
                      {challenge.solved && challenge.pointsAwarded !== undefined ? (
                        <div className="flex items-baseline gap-1">
                          <span className="font-black text-emerald-600 dark:text-emerald-400">+{challenge.pointsAwarded} PTS</span>
                          {challenge.pointsAwarded < challenge.points && (
                            <span className="text-[10px] text-zinc-400 line-through">({challenge.points})</span>
                          )}
                        </div>
                      ) : (
                        <span className="font-black text-zinc-900 dark:text-white">{challenge.points} PTS</span>
                      )}
                      <span className="flex items-center gap-1 text-zinc-500 dark:text-zinc-400 text-[11px]">
                        <Users className="h-3 w-3" />
                        {challenge.solvers}
                      </span>
                      <span className={`text-[10px] font-bold ${DIFFICULTY_COLORS[challenge.difficulty]}`}>
                        {challenge.difficulty}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              {filteredChallenges.length === 0 && (
                <div className="flex flex-col items-center justify-center py-12 text-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
                  <Search className="h-6 w-6 text-zinc-400 dark:text-zinc-600 mb-2" />
                  <p className="font-mono-tech text-xs text-zinc-500 dark:text-zinc-400">No challenges matching filter criteria.</p>
                </div>
              )}

            </div>
          )}

        </div>
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black py-6 transition-colors">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono-tech text-zinc-500 dark:text-zinc-400">
          <div className="flex items-center gap-2">
            <Terminal className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-500" />
            <span className="font-bold text-zinc-900 dark:text-white">ETH-0</span>
            <span>&copy; 2026</span>
          </div>
          <div>Live Challenge Sync</div>
        </div>
      </footer>

      {selectedChallenge && (
        <ChallengeModal
          key={selectedChallenge.id}
          challenge={selectedChallenge}
          flagPrefix={flagPrefix}
          onClose={() => setSelectedChallenge(null)}
          onSolvedSuccess={handleSolvedSuccess}
          onHintUnlocked={handleHintUnlocked}
        />
      )}

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      <LiveSolveNotifier />
    </div>
  );
}

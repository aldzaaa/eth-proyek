"use client";

import { useState, useEffect } from "react";
import {
  Trophy,
  CheckCircle2,
  Clock,
  Users,
  Flag,
  X,
  AlertCircle,
  Lightbulb,
  Lock,
  Link2,
} from "lucide-react";
import type { ChallengeHint, ChallengeItem } from "@/lib/types";
import { CATEGORY_TAG_COLORS, DEFAULT_CATEGORY_TAG_COLOR, DIFFICULTY_COLORS } from "@/lib/mock-data";

export default function ChallengeModal({
  challenge,
  flagPrefix = "ETH0{",
  onClose,
  onSolvedSuccess,
  onHintUnlocked,
}: {
  challenge: ChallengeItem;
  flagPrefix?: string;
  onClose: () => void;
  onSolvedSuccess?: (challengeId: string, pointsAwarded: number) => void;
  onHintUnlocked?: (challengeId: string, hintId: string, content: string) => void;
}) {
  const [flagInput, setFlagInput] = useState("");
  const [submitState, setSubmitState] = useState<"idle" | "correct" | "wrong" | "cooldown">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [cooldown, setCooldown] = useState(0);

  const [hintsList, setHintsList] = useState<ChallengeHint[]>(challenge.hints || []);
  const [confirmingHint, setConfirmingHint] = useState<ChallengeHint | null>(null);
  const [isUnlockingHint, setIsUnlockingHint] = useState(false);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((prev) => {
        if (prev <= 1) {
          setSubmitState("idle");
          setErrorMessage("");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const totalPenalty = hintsList
    .filter((h) => h.isUnlocked)
    .reduce((sum, h) => sum + h.cost, 0);

  const netPoints = Math.max(0, challenge.points - totalPenalty);

  const handleSubmitFlag = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitState === "cooldown" || !flagInput.trim()) return;

    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          challengeId: challenge.id,
          flag: flagInput.trim(),
        }),
      });

      const data = await res.json();

      if (res.status === 429) {
        setSubmitState("cooldown");
        setCooldown(data.remainingSec || 5);
        setErrorMessage(data.error || "Cooldown active.");
        return;
      }

      if (res.status === 403) {
        setSubmitState("wrong");
        setErrorMessage(data.error || "Submission rejected.");
        return;
      }

      if (!res.ok) {
        setSubmitState("wrong");
        setErrorMessage(data.error || "Submission failed.");
        setTimeout(() => {
          setSubmitState("cooldown");
          setCooldown(5);
        }, 500);
        return;
      }

      if (data.correct) {
        setSubmitState("correct");
        setSuccessMessage(data.message || `Correct flag! +${data.pointsAwarded} PTS awarded.`);

        if (data.isFirstBlood) {
          void import("canvas-confetti").then((mod) =>
            mod.default({
              particleCount: 100,
              spread: 80,
              origin: { y: 0.6 },
              colors: ["#eeeeee", "#cccccc", "#666666", "#ffffff", "#999999"],
              disableForReducedMotion: true,
            })
          );
        } else {
          void import("canvas-confetti").then((mod) =>
            mod.default({
              particleCount: 80,
              spread: 70,
              origin: { y: 0.6 },
              colors: ["#cccccc", "#aaaaaa", "#fafafa", "#717171"],
              disableForReducedMotion: true,
            })
          );
        }

        onSolvedSuccess?.(challenge.id, data.pointsAwarded);
      } else {
        setSubmitState("wrong");
        setErrorMessage(data.message || "Incorrect flag.");
        setTimeout(() => {
          setSubmitState("cooldown");
          setCooldown(data.cooldownSec || 5);
        }, 500);
      }
    } catch {
      setSubmitState("wrong");
      setErrorMessage("Network error during submission.");
    }
  };

  const handleConfirmUnlockHint = async () => {
    if (!confirmingHint) return;
    setIsUnlockingHint(true);

    try {
      const res = await fetch("/api/hints/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hintId: confirmingHint.id }),
      });

      const data = await res.json();
      if (res.ok && data.hint) {
        setHintsList((prev) =>
          prev.map((h) =>
            h.id === data.hint.id
              ? { ...h, content: data.hint.content, isUnlocked: true }
              : h
          )
        );
        onHintUnlocked?.(challenge.id, data.hint.id, data.hint.content);
        setConfirmingHint(null);
      }
    } finally {
      setIsUnlockingHint(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm overscroll-contain animate-in fade-in duration-150">
      <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto overscroll-contain rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-6 shadow-2xl transition-colors">

        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-zinc-400 hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-white transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="space-y-5">

          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className={`rounded border px-2 py-0.5 text-[10px] font-mono-tech font-bold uppercase ${CATEGORY_TAG_COLORS[challenge.category] || DEFAULT_CATEGORY_TAG_COLOR}`}>
                {challenge.categoryName || challenge.category}
              </span>
              <span className={`text-[10px] font-mono-tech font-bold ${DIFFICULTY_COLORS[challenge.difficulty]}`}>
                {challenge.difficulty}
              </span>
            </div>
            <h2 className="font-mono-tech text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
              {challenge.title}
            </h2>
            <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs font-mono-tech text-zinc-500 dark:text-zinc-400">
              <div className="flex items-center gap-1.5">
                <Trophy className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">{netPoints} PTS</span>
                {totalPenalty > 0 && (
                  <span className="text-[10px] text-zinc-400 dark:text-zinc-500 line-through">({challenge.points} PTS)</span>
                )}
              </div>
              <span className="flex items-center gap-1">
                <Users className="h-3.5 w-3.5" />
                {challenge.solvers} solvers
              </span>
              {challenge.firstBloodUser && (
                <span className="rounded bg-rose-500/15 border border-rose-500/30 text-rose-600 dark:text-rose-400 px-1.5 py-0.2 text-[10px] font-bold">
                  🩸 1st Blood: {challenge.firstBloodUser}
                </span>
              )}
            </div>
          </div>

          <div className="rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-3.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed font-sans space-y-3">
            <p>
              {challenge.description || "Tantangan ini menuntut analisis kode dan deteksi anomali. Pecahkan puzzle untuk mengekstrak string flag resmi."}
            </p>

            {challenge.attachments && challenge.attachments.length > 0 && (
              <div className="pt-2.5 border-t border-zinc-200 dark:border-zinc-800 space-y-1.5 font-mono-tech text-xs">
                {challenge.attachments.map((att) => (
                  <div key={att.id} className="flex items-center gap-1.5 flex-wrap">
                    <Link2 className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400 shrink-0" />
                    <span className="text-zinc-500 dark:text-zinc-400">Lampiran:</span>
                    <a
                      href={att.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 hover:underline font-bold transition-colors break-all"
                    >
                      {att.filename}
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1 text-xs font-mono-tech font-bold text-zinc-700 dark:text-zinc-400">
                <Lightbulb className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400" />
                HINTS
              </span>
              <span className="text-[10px] font-mono-tech text-zinc-500 dark:text-zinc-400">Deducts score penalty on solve</span>
            </div>

            {hintsList.length > 0 ? (
              <div className="space-y-2">
                {hintsList.map((hint, idx) => {
                  return hint.isUnlocked ? (
                    <div
                      key={hint.id}
                      className="p-3 rounded border border-amber-300 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-950 text-xs font-mono-tech text-amber-900 dark:text-amber-200 space-y-1"
                    >
                      <div className="flex items-center justify-between text-[10px] font-bold text-amber-700 dark:text-amber-400 uppercase">
                        <span>HINT {idx + 1} UNLOCKED</span>
                        <span>&minus;{hint.cost} PTS APPLIED</span>
                      </div>
                      <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed font-sans">{hint.content}</p>
                    </div>
                  ) : (
                    <button
                      key={hint.id}
                      onClick={() => setConfirmingHint(hint)}
                      className="w-full text-left rounded border border-dashed border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-xs font-mono-tech text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:border-amber-500/40 hover:bg-zinc-50 dark:hover:bg-zinc-900/60 transition-colors flex items-center justify-between"
                    >
                      <span className="flex items-center gap-2">
                        <Lock className="h-3 w-3 text-zinc-400 dark:text-zinc-500" />
                        <span>Unlock Hint {idx + 1}</span>
                      </span>
                      <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400">&minus;{hint.cost} PTS</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="text-[11px] font-mono-tech text-zinc-400 dark:text-zinc-600 italic">No hints available for this challenge.</p>
            )}
          </div>

          {challenge.solved || submitState === "correct" ? (
            <div
              className={`flex items-center gap-2 rounded border px-3 py-2.5 text-xs font-mono-tech font-bold ${
                successMessage?.includes("FIRST BLOOD")
                  ? "border-rose-500/50 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300"
                  : "border-emerald-500/30 bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400"
              }`}
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>
                {successMessage ||
                  (challenge.solvedBy
                    ? `Solved by team member (${challenge.solvedBy}) & credited to team score`
                    : `Already solved (+${netPoints} PTS credited)`)}
              </span>
            </div>
          ) : (
            <form onSubmit={handleSubmitFlag} className="space-y-2.5">
              <label className="block text-[11px] font-mono-tech font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                Submit Flag
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={flagInput}
                  onChange={(e) => setFlagInput(e.target.value)}
                  placeholder={`${flagPrefix}...}`}
                  disabled={submitState === "cooldown"}
                  className="flex-1 min-w-0 rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono-tech text-xs sm:text-sm text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:border-emerald-500 focus:outline-none transition-colors disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={submitState === "cooldown" || !flagInput.trim()}
                  className="flex items-center gap-1.5 rounded bg-emerald-500 px-3.5 sm:px-4 py-2 text-xs font-mono-tech font-bold text-black hover:bg-emerald-400 transition-colors shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitState === "cooldown" ? (
                    <span>{cooldown}s</span>
                  ) : (
                    <>
                      <Flag className="h-3.5 w-3.5" />
                      <span>Submit</span>
                    </>
                  )}
                </button>
              </div>

              {submitState === "wrong" && (
                <div className="flex items-center gap-1.5 text-xs font-mono-tech font-bold text-red-600 dark:text-red-400">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errorMessage || "Incorrect flag."}
                </div>
              )}
              {submitState === "cooldown" && (
                <div className="flex items-center gap-1.5 text-xs font-mono-tech text-zinc-500 dark:text-zinc-400">
                  <Clock className="h-3.5 w-3.5" />
                  Cooldown active ({cooldown}s remaining)
                </div>
              )}
            </form>
          )}

        </div>
      </div>

      {confirmingHint && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-sm rounded-xl border border-amber-300 dark:border-amber-500/40 bg-white dark:bg-zinc-950 p-5 shadow-2xl space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded bg-amber-100 dark:bg-amber-950 border border-amber-300 dark:border-amber-500/20 text-amber-700 dark:text-amber-400">
                <Lightbulb className="h-4 w-4" />
              </div>
              <div>
                <h4 className="font-mono-tech text-sm font-bold text-zinc-900 dark:text-white uppercase">CONFIRM HINT UNLOCK</h4>
                <span className="text-[11px] font-mono-tech text-amber-700 dark:text-amber-400">&minus;{confirmingHint.cost} Points Penalty</span>
              </div>
            </div>

            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">
              Membuka petunjuk ini akan mengurangi <strong className="text-amber-700 dark:text-amber-300 font-mono-tech">{confirmingHint.cost} PTS</strong> dari total nilai tantangan ini saat Anda berhasil menyelesaikannya.
            </p>

            <div className="flex justify-end gap-2 pt-2 border-t border-zinc-200 dark:border-zinc-900">
              <button
                disabled={isUnlockingHint}
                onClick={() => setConfirmingHint(null)}
                className="px-3 py-1.5 rounded text-xs font-mono-tech text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white disabled:opacity-50"
              >
                Batal
              </button>
              <button
                disabled={isUnlockingHint}
                onClick={handleConfirmUnlockHint}
                className="px-3.5 py-1.5 rounded bg-amber-500 text-xs font-mono-tech font-bold text-black hover:bg-amber-400 disabled:opacity-50"
              >
                {isUnlockingHint ? "Membuka..." : `Buka (−${confirmingHint.cost} PTS)`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

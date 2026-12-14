"use client";

import { useEffect, useState, useRef } from "react";
import { Trophy, Bell, BellOff, Droplets } from "lucide-react";
import type { LiveSolveEvent } from "@/lib/events";

interface ToastItem extends LiveSolveEvent {
  toastId: string;
}

const TOAST_DURATION = 5500;

function SwipeableToastCard({
  toast,
  onDismiss,
}: {
  toast: ToastItem;
  onDismiss: () => void;
}) {
  const [offsetX, setOffsetX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [exitDirection, setExitDirection] = useState<"left" | "right" | null>(null);
  const [progressActive, setProgressActive] = useState(false);
  const startXRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setProgressActive(true);
    });

    timerRef.current = setTimeout(() => {
      setIsExiting(true);
      setTimeout(onDismiss, 220);
    }, TOAST_DURATION);

    return () => {
      cancelAnimationFrame(raf);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [onDismiss]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isExiting) return;
    setIsDragging(true);
    startXRef.current = e.clientX;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || isExiting) return;
    const deltaX = e.clientX - startXRef.current;
    setOffsetX(deltaX);
  };

  const handlePointerUp = () => {
    if (!isDragging || isExiting) return;
    setIsDragging(false);

    if (Math.abs(offsetX) > 75) {
      const dir = offsetX > 0 ? "right" : "left";
      setExitDirection(dir);
      setIsExiting(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      setTimeout(onDismiss, 200);
    } else {
      setOffsetX(0);
    }
  };

  const handlePointerCancel = () => {
    setIsDragging(false);
    setOffsetX(0);
  };

  const getCardTransform = () => {
    if (isExiting) {
      if (exitDirection === "right") return "translateX(120%)";
      if (exitDirection === "left") return "translateX(-120%)";
      return "translateY(15px) scale(0.95)";
    }
    return `translateX(${offsetX}px)`;
  };

  const getCardOpacity = () => {
    if (isExiting) return 0;
    if (isDragging) {
      return Math.max(0.25, 1 - Math.abs(offsetX) / 220);
    }
    return 1;
  };

  return (
    <div
      role="status"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      style={{
        transform: getCardTransform(),
        opacity: getCardOpacity(),
        transition: isDragging ? "none" : "transform 0.22s ease-out, opacity 0.22s ease-out",
      }}
      className={`pointer-events-auto relative w-full rounded-xl border p-3.5 shadow-2xl backdrop-blur-md overflow-hidden select-none touch-pan-y cursor-grab active:cursor-grabbing ${
        toast.isFirstBlood
          ? "border-rose-500/80 bg-white/95 dark:bg-zinc-950/95 shadow-rose-950/30 dark:shadow-rose-950/50 ring-1 ring-rose-500/30"
          : "border-emerald-500/50 bg-white/95 dark:bg-zinc-950/95 shadow-emerald-950/20 ring-1 ring-emerald-500/20"
      }`}
    >
      <div className="space-y-2 pb-1">
        {/* Header Row: Badge & Points */}
        <div className="flex items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800/80 pb-1.5">
          <div className="flex items-center gap-1.5">
            {toast.isFirstBlood ? (
              <span className="inline-flex items-center gap-1 rounded bg-rose-500/15 border border-rose-500/30 text-rose-600 dark:text-rose-400 px-1.5 py-0.5 text-[10px] font-mono-tech font-black tracking-wider uppercase">
                <Droplets className="h-3 w-3 fill-current" />
                <span>FIRST BLOOD</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 px-1.5 py-0.5 text-[10px] font-mono-tech font-bold uppercase">
                <Trophy className="h-3 w-3" />
                <span>SOLVED</span>
              </span>
            )}
            <span className="text-[10px] font-mono-tech uppercase font-bold text-zinc-400 dark:text-zinc-500">
              [{toast.category}]
            </span>
          </div>

          <span
            className={`text-xs font-mono-tech font-black ${
              toast.isFirstBlood
                ? "text-rose-600 dark:text-rose-400"
                : "text-emerald-600 dark:text-emerald-400"
            }`}
          >
            +{toast.pointsAwarded} PTS
          </span>
        </div>

        {/* Body: Solver Username & Challenge Title */}
        <div className="flex items-start gap-2 font-mono-tech text-xs">
          <div className="min-w-0 flex-1 leading-snug">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-extrabold text-zinc-950 dark:text-white">
                {toast.username}
              </span>
              {toast.groupName && (
                <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-normal">
                  [{toast.groupName}]
                </span>
              )}
              <span className="text-[10px] text-zinc-400 dark:text-zinc-600">&rarr;</span>
              <span className="font-bold text-zinc-900 dark:text-zinc-100 truncate">
                {toast.challengeTitle}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Auto-Dismiss Linear Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-zinc-100 dark:bg-zinc-800/80 overflow-hidden">
        <div
          className={`h-full ${
            toast.isFirstBlood
              ? "bg-rose-500 shadow-[0_0_8px_rgba(220,220,220,0.8)]"
              : "bg-emerald-500 shadow-[0_0_8px_rgba(220,220,220,0.8)]"
          }`}
          style={{
            width: progressActive ? "0%" : "100%",
            transitionProperty: "width",
            transitionDuration: `${TOAST_DURATION}ms`,
            transitionTimingFunction: "linear",
          }}
        />
      </div>
    </div>
  );
}

export default function LiveSolveNotifier() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [isMuted, setIsMuted] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("eth0_live_notif_muted") === "true";
    }
    return false;
  });

  const eventSourceRef = useRef<EventSource | null>(null);

  const toggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    localStorage.setItem("eth0_live_notif_muted", String(next));
    if (next) {
      setToasts([]);
    }
  };

  const removeToast = (toastId: string) => {
    setToasts((prev) => prev.filter((t) => t.toastId !== toastId));
  };

  useEffect(() => {
    if (isMuted) return;

    let es: EventSource | null = null;

    try {
      es = new EventSource("/api/events/solves");
      eventSourceRef.current = es;

      es.addEventListener("solve", (event: MessageEvent) => {
        try {
          const data: LiveSolveEvent = JSON.parse(event.data);
          const toastId = `${data.id || Math.random()}-${Date.now()}`;
          const newToast: ToastItem = { ...data, toastId };

          setToasts((prev) => [newToast, ...prev].slice(0, 3));

          // Trigger global blood explosion confetti if First Blood
          if (data.isFirstBlood) {
            void import("canvas-confetti").then((mod) => {
              const confetti = mod.default;
              // Stage 1: Central crimson burst
              confetti({
                particleCount: 90,
                spread: 80,
                origin: { y: 0.6 },
                colors: ["#eeeeee", "#cccccc", "#666666", "#ffffff", "#999999"],
                disableForReducedMotion: true,
              });
              // Stage 2: Side splatter burst
              setTimeout(() => {
                confetti({
                  particleCount: 45,
                  angle: 60,
                  spread: 55,
                  origin: { x: 0 },
                  colors: ["#eeeeee", "#777777", "#aaaaaa"],
                });
                confetti({
                  particleCount: 45,
                  angle: 120,
                  spread: 55,
                  origin: { x: 1 },
                  colors: ["#eeeeee", "#777777", "#aaaaaa"],
                });
              }, 200);
            });
          }
        } catch {}
      });

      // Fallback for default message event
      es.onmessage = (event) => {
        try {
          const data: LiveSolveEvent = JSON.parse(event.data);
          const toastId = `${data.id || Math.random()}-${Date.now()}`;
          const newToast: ToastItem = { ...data, toastId };
          setToasts((prev) => [newToast, ...prev].slice(0, 3));
        } catch {}
      };

      es.onerror = () => {
        // SSE will automatically retry connection
      };
    } catch {}

    return () => {
      if (es) {
        es.close();
      }
      eventSourceRef.current = null;
    };
  }, [isMuted]);

  return (
    <>
      {/* Toast Notifications: Bottom on Mobile, Bottom-Right on Desktop */}
      <div
        role="region"
        aria-label="Live solve notifications"
        aria-live="polite"
        className="fixed bottom-14 inset-x-3 z-50 flex flex-col items-center gap-2 pointer-events-none sm:bottom-14 sm:inset-x-auto sm:right-4 sm:w-[380px] sm:items-end"
      >
        {toasts.map((toast, index) => (
          <div key={toast.toastId} className={`w-full ${index > 0 ? "hidden sm:block" : ""}`}>
            <SwipeableToastCard
              toast={toast}
              onDismiss={() => removeToast(toast.toastId)}
            />
          </div>
        ))}
      </div>

      {/* Mute / Unmute Floating Button */}
      <div className="fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-40 pointer-events-auto">
        <button
          onClick={toggleMute}
          title={isMuted ? "Enable Live Solves Notification" : "Mute Live Solves Notification"}
          className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 sm:px-3 sm:py-1.5 text-[10px] sm:text-[11px] font-mono-tech font-bold transition-all shadow-md backdrop-blur-md ${
            isMuted
              ? "border-zinc-300 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
              : "border-emerald-500/40 bg-white/95 dark:bg-zinc-950/95 text-emerald-700 dark:text-emerald-400 hover:border-emerald-500"
          }`}
        >
          {isMuted ? (
            <>
              <BellOff className="h-3 w-3 text-zinc-400" />
              <span>Notif Muted</span>
            </>
          ) : (
            <>
              <Bell className="h-3 w-3 text-emerald-600 dark:text-emerald-400 animate-pulse" />
              <span>Live Solves</span>
            </>
          )}
        </button>
      </div>
    </>
  );
}

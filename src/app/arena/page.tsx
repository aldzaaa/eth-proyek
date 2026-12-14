"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import LoginModal from "@/components/LoginModal";
import type { AuthUser } from "@/lib/types";
import {
  Terminal,
  Shield,
  Trophy,
  Clock,
  ArrowRight,
  Zap,
  Lock,
  Code,
  CheckCircle2,
  ChevronRight
} from "lucide-react";
import { EVENT_CONFIG } from "@/lib/mock-data";

interface EventStats {
  challengesCount: number;
  activeSolversCount: number;
  submissionsCount: number;
  maxPoints: number;
}

interface EventData {
  title: string;
  flagPrefix: string;
  rateLimitSec: number;
  startAt: string;
  endAt: string;
  isFrozen: boolean;
  isPaused: boolean;
  serverTime?: string;
  stats?: EventStats;
}

function getTimeLeft(endAt: string, startAt?: string, timeOffset: number = 0) {
  const now = Date.now() + timeOffset;
  const startMs = startAt ? new Date(startAt).getTime() : 0;
  const endMs = new Date(endAt).getTime();

  const isNotStarted = startMs > 0 && now < startMs;
  const targetMs = isNotStarted ? startMs : endMs;
  const diff = Math.max(0, targetMs - now);
  const totalSeconds = Math.floor(diff / 1000);

  return {
    diff,
    isNotStarted,
    isConcluded: !isNotStarted && now >= endMs,
    hours: Math.floor(totalSeconds / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

export default function Home() {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [eventStatus, setEventStatus] = useState<"loading" | "ready" | "unavailable">("loading");

  const [eventData, setEventData] = useState<EventData>({
    title: EVENT_CONFIG.title,
    flagPrefix: EVENT_CONFIG.flagPrefix,
    rateLimitSec: EVENT_CONFIG.rateLimitSec,
    startAt: EVENT_CONFIG.startAt,
    endAt: EVENT_CONFIG.endAt,
    isFrozen: false,
    isPaused: false,
    stats: {
      challengesCount: 0,
      activeSolversCount: 0,
      submissionsCount: 0,
      maxPoints: 0,
    },
  });

  const [timeOffset, setTimeOffset] = useState(0);
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(EVENT_CONFIG.endAt, EVENT_CONFIG.startAt, 0));

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.user) setUser(data.user);
      })
      .catch(() => {});

    fetch("/api/event")
      .then((res) => {
        if (!res.ok) throw new Error("Event unavailable");
        return res.json();
      })
      .then((data) => {
        if(data.configured===false){setEventStatus("unavailable");return;} setEventData(data);
        setEventStatus("ready");
        if (data.serverTime) {
          const offset = new Date(data.serverTime).getTime() - Date.now();
          setTimeOffset(offset);
          setTimeLeft(getTimeLeft(data.endAt, data.startAt, offset));
        }
      })
      .catch(() => setEventStatus("unavailable"));
  }, []);

  useEffect(() => {
    if (eventStatus !== "ready" || eventData.isPaused) return;

    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(eventData.endAt, eventData.startAt, timeOffset));
    }, 1000);
    return () => clearInterval(timer);
  }, [eventData.endAt, eventData.startAt, eventData.isPaused, eventStatus, timeOffset]);

  const handleLoginSuccess = (loggedInUser: AuthUser) => {
    setUser(loggedInUser);
    if(loggedInUser.editorRole){router.push("/admin/community");return;}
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

  const isEventPaused = eventStatus === "ready" && eventData.isPaused;
  const isEventNotStarted = eventStatus === "ready" && timeLeft.isNotStarted;
  const isEventConcluded = eventStatus === "ready" && !isEventNotStarted && timeLeft.diff <= 0;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-100 flex flex-col selection:bg-emerald-500/30 selection:text-emerald-400 transition-colors duration-250">

      <Navbar
        user={user}
        onLoginClick={() => setIsLoginOpen(true)}
        onLogoutClick={handleLogout}
      />

      <main className="flex-1"><div className="flex justify-center gap-6 py-3 text-sm font-medium"><Link href="/">← Komunitas</Link><Link href="/ctf">Panduan CTF</Link><Link href="/anggota">Profil peserta</Link></div>

        <section className="relative border-b border-zinc-200 dark:border-zinc-800 bg-grid-pattern pt-10 pb-16 sm:pt-16 sm:pb-24">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-radial-gradient pointer-events-none" />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">

            <div className="inline-flex items-center gap-2 rounded border border-zinc-300 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950 px-2.5 py-1 text-xs font-mono-tech text-zinc-600 dark:text-zinc-400 mb-6 backdrop-blur-sm">
              <span className={`h-1.5 w-1.5 rounded-full ${eventStatus !== "ready" ? "bg-zinc-400" : isEventPaused ? "bg-amber-500" : isEventNotStarted ? "bg-blue-500" : isEventConcluded ? "bg-red-500" : "bg-emerald-500"}`}></span>
              <span className="font-bold tracking-widest uppercase">
                {eventStatus === "loading" ? "Memuat informasi event" : eventStatus === "unavailable" ? "Informasi event belum tersedia" : <>{eventData.title.toUpperCase()} &mdash; {isEventPaused ? "EVENT PAUSED" : isEventNotStarted ? "STARTS SOON" : isEventConcluded ? "EVENT CONCLUDED" : "EVENT LIVE"}</>}
              </span>
            </div>

            <div className="max-w-4xl space-y-3">
              <h1 className="text-3xl sm:text-5xl md:text-7xl font-extrabold tracking-tighter text-zinc-950 dark:text-white uppercase leading-[0.95]">
                KERJAKAN SOAL. <br />
                <span className="text-emerald-600 dark:text-emerald-400">
                  PAHAMI SOLUSINYA.
                </span>
              </h1>

              <p className="text-sm sm:text-base md:text-lg text-zinc-600 dark:text-zinc-400 font-normal max-w-2xl leading-relaxed pt-1">
                Arena tantangan keamanan siber resmi komunitas ETH-0. Buktikan kemampuan problem-solving di kategori Web, Crypto, Reverse, Forensics, dan OSINT.
              </p>
            </div>

            <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">

              <div className="lg:col-span-7 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 sm:p-7 flex flex-col justify-between space-y-6 shadow-sm dark:shadow-none transition-colors relative overflow-hidden">
                {isEventPaused && (
                  <div className="absolute inset-0 bg-amber-500/10 backdrop-blur-[1px] z-10 flex flex-col items-center justify-center p-4 border-2 border-dashed border-amber-500/40 rounded-xl">
                    <div className="flex items-center gap-2 rounded-full bg-amber-500 px-3.5 py-1 text-xs font-mono-tech font-black text-black shadow-lg uppercase tracking-wider mb-1.5 animate-pulse">
                      <Clock className="h-4 w-4" />
                      <span>EVENT PAUSED</span>
                    </div>
                    <p className="text-xs font-mono-tech text-amber-800 dark:text-amber-300 font-bold text-center">
                      Event sedang dijeda oleh administrator. Countdown & Flag submission dihentikan sementara.
                    </p>
                  </div>
                )}

                <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs font-mono-tech font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      <Clock className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>{eventStatus !== "ready" ? "Status event" : isEventPaused ? "Event Paused" : isEventNotStarted ? "Starts In" : isEventConcluded ? "Event Status" : "Time Remaining"}</span>
                    </div>

                  <div className="flex items-center gap-2 sm:gap-4 font-mono-tech text-3xl sm:text-5xl font-black text-zinc-900 dark:text-white">
                    <div className="flex flex-col items-center">
                      <span className="bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded px-2.5 py-1.5 sm:px-3 sm:py-2 text-emerald-600 dark:text-emerald-400">
                        {eventStatus === "ready" ? String(timeLeft.hours).padStart(2, '0') : "--"}
                      </span>
                      <span className="text-[9px] text-zinc-500 dark:text-zinc-400 uppercase mt-1">Hours</span>
                    </div>
                    <span className="text-zinc-400 dark:text-zinc-600 pb-4">:</span>
                    <div className="flex flex-col items-center">
                      <span className="bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded px-2.5 py-1.5 sm:px-3 sm:py-2 text-zinc-900 dark:text-white">
                        {eventStatus === "ready" ? String(timeLeft.minutes).padStart(2, '0') : "--"}
                      </span>
                      <span className="text-[9px] text-zinc-500 dark:text-zinc-400 uppercase mt-1">Mins</span>
                    </div>
                    <span className="text-zinc-400 dark:text-zinc-600 pb-4">:</span>
                    <div className="flex flex-col items-center">
                      <span className="bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded px-2.5 py-1.5 sm:px-3 sm:py-2 text-zinc-900 dark:text-white">
                        {eventStatus === "ready" ? String(timeLeft.seconds).padStart(2, '0') : "--"}
                      </span>
                      <span className="text-[9px] text-zinc-500 dark:text-zinc-400 uppercase mt-1">Secs</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-200 dark:border-zinc-900 flex flex-wrap items-center justify-between gap-3 text-xs font-mono-tech text-zinc-600 dark:text-zinc-400">
                  {eventStatus === "ready" ? <>
                    <span>Format: <code className="text-emerald-600 dark:text-emerald-400 font-bold">{eventData.flagPrefix}flag&#125;</code></span>
                    <span className="text-zinc-500 dark:text-zinc-400">{eventData.rateLimitSec}s jeda setelah flag salah</span>
                  </> : <span>Aturan event akan tampil setelah server tersedia.</span>}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 sm:p-7 flex flex-col justify-between space-y-6 shadow-sm dark:shadow-none transition-colors">
                <div>
                  <h3 className="font-mono-tech text-base font-bold text-zinc-900 dark:text-white uppercase tracking-tight flex items-center gap-2">
                    <Zap className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Akses arena</span>
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1.5 leading-relaxed">
                    Masuk dengan username yang sudah didaftarkan untuk memulai sesi tantangan.
                  </p>
                </div>

                <div className="space-y-2.5">
                  {user ? (
                    <Link
                      href={user.editorRole?"/admin/community":user.isAdmin ? "/admin" : "/challenges"}
                      className="flex w-full items-center justify-center gap-2 rounded bg-emerald-500 px-5 py-3 font-mono-tech text-sm font-bold text-black hover:bg-emerald-400 transition-colors"
                    >
                      <Shield className="h-4 w-4" />
                      <span>{user.editorRole?"REDAKSI":user.isAdmin ? "BUKA ADMIN" : "LIHAT SOAL"}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  ) : (
                    <button
                      onClick={() => setIsLoginOpen(true)}
                      className="flex w-full items-center justify-center gap-2 rounded bg-emerald-500 px-5 py-3 font-mono-tech text-sm font-bold text-black hover:bg-emerald-400 transition-colors"
                    >
                      <Terminal className="h-4 w-4" />
                      <span>MASUK ARENA</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}

                  <Link
                    href="/scoreboard"
                    className="flex w-full items-center justify-center gap-2 rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-5 py-2.5 font-mono-tech text-xs font-bold text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-700 hover:text-zinc-950 dark:hover:text-white transition-colors"
                  >
                    <Trophy className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400" />
                    <span>LIHAT PAPAN PERINGKAT</span>
                  </Link>
                </div>
              </div>

            </div>

          </div>
        </section>

        <section className="py-12 sm:py-16 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black transition-colors">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-4 space-y-1">
                <span className="text-[11px] font-mono-tech text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">Soal</span>
                <span className="font-mono-tech text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white">
                  {eventStatus === "ready" ? (eventData.stats?.challengesCount ?? 0) : "—"}
                </span>
              </div>
              <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-4 space-y-1">
                <span className="text-[11px] font-mono-tech text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">Peserta aktif</span>
                <span className="font-mono-tech text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
                  {eventStatus === "ready" ? (eventData.stats?.activeSolversCount ?? 0) : "—"}
                </span>
              </div>
              <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-4 space-y-1">
                <span className="text-[11px] font-mono-tech text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">Percobaan</span>
                <span className="font-mono-tech text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white">
                  {eventStatus === "ready" ? (eventData.stats?.submissionsCount ?? 0).toLocaleString() : "—"}
                </span>
              </div>
              <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-4 space-y-1">
                <span className="text-[11px] font-mono-tech text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">Poin tersedia</span>
                <span className="font-mono-tech text-2xl sm:text-3xl font-extrabold text-amber-600 dark:text-amber-400">
                  {eventStatus === "ready" ? (eventData.stats?.maxPoints ?? 0).toLocaleString() : "—"}
                </span>
              </div>
            </div>

            <div className="mt-12 sm:mt-16 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-mono-tech text-xl sm:text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white uppercase">
                    BIDANG LATIHAN
                  </h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">Contoh topik; soal yang tersedia mengikuti pengaturan pengurus.</p>
                </div>
                {user ? (
                  <Link
                    href="/challenges"
                    className="flex items-center gap-1 text-xs font-mono-tech font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    <span>View Arena</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                ) : (
                  <button
                    onClick={() => setIsLoginOpen(true)}
                    className="flex items-center gap-1 text-xs font-mono-tech font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    <span>Login to View</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">

                <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-5 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <span className="rounded border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 text-[11px] font-mono-tech font-bold text-cyan-700 dark:text-cyan-400 uppercase">
                      Web Exploitation
                    </span>
                    <Code className="h-4 w-4 text-zinc-400 dark:text-zinc-500" />
                  </div>
                  <h3 className="font-mono-tech text-sm font-bold text-zinc-900 dark:text-white mb-1">XSS, SQLi & Auth Flaws</h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    Identifikasi celah pada web apps dan ekstrak flag terselubung.
                  </p>
                </div>

                <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-5 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
                  <div className="flex items-center justify-between mb-4">
                    <span className="rounded border border-purple-500/30 bg-purple-500/10 px-2 py-0.5 text-[11px] font-mono-tech font-bold text-purple-700 dark:text-purple-400 uppercase">
                      Cryptography
                    </span>
                    <Lock className="h-4 w-4 text-zinc-400 dark:text-zinc-500" />
                  </div>
                  <h3 className="font-mono-tech text-sm font-bold text-zinc-900 dark:text-white mb-1">Ciphers & Key Breaking</h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    Pecahkan cipher klasik hingga kelemahan implementasi kunci kriptografi.
                  </p>
                </div>

                <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-5 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <span className="rounded border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[11px] font-mono-tech font-bold text-amber-700 dark:text-amber-400 uppercase">
                      Reverse Engineering
                    </span>
                    <Terminal className="h-4 w-4 text-zinc-400 dark:text-zinc-500" />
                  </div>
                  <h3 className="font-mono-tech text-sm font-bold text-zinc-900 dark:text-white mb-1">Binary Decompilation</h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    Analisis alur eksekusi biner untuk menemukan logika verifikasi flag.
                  </p>
                </div>

              </div>
            </div>

          </div>
        </section>

        <section className="py-12 sm:py-16 bg-zinc-100 dark:bg-zinc-950 transition-colors">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black p-6 sm:p-8 space-y-6 shadow-sm dark:shadow-none transition-colors">
              <div className="flex items-center gap-2.5">
                <Shield className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                <h2 className="font-mono-tech text-xl font-extrabold text-zinc-900 dark:text-white tracking-tight uppercase">
                  RULES & PROTOCOL
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono-tech text-zinc-600 dark:text-zinc-400">
                <div className="p-4 rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-zinc-900 dark:text-white font-bold">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>Format Flag</span>
                  </div>
                  <p className="text-zinc-600 dark:text-zinc-400 text-[11px]">
                    {eventStatus === "ready" ? <>Format baku <code className="text-emerald-600 dark:text-emerald-400 font-bold">{eventData.flagPrefix}string&#125;</code>. Case-sensitive sesuai kunci.</> : "Format flag mengikuti pengaturan event."}
                  </p>
                </div>

                <div className="p-4 rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-zinc-900 dark:text-white font-bold">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>Anti-Bruteforce</span>
                  </div>
                  <p className="text-zinc-600 dark:text-zinc-400 text-[11px]">
                    {eventStatus === "ready" ? `Setiap percobaan salah dikenakan jeda ${eventData.rateLimitSec} detik.` : "Jeda setelah percobaan salah mengikuti pengaturan event."}
                  </p>
                </div>

                <div className="p-4 rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-zinc-900 dark:text-white font-bold">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>Hint & Penalti</span>
                  </div>
                  <p className="text-zinc-600 dark:text-zinc-400 text-[11px]">
                    Petunjuk soal dapat dibuka dengan konsekuensi pengurangan poin saat solve.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black py-6 transition-colors">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono-tech text-zinc-500 dark:text-zinc-400">
          <div className="flex items-center gap-2">
            <Terminal className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-500" />
            <span className="font-bold text-zinc-900 dark:text-white">ETH-0</span>
            <span>&copy; 2026</span>
          </div>
          <div>Port 1400</div>
        </div>
      </footer>

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

    </div>
  );
}

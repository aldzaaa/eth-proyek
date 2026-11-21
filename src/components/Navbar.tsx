"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Shield, Trophy, User, LogOut, Key, Sliders, Menu, X, Sun, Moon } from "lucide-react";
import type { AuthUser } from "@/lib/types";

interface NavbarProps {
  user: AuthUser | null;
  onLoginClick: () => void;
  onLogoutClick: () => void;
}

export default function Navbar({
  user,
  onLoginClick,
  onLogoutClick,
}: NavbarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const switchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("eth0_theme");
      return saved !== "light";
    }
    return true;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
    }
  }, [isDark]);

  const toggleTheme = () => {
    const nextDark = !isDark;
    const root = document.documentElement;
    if (switchTimer.current) clearTimeout(switchTimer.current);
    root.classList.add("theme-switching");
    if (nextDark) {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.remove("dark");
      root.classList.add("light");
    }
    setIsDark(nextDark);
    localStorage.setItem("eth0_theme", nextDark ? "dark" : "light");
    switchTimer.current = setTimeout(() => {
      root.classList.remove("theme-switching");
      switchTimer.current = null;
    }, 300);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-black/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 sm:h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        <div className="flex items-center gap-6 sm:gap-8">
          <Link
            href="/"
            className="group flex items-center gap-2 text-zinc-900 dark:text-zinc-100 transition-opacity hover:opacity-90"
          >
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded border border-zinc-300 dark:border-zinc-800 bg-black group-hover:border-emerald-500/50 transition-colors">
              <Image src="/eth0-logo.jpg" alt="" width={48} height={48} className="max-w-none translate-y-1 scale-110" />
            </div>
            <span className="font-mono-tech text-base sm:text-lg font-black tracking-tight text-zinc-950 dark:text-white">
              ETH-0
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1 text-xs font-mono-tech font-bold uppercase tracking-wider">
            <Link href="/" className="flex min-h-11 items-center rounded px-3 text-zinc-600 dark:text-zinc-400 hover:text-emerald-700 dark:hover:text-emerald-400">Komunitas</Link>
            <Link href="/arena" className={`flex min-h-11 items-center rounded px-3 ${pathname === "/arena" ? "text-emerald-700 dark:text-emerald-400" : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"}`}>Arena</Link>
            {user && (
              <Link
                href="/challenges"
                className={`flex min-h-11 items-center gap-1.5 rounded px-3 py-1.5 transition-colors ${
                  pathname === "/challenges"
                    ? "bg-zinc-200 dark:bg-zinc-900 text-emerald-700 dark:text-emerald-400 border border-zinc-300 dark:border-zinc-800"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900"
                }`}
              >
                <Shield className="h-3.5 w-3.5" />
                Challenges
              </Link>
            )}
            <Link
              href="/scoreboard"
              className={`flex min-h-11 items-center gap-1.5 rounded px-3 py-1.5 transition-colors ${
                pathname === "/scoreboard"
                  ? "bg-zinc-200 dark:bg-zinc-900 text-amber-700 dark:text-amber-400 border border-zinc-300 dark:border-zinc-800"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900"
              }`}
            >
              <Trophy className="h-3.5 w-3.5" />
              Scoreboard
            </Link>
            {user?.isAdmin && (
              <Link
                href="/admin"
                className={`flex min-h-11 items-center gap-1.5 rounded px-3 py-1.5 border transition-colors ${
                  pathname === "/admin"
                    ? "bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-400 border-amber-300 dark:border-amber-700"
                    : "text-amber-700 dark:text-amber-400/80 border-amber-300/60 dark:border-amber-800 hover:bg-amber-50 dark:hover:bg-amber-950"
                }`}
              >
                <Sliders className="h-3.5 w-3.5" />
                Admin
              </Link>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Theme Switcher Button */}
          <button
            onClick={toggleTheme}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-zinc-300 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-700 transition-all duration-300"
            aria-label="Toggle Theme"
          >
            <div className="transform transition-transform duration-300 rotate-0 dark:rotate-180 flex items-center justify-center">
              {isDark ? <Sun className="h-3.5 w-3.5 text-amber-400" /> : <Moon className="h-3.5 w-3.5 text-zinc-700" />}
            </div>
          </button>

          {/* Desktop User Section */}
          {user ? (
            <div className="hidden md:flex items-center gap-1.5 sm:gap-2">
              <div className="flex h-8 items-center gap-2 rounded-lg border border-zinc-300 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-950 px-3 text-xs font-mono-tech shrink-0">
                <User className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span className="font-bold text-zinc-900 dark:text-white max-w-[140px] truncate leading-none">{user.username}</span>
                {user.groupName && (
                  <span className="rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 px-1.5 py-0.5 text-[10px] font-bold border border-emerald-500/30 truncate max-w-[120px] leading-none">
                    {user.groupName}
                  </span>
                )}
                {user.isAdmin && (
                  <span className="rounded bg-amber-100 dark:bg-amber-950 px-1.5 py-0.5 text-[9px] font-black text-amber-700 dark:text-amber-400 border border-amber-500/30 leading-none">
                    ADM
                  </span>
                )}
              </div>
              <button
                onClick={onLogoutClick}
                title="Logout"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-zinc-300 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-950 text-zinc-600 dark:text-zinc-400 hover:border-red-500/40 hover:text-red-500 dark:hover:text-red-400 transition-colors"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-1.5 sm:gap-2">
              <button
                onClick={onLoginClick}
                className="flex h-11 items-center gap-1.5 rounded-lg border border-emerald-600 dark:border-emerald-700 bg-emerald-500/10 px-3.5 text-xs font-mono-tech font-bold text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500 hover:text-black transition-colors shrink-0"
              >
                <Key className="h-3.5 w-3.5" />
                <span>Enter Arena</span>
              </button>
            </div>
          )}

          {/* Mobile Quick Action if Guest */}
          {!user && (
            <button
              onClick={onLoginClick}
              className="md:hidden flex h-11 items-center gap-1.5 rounded-lg border border-emerald-600 dark:border-emerald-700 bg-emerald-500/10 px-2.5 text-xs font-mono-tech font-bold text-emerald-700 dark:text-emerald-400 shrink-0"
            >
              <Key className="h-3.5 w-3.5" />
              <span>Login</span>
            </button>
          )}

          {/* Mobile Hamburger Button with Active Indicator */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border transition-colors relative ${
              mobileMenuOpen
                ? "border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                : "border-zinc-300 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white"
            }`}
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            {user && !mobileMenuOpen && (
              <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-emerald-500" />
            )}
          </button>

        </div>

      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-black/95 backdrop-blur-md px-4 py-3.5 space-y-2.5 animate-in fade-in slide-in-from-top-2">
          {user ? (
            <div className="flex items-center justify-between p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950">
              <div className="flex items-center gap-2 min-w-0">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <User className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono-tech text-xs font-bold text-zinc-950 dark:text-white truncate">
                      {user.username}
                    </span>
                    {user.groupName && (
                      <span className="rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 px-1.5 py-0.2 text-[9px] font-bold border border-emerald-500/30 truncate max-w-[100px]">
                        {user.groupName}
                      </span>
                    )}
                    {user.isAdmin && (
                      <span className="rounded bg-amber-100 dark:bg-amber-950 px-1 py-0.2 text-[9px] font-black text-amber-700 dark:text-amber-400 border border-amber-500/30">
                        ADM
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] font-mono-tech text-zinc-500 dark:text-zinc-400">
                    {user.isAdmin ? "Administrator" : "Participant"}
                  </span>
                </div>
              </div>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onLogoutClick();
                }}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded border border-red-200 dark:border-red-950/60 bg-red-50 dark:bg-red-950/30 text-xs font-mono-tech font-bold text-red-600 dark:text-red-400 hover:bg-red-100 transition-colors"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onLoginClick();
              }}
              className="w-full flex items-center justify-center gap-2 p-2.5 rounded-lg border border-emerald-600 dark:border-emerald-700 bg-emerald-500/10 text-xs font-mono-tech font-bold text-emerald-700 dark:text-emerald-400"
            >
              <Key className="h-3.5 w-3.5" />
              <span>Login / Enter Arena</span>
            </button>
          )}

          <div className="space-y-1.5 pt-1">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="flex min-h-11 items-center rounded-lg px-3.5 text-xs font-mono-tech font-bold uppercase text-zinc-700 dark:text-zinc-300">Komunitas</Link>
            <Link href="/arena" onClick={() => setMobileMenuOpen(false)} className="flex min-h-11 items-center rounded-lg px-3.5 text-xs font-mono-tech font-bold uppercase text-zinc-700 dark:text-zinc-300">Arena</Link>
            {user && (
              <Link
                href="/challenges"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-xs font-mono-tech font-bold uppercase transition-colors ${
                  pathname === "/challenges" 
                    ? "bg-zinc-200 dark:bg-zinc-900 text-emerald-700 dark:text-emerald-400 border border-zinc-300 dark:border-zinc-800" 
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900"
                }`}
              >
                <Shield className="h-4 w-4" />
                <span>Challenges</span>
              </Link>
            )}
            <Link
              href="/scoreboard"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-xs font-mono-tech font-bold uppercase transition-colors ${
                pathname === "/scoreboard" 
                  ? "bg-zinc-200 dark:bg-zinc-900 text-amber-700 dark:text-amber-400 border border-zinc-300 dark:border-zinc-800" 
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900"
              }`}
            >
              <Trophy className="h-4 w-4" />
              <span>Scoreboard</span>
            </Link>
            {user?.isAdmin && (
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-xs font-mono-tech font-bold uppercase transition-colors ${
                  pathname === "/admin" 
                    ? "bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-400 border border-amber-300 dark:border-amber-700" 
                    : "text-amber-700 dark:text-amber-400 hover:text-amber-950 dark:hover:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950"
                }`}
              >
                <Sliders className="h-4 w-4" />
                <span>Admin Console</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

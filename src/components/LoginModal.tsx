"use client";

import { useState } from "react";
import { User, X, ArrowRight, AlertCircle, KeyRound, Shield } from "lucide-react";
import type { AuthUser } from "@/lib/types";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: AuthUser) => void;
}

export default function LoginModal({ isOpen, onClose, onLoginSuccess }: LoginModalProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [needPassword, setNeedPassword] = useState(false);
  const [isAdminUser, setIsAdminUser] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleReset = () => {
    setUsername("");
    setPassword("");
    setNeedPassword(false);
    setIsAdminUser(false);
    setError("");
    setIsSubmitting(false);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedUser = username.trim();

    if (!trimmedUser) {
      setError("Username required");
      return;
    }

    if (trimmedUser.length < 3 || trimmedUser.length > 32) {
      setError("Must be 3 - 32 characters");
      return;
    }

    if (!/^[a-zA-Z0-9_]+$/.test(trimmedUser)) {
      setError("Alphanumeric and underscores only");
      return;
    }

    if (needPassword && !password) {
      setError("Password / Security Key is required");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: trimmedUser,
          password: password || undefined,
        }),
      });

      const data = await res.json();

      // If backend asks for password seamlessly
      if (data.requirePassword) {
        setNeedPassword(true);
        setIsAdminUser(Boolean(data.isAdmin));
        setIsSubmitting(false);
        setError("");
        return;
      }

      if (!res.ok) {
        setError(data.error || "Login failed");
        setIsSubmitting(false);
        return;
      }

      onLoginSuccess(data.user);
      handleReset();
    } catch {
      setError("Network error. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 sm:p-6 shadow-2xl transition-colors">
        <button
          onClick={handleReset}
          className="absolute right-4 top-4 text-zinc-400 hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-white transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2.5 mb-5">
          <div className={`flex h-8 w-8 items-center justify-center rounded border transition-colors ${
            needPassword
              ? "border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400"
              : "border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-emerald-600 dark:text-emerald-400"
          }`}>
            {needPassword ? <Shield className="h-4 w-4" /> : <User className="h-4 w-4" />}
          </div>
          <div>
            <h3 className="font-mono-tech text-base font-bold text-zinc-950 dark:text-white uppercase tracking-tight">
              {needPassword ? (isAdminUser ? "ADMIN VERIFICATION" : "ACCOUNT VERIFICATION") : "AUTHENTICATION"}
            </h3>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-mono-tech">
              {needPassword ? (isAdminUser ? "Admin Security Key Required" : "Password Required") : "Enter CTF Arena"}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-[11px] font-mono-tech font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1">
              Username / Handle
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (needPassword) setNeedPassword(false);
              }}
              placeholder="e.g. cyber_operator"
              autoFocus
              className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono-tech text-xs text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:border-emerald-500 focus:outline-none transition-colors"
            />
          </div>

          {/* Dynamic Password Field only appears if detected as admin/protected */}
          {needPassword && (
            <div className="animate-in fade-in slide-in-from-top-2 space-y-1">
              <label className="block text-[11px] font-mono-tech font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                Password / Security Key
              </label>
              <div className="relative">
                <KeyRound className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-amber-500" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter administrator password..."
                  autoFocus
                  className="w-full rounded border border-amber-400 dark:border-amber-600 bg-amber-50/50 dark:bg-zinc-900 pl-8 pr-3 py-2 font-mono-tech text-xs text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:border-amber-500 focus:outline-none transition-colors"
                />
              </div>
            </div>
          )}

          {error && (
            <div className="flex items-start gap-1.5 text-[11px] font-mono-tech text-red-600 dark:text-red-400">
              <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <p className="text-[10px] text-zinc-500 dark:text-zinc-400 leading-relaxed font-sans">
            {needPassword
              ? "Akun ini memiliki hak akses administrator. Masukkan password untuk melanjutkan."
              : "Masukkan handle / username Anda yang telah terdaftar."}
          </p>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={handleReset}
              className="rounded px-3 py-1.5 text-xs font-mono-tech text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`flex items-center gap-1.5 rounded px-4 py-1.5 text-xs font-mono-tech font-bold text-black transition-colors disabled:opacity-50 ${
                needPassword ? "bg-amber-500 hover:bg-amber-400" : "bg-emerald-500 hover:bg-emerald-400"
              }`}
            >
              <span>{isSubmitting ? "Verifying..." : needPassword ? "Authorize" : "Enter"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { X, KeyRound } from "lucide-react";
import type { AdminUser, AdminGroup } from "@/lib/types";

export default function UserFormModal({
  isOpen,
  initialData,
  groups = [],
  onClose,
  onSave,
}: {
  isOpen: boolean;
  initialData: AdminUser | null;
  groups?: AdminGroup[];
  onClose: () => void;
  onSave: (user: AdminUser & { password?: string }) => void;
}) {
  const [username, setUsername] = useState(initialData?.username || "");
  const [password, setPassword] = useState("");
  const [points, setPoints] = useState(initialData?.points || 0);
  const [isAdmin, setIsAdmin] = useState(initialData?.isAdmin || false);
  const [status, setStatus] = useState<AdminUser["status"]>(initialData?.status || "ACTIVE");
  const [groupId, setGroupId] = useState<string>(initialData?.groupId || "");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      setError("Username is required.");
      return;
    }

    if (isAdmin && !initialData && !password.trim()) {
      setError("Admin account requires a password / security key.");
      return;
    }

    onSave({
      id: initialData?.id || undefined,
      username: username.trim(),
      password: password.trim() || undefined,
      isAdmin,
      points: Number(points) >= 0 ? Number(points) : 0,
      solvesCount: initialData?.solvesCount || 0,
      status,
      groupId: groupId || null,
      joinedAt: initialData?.joinedAt || "Just now",
    } as AdminUser & { password?: string });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 sm:p-6 shadow-2xl transition-colors">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-zinc-400 hover:text-zinc-900 dark:text-zinc-500 dark:text-zinc-400 dark:hover:text-white transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        <h3 className="font-mono-tech text-base font-bold text-zinc-950 dark:text-white mb-4">
          {initialData ? "EDIT USER & POINTS" : "CREATE NEW USER"}
        </h3>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-[11px] font-mono-tech font-bold uppercase text-zinc-600 dark:text-zinc-400 mb-1">
              Username / Handle
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. cyber_hero"
              className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono-tech text-xs text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:border-amber-500 focus:outline-none"
            />
          </div>

          {/* Conditional Admin Password Field */}
          {isAdmin && (
            <div className="animate-in fade-in space-y-1">
              <label className="block text-[11px] font-mono-tech font-bold uppercase text-amber-600 dark:text-amber-400">
                {initialData ? "Change Admin Password (Optional)" : "Admin Password / Security Key *"}
              </label>
              <div className="relative">
                <KeyRound className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-amber-500" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={initialData ? "Leave blank to keep existing password..." : "Enter admin password..."}
                  className="w-full rounded border border-amber-400 dark:border-amber-600 bg-amber-50/50 dark:bg-zinc-900 pl-8 pr-3 py-2 font-mono-tech text-xs text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-mono-tech font-bold uppercase text-zinc-600 dark:text-zinc-400 mb-1">
              Assign Team / Group
            </label>
            <select
              value={groupId}
              onChange={(e) => setGroupId(e.target.value)}
              className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono-tech text-xs text-zinc-900 dark:text-white focus:border-amber-500 focus:outline-none"
            >
              <option value="">-- No Group (Individual) --</option>
              {groups.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name} {g.code ? `(${g.code})` : ""}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-mono-tech font-bold uppercase text-zinc-600 dark:text-zinc-400 mb-1">
              Custom Points
            </label>
            <input
              type="number"
              min={0}
              value={points}
              onChange={(e) => setPoints(Number(e.target.value))}
              placeholder="0"
              className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono-tech text-xs text-emerald-600 dark:text-emerald-400 font-bold placeholder-zinc-400 dark:placeholder-zinc-600 focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div className="space-y-2.5 pt-1 border-t border-zinc-100 dark:border-zinc-900">
            <div className="flex items-center justify-between">
              <div>
                <span className="block text-xs font-mono-tech font-bold text-zinc-900 dark:text-white">Administrator Role</span>
                <span className="text-[10px] font-mono-tech text-zinc-500 dark:text-zinc-400">Access to admin control dashboard</span>
              </div>
              <button
                type="button"
                onClick={() => setIsAdmin(!isAdmin)}
                className={`px-3 py-1 rounded font-mono-tech text-xs font-bold transition-colors ${
                  isAdmin ? "bg-amber-500 text-black" : "border border-zinc-300 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-400"
                }`}
              >
                {isAdmin ? "ADMIN" : "USER"}
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="block text-xs font-mono-tech font-bold text-zinc-900 dark:text-white">Account Status</span>
                <span className="text-[10px] font-mono-tech text-zinc-500 dark:text-zinc-400">Participation eligibility</span>
              </div>
              <button
                type="button"
                onClick={() => setStatus(status === "ACTIVE" ? "BANNED" : "ACTIVE")}
                className={`px-3 py-1 rounded font-mono-tech text-xs font-bold transition-colors ${
                  status === "ACTIVE"
                    ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-700"
                    : "bg-red-100 dark:bg-red-950 text-red-800 dark:text-red-400 border border-red-300 dark:border-red-700"
                }`}
              >
                {status}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-xs font-mono-tech text-red-600 dark:text-red-400">{error}</p>
          )}

          <div className="flex justify-end gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-900">
            <button
              type="button"
              onClick={onClose}
              className="rounded px-3 py-1.5 text-xs font-mono-tech text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded bg-amber-500 px-4 py-1.5 text-xs font-mono-tech font-bold text-black hover:bg-amber-400"
            >
              {initialData ? "Save Changes" : "Create User"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

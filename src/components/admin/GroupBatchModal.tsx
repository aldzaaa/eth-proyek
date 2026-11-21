"use client";

import { useState } from "react";
import { X, Zap } from "lucide-react";

interface GroupBatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function GroupBatchModal({ isOpen, onClose, onSuccess }: GroupBatchModalProps) {
  const [groupName, setGroupName] = useState("");
  const [groupCode, setGroupCode] = useState("");
  const [memberCount, setMemberCount] = useState(3);
  const [prefix, setPrefix] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [createdResult, setCreatedResult] = useState<{
    groupName: string;
    users: Array<{ id: string; username: string }>;
  } | null>(null);

  if (!isOpen) return null;

  const handleNameChange = (val: string) => {
    setGroupName(val);
    if (!prefix || prefix === groupName.toLowerCase().replace(/[^a-z0-9]/g, "_").slice(0, 8)) {
      setPrefix(val.toLowerCase().replace(/[^a-z0-9]/g, "_").slice(0, 8));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!groupName.trim()) {
      setError("Nama tim / kelompok wajib diisi.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/admin/groups", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "batch_generate",
          name: groupName.trim(),
          code: groupCode.trim() || undefined,
          description: description.trim(),
          batchCount: Number(memberCount),
          usernamePrefix: prefix.trim() || undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Gagal membuat grup dan akun batch.");
        setIsSubmitting(false);
        return;
      }

      setCreatedResult({
        groupName: data.group.name,
        users: data.createdUsers,
      });
      setIsSubmitting(false);
      onSuccess();
    } catch {
      setError("Network error saat membuat akun batch.");
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setGroupName("");
    setGroupCode("");
    setMemberCount(3);
    setPrefix("");
    setDescription("");
    setError("");
    setCreatedResult(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-md my-8 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 sm:p-6 shadow-2xl transition-colors">
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 text-zinc-400 hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2.5 mb-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <Zap className="h-5 w-5 fill-current" />
          </div>
          <div>
            <h3 className="font-mono-tech text-base font-bold text-zinc-950 dark:text-white uppercase tracking-tight">
              BATCH TEAM GENERATOR
            </h3>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-mono-tech">
              Buat 1 Tim + Akun Anggota Otomatis
            </p>
          </div>
        </div>

        {createdResult ? (
          <div className="space-y-4 animate-in fade-in">
            <div className="p-3.5 rounded-lg border border-emerald-500/30 bg-emerald-50 dark:bg-emerald-950/40 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono-tech font-bold text-emerald-700 dark:text-emerald-300">
                <span>TIM BERHASIL DIBUAT</span>
                <span className="rounded bg-emerald-500/20 px-2 py-0.5">{createdResult.users.length} AKUN</span>
              </div>
              <p className="text-xs text-zinc-700 dark:text-zinc-300 font-sans">
                Kelompok <strong>{createdResult.groupName}</strong> telah siap. Berikut daftar username akun peserta:
              </p>
              <div className="max-h-40 overflow-y-auto space-y-1 pt-1 font-mono-tech text-xs">
                {createdResult.users.map((u, i) => (
                  <div
                    key={u.id}
                    className="flex items-center justify-between p-2 rounded bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                  >
                    <span className="font-bold text-zinc-900 dark:text-white">
                      #{i + 1} {u.username}
                    </span>
                    <span className="text-[10px] text-zinc-400">Ready to Login</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={handleClose}
                className="rounded bg-emerald-500 px-4 py-1.5 text-xs font-mono-tech font-bold text-black hover:bg-emerald-400"
              >
                Selesai
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-[11px] font-mono-tech font-bold uppercase text-zinc-600 dark:text-zinc-400 mb-1">
                Nama Kelompok / Tim
              </label>
              <input
                type="text"
                required
                value={groupName}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. SMK Cyber Force 01"
                className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono-tech text-xs text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-mono-tech font-bold uppercase text-zinc-600 dark:text-zinc-400 mb-1">
                  Kode Tim (Opsional)
                </label>
                <input
                  type="text"
                  value={groupCode}
                  onChange={(e) => setGroupCode(e.target.value)}
                  placeholder="e.g. TEAM-01"
                  className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono-tech text-xs text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:border-amber-500 focus:outline-none uppercase"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono-tech font-bold uppercase text-zinc-600 dark:text-zinc-400 mb-1">
                  Jumlah Anggota
                </label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  required
                  value={memberCount}
                  onChange={(e) => setMemberCount(Number(e.target.value))}
                  className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono-tech text-xs text-emerald-600 dark:text-emerald-400 font-bold focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono-tech font-bold uppercase text-zinc-600 dark:text-zinc-400 mb-1">
                Prefix Username Akun
              </label>
              <input
                type="text"
                value={prefix}
                onChange={(e) => setPrefix(e.target.value)}
                placeholder="e.g. smk01"
                className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono-tech text-xs text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:border-amber-500 focus:outline-none"
              />
              <span className="text-[10px] font-mono-tech text-zinc-500 pt-0.5 block">
                Akun yang dihasilkan: <code>{prefix || "team"}_1</code>, <code>{prefix || "team"}_2</code>, dst.
              </span>
            </div>

            <div>
              <label className="block text-[11px] font-mono-tech font-bold uppercase text-zinc-600 dark:text-zinc-400 mb-1">
                Deskripsi / Asal Sekolah (Opsional)
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Catatan kelompok atau asal instansi..."
                className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1.5 font-mono-tech text-xs text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:border-amber-500 focus:outline-none"
              />
            </div>

            {error && (
              <p className="text-xs font-mono-tech text-red-600 dark:text-red-400">{error}</p>
            )}

            <div className="flex justify-end gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-900 font-mono-tech text-xs">
              <button
                type="button"
                onClick={handleClose}
                className="rounded px-3 py-1.5 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center gap-1.5 rounded bg-emerald-500 px-4 py-1.5 font-bold text-black hover:bg-emerald-400 disabled:opacity-50"
              >
                <Zap className="h-3.5 w-3.5 fill-current" />
                <span>{isSubmitting ? "Generating..." : "Generate Group & Accounts"}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

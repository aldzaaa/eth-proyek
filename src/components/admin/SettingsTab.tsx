"use client";

import { useState } from "react";
import {
  Globe,
  Clock,
  Play,
  Pause,
  FastForward,
  Square,
  AlertTriangle,
  X,
  KeyRound,
  Download,
  FileSpreadsheet,
  FileCode,
  ShieldCheck,
} from "lucide-react";
import type { AdminUser, AdminGroup } from "@/lib/types";

interface SettingsTabProps {
  eventTitle: string;
  onEventTitleChange: (value: string) => void;
  flagPrefix: string;
  onFlagPrefixChange: (value: string) => void;
  rateLimitSec: number;
  onRateLimitChange: (value: number) => void;
  isFrozen: boolean;
  onToggleFrozen: () => void;
  isPaused: boolean;
  onTogglePaused: () => void;
  startTime: string;
  onStartTimeChange: (value: string) => void;
  endTime: string;
  onEndTimeChange: (value: string) => void;
  onStartNow: () => void;
  onEndNow: () => void;
  usersList?: AdminUser[];
  groupsList?: AdminGroup[];
  currentAdminId?: string;
}

export default function SettingsTab({
  eventTitle,
  onEventTitleChange,
  flagPrefix,
  onFlagPrefixChange,
  rateLimitSec,
  onRateLimitChange,
  isFrozen,
  onToggleFrozen,
  isPaused,
  onTogglePaused,
  startTime,
  onStartTimeChange,
  endTime,
  onEndTimeChange,
  onStartNow,
  onEndNow,
  usersList = [],
  groupsList = [],
  currentAdminId,
}: SettingsTabProps) {
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    title: string;
    description: string;
    actionLabel: string;
    actionType: "warning" | "danger" | "success";
    onConfirm: () => void;
  } | null>(null);

  // Admin Password Management State
  const [newAdminPassword, setNewAdminPassword] = useState("");
  const [confirmAdminPassword, setConfirmAdminPassword] = useState("");
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handleUpdateAdminPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError("");
    setPasswordSuccess("");

    if (!newAdminPassword) {
      setPasswordError("Password baru tidak boleh kosong.");
      return;
    }
    if (newAdminPassword.length < 6) {
      setPasswordError("Password minimal 6 karakter.");
      return;
    }
    if (newAdminPassword !== confirmAdminPassword) {
      setPasswordError("Konfirmasi password tidak cocok.");
      return;
    }

    const targetId = currentAdminId || usersList.find((u) => u.isAdmin)?.id;
    if (!targetId) {
      setPasswordError("Akun admin tidak ditemukan.");
      return;
    }

    setIsUpdatingPassword(true);
    try {
      const res = await fetch("/api/admin/users", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: targetId,
          password: newAdminPassword,
        }),
      });

      if (res.ok) {
        setPasswordSuccess("Password / Security Key Admin berhasil diperbarui.");
        setNewAdminPassword("");
        setConfirmAdminPassword("");
      } else {
        const d = await res.json();
        setPasswordError(d.error || "Gagal memperbarui password admin.");
      }
    } catch {
      setPasswordError("Network error saat memperbarui password.");
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  // CSV/JSON Export Handlers (Admin Only with UTF-8 BOM for Excel Multi-column Mapping)
  const downloadFile = (content: string, fileName: string, contentType: string) => {
    const blob = new Blob([content], { type: contentType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExportIndividualCSV = () => {
    const participants = usersList
      .filter((u) => !u.isAdmin && u.status === "ACTIVE")
      .sort((a, b) => b.points - a.points);

    const headers = ["Rank", "Username", "Team", "Solves", "Points (PTS)", "Joined At"];
    const rows = participants.map((u, idx) => [
      idx + 1,
      u.username,
      u.groupName || "-",
      u.solvesCount,
      u.points,
      u.joinedAt,
    ]);

    const tableHtml = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
<head><meta charset="utf-8" /></head>
<body>
  <table border="1" style="border-collapse:collapse; font-family:Calibri, Arial, sans-serif; font-size:11pt;">
    <thead>
      <tr>
        ${headers.map((h) => `<th style="background-color:#9BC2E6; color:#000000; font-weight:bold; text-align:center; padding:8px 12px; border:1px solid #7FA6CD;">${h}</th>`).join("")}
      </tr>
    </thead>
    <tbody>
      ${rows.map((r) => `<tr>${r.map((cell) => `<td style="padding:5px 8px; border:1px solid #D9D9D9; vertical-align:middle;">${String(cell ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</td>`).join("")}</tr>`).join("")}
    </tbody>
  </table>
</body>
</html>`;

    downloadFile("\uFEFF" + tableHtml, `ETH0_Leaderboard_Individual_${new Date().toISOString().slice(0, 10)}.xls`, "application/vnd.ms-excel;charset=utf-8;");
  };

  const handleExportTeamsCSV = () => {
    const teams = [...groupsList].sort((a, b) => b.totalPoints - a.totalPoints);

    const headers = ["Rank", "Team Name", "Code", "Members Count", "Total Solves", "Total Points (PTS)", "Scoring Mode"];
    const rows = teams.map((g, idx) => [
      idx + 1,
      g.name,
      g.code || "-",
      g.membersCount,
      g.totalSolves,
      g.totalPoints,
      g.isAutoPoints ? "AUTO" : "CUSTOM",
    ]);

    const tableHtml = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
<head><meta charset="utf-8" /></head>
<body>
  <table border="1" style="border-collapse:collapse; font-family:Calibri, Arial, sans-serif; font-size:11pt;">
    <thead>
      <tr>
        ${headers.map((h) => `<th style="background-color:#9BC2E6; color:#000000; font-weight:bold; text-align:center; padding:8px 12px; border:1px solid #7FA6CD;">${h}</th>`).join("")}
      </tr>
    </thead>
    <tbody>
      ${rows.map((r) => `<tr>${r.map((cell) => `<td style="padding:5px 8px; border:1px solid #D9D9D9; vertical-align:middle;">${String(cell ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</td>`).join("")}</tr>`).join("")}
    </tbody>
  </table>
</body>
</html>`;

    downloadFile("\uFEFF" + tableHtml, `ETH0_Leaderboard_Teams_${new Date().toISOString().slice(0, 10)}.xls`, "application/vnd.ms-excel;charset=utf-8;");
  };

  const handleExportJSONBackup = () => {
    const backupData = {
      eventTitle,
      flagPrefix,
      exportedAt: new Date().toISOString(),
      teams: groupsList,
      participants: usersList.filter((u) => !u.isAdmin),
    };

    const jsonString = JSON.stringify(backupData, null, 2);
    downloadFile(jsonString, `ETH0_Full_Backup_${new Date().toISOString().slice(0, 10)}.json`, "application/json");
  };

  const handleRequestTogglePause = () => {
    if (!isPaused) {
      setConfirmDialog({
        isOpen: true,
        title: "PAUSE EVENT CONFIRMATION",
        description:
          "Apakah Anda yakin ingin MENJEDA event? Semua pengiriman flag dan countdown waktu peserta akan dihentikan sementara.",
        actionLabel: "Ya, Jeda Event",
        actionType: "warning",
        onConfirm: () => {
          onTogglePaused();
          setConfirmDialog(null);
        },
      });
    } else {
      setConfirmDialog({
        isOpen: true,
        title: "RESUME EVENT CONFIRMATION",
        description:
          "Lanjutkan kembali event? Waktu yang sempat dijeda akan otomatis dikompensasikan ke jadwal selesai.",
        actionLabel: "Ya, Lanjutkan Event",
        actionType: "success",
        onConfirm: () => {
          onTogglePaused();
          setConfirmDialog(null);
        },
      });
    }
  };

  const handleRequestToggleFrozen = () => {
    setConfirmDialog({
      isOpen: true,
      title: isFrozen ? "UNFREEZE SCOREBOARD" : "FREEZE SCOREBOARD",
      description: isFrozen
        ? "Buka kembali pembaruan live scoreboard untuk publik?"
        : "Bekukan scoreboard publik? Peserta tidak akan melihat update ranking terbaru sampai freeze dibuka.",
      actionLabel: isFrozen ? "Unfreeze Scoreboard" : "Freeze Scoreboard",
      actionType: "warning",
      onConfirm: () => {
        onToggleFrozen();
        setConfirmDialog(null);
      },
    });
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {/* Card 1: Event Identity & Format */}
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 space-y-4 shadow-sm dark:shadow-none transition-colors">
          <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2.5">
            <Globe className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <h3 className="font-mono-tech text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
              EVENT IDENTITY & FORMAT
            </h3>
          </div>

          <div className="space-y-3 text-xs font-mono-tech">
            <div>
              <label className="block text-[10px] uppercase text-zinc-500 dark:text-zinc-400 mb-1 font-bold">Event Title</label>
              <input
                type="text"
                value={eventTitle}
                onChange={(e) => onEventTitleChange(e.target.value)}
                className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-900 dark:text-white focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[10px] uppercase text-zinc-500 dark:text-zinc-400 mb-1 font-bold">Flag Prefix</label>
                <input
                  type="text"
                  value={flagPrefix}
                  onChange={(e) => onFlagPrefixChange(e.target.value)}
                  className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1.5 text-xs text-amber-600 dark:text-amber-400 focus:border-amber-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase text-zinc-500 dark:text-zinc-400 mb-1 font-bold">Cooldown (Secs)</label>
                <input
                  type="number"
                  min={1}
                  max={60}
                  value={rateLimitSec}
                  onChange={(e) => onRateLimitChange(Number(e.target.value))}
                  className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-900 dark:text-white focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Timing & Play / Pause Control */}
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 space-y-4 shadow-sm dark:shadow-none transition-colors">
          <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2.5">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <h3 className="font-mono-tech text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
                TIMING & PLAY / PAUSE CONTROL
              </h3>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono-tech font-bold uppercase ${
                isPaused
                  ? "bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-400 border border-amber-300 dark:border-amber-700"
                  : "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-700"
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${isPaused ? "bg-amber-500 animate-pulse" : "bg-emerald-500"}`} />
              {isPaused ? "PAUSED" : "LIVE RUNNING"}
            </span>
          </div>

          <div className="space-y-3 text-xs font-mono-tech">
            {/* Live Play / Pause Toggle Button */}
            <div className="flex items-center justify-between p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
              <div>
                <span className="font-bold text-zinc-900 dark:text-white block">Event Status (Play / Pause)</span>
                <span className="text-zinc-500 dark:text-zinc-400 text-[11px]">
                  {isPaused ? "Event is paused. Flag submissions are disabled." : "Event is live. Submissions are active."}
                </span>
              </div>
              <button
                onClick={handleRequestTogglePause}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded font-bold text-xs transition-colors shadow-sm ${
                  isPaused
                    ? "bg-emerald-500 text-black hover:bg-emerald-400 font-black"
                    : "bg-amber-500 text-black hover:bg-amber-400 font-black"
                }`}
              >
                {isPaused ? (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>RESUME PLAY</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5 fill-current" />
                    <span>PAUSE EVENT</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center justify-between p-3 rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
              <div>
                <span className="font-bold text-zinc-900 dark:text-white block">Freeze Leaderboard</span>
                <span className="text-zinc-500 dark:text-zinc-400 text-[11px]">Halt public rank updates</span>
              </div>
              <button
                onClick={handleRequestToggleFrozen}
                className={`px-3 py-1 rounded font-bold text-xs transition-colors ${
                  isFrozen
                    ? "bg-amber-500 text-black"
                    : "border border-zinc-300 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
                }`}
              >
                {isFrozen ? "FROZEN" : "ACTIVE"}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[10px] uppercase text-zinc-500 dark:text-zinc-400 font-bold">Start Time</label>
                  <button
                    type="button"
                    onClick={onStartNow}
                    className="inline-flex items-center gap-1 text-[9px] font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    <FastForward className="h-2.5 w-2.5" /> Start Now
                  </button>
                </div>
                <input
                  type="datetime-local"
                  value={startTime}
                  onChange={(e) => onStartTimeChange(e.target.value)}
                  className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-900 dark:text-white focus:border-amber-500 focus:outline-none"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[10px] uppercase text-zinc-500 dark:text-zinc-400 font-bold">End Time</label>
                  <button
                    type="button"
                    onClick={onEndNow}
                    className="inline-flex items-center gap-1 text-[9px] font-bold text-red-600 dark:text-red-400 hover:underline"
                  >
                    <Square className="h-2.5 w-2.5" /> End Now
                  </button>
                </div>
                <input
                  type="datetime-local"
                  value={endTime}
                  onChange={(e) => onEndTimeChange(e.target.value)}
                  className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-900 dark:text-white focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Admin Security & Password Change */}
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 space-y-4 shadow-sm dark:shadow-none transition-colors">
          <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2.5">
            <KeyRound className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <h3 className="font-mono-tech text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
              ADMIN SECURITY & CREDENTIALS
            </h3>
          </div>

          <form onSubmit={handleUpdateAdminPassword} className="space-y-3 text-xs font-mono-tech">
            <div>
              <label className="block text-[10px] uppercase text-zinc-500 dark:text-zinc-400 mb-1 font-bold">
                Password / Security Key Baru
              </label>
              <input
                type="password"
                required
                value={newAdminPassword}
                onChange={(e) => setNewAdminPassword(e.target.value)}
                placeholder="Minimal 6 karakter..."
                className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-900 dark:text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase text-zinc-500 dark:text-zinc-400 mb-1 font-bold">
                Konfirmasi Password Baru
              </label>
              <input
                type="password"
                required
                value={confirmAdminPassword}
                onChange={(e) => setConfirmAdminPassword(e.target.value)}
                placeholder="Ketik ulang password baru..."
                className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-900 dark:text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>

            {passwordError && <p className="text-[11px] text-red-600 dark:text-red-400 font-bold">{passwordError}</p>}
            {passwordSuccess && <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold">{passwordSuccess}</p>}

            <button
              type="submit"
              disabled={isUpdatingPassword || !newAdminPassword}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded bg-emerald-500 hover:bg-emerald-400 text-black py-2 font-bold transition-colors disabled:opacity-50"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>{isUpdatingPassword ? "Menyimpan..." : "Update Admin Password"}</span>
            </button>
          </form>
        </div>

        {/* Card 4: Private Data Export & Archive (Admin Only) */}
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 space-y-4 shadow-sm dark:shadow-none transition-colors">
          <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2.5">
            <Download className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <h3 className="font-mono-tech text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
              PRIVATE DATA EXPORT & ARCHIVE
            </h3>
          </div>

          <div className="space-y-3 text-xs font-mono-tech">
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed font-sans">
              Ekspor rekapitulasi data hasil kompetisi ke format CSV atau JSON untuk keperluan arsip panitia dan pencetakan sertifikat/juara (Privat &amp; hanya untuk Administrator).
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={handleExportIndividualCSV}
                className="inline-flex items-center justify-center gap-1.5 rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 px-3 py-2 text-zinc-800 dark:text-zinc-200 font-bold transition-colors shadow-xs"
              >
                <FileSpreadsheet className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>Individual CSV</span>
              </button>

              <button
                type="button"
                onClick={handleExportTeamsCSV}
                className="inline-flex items-center justify-center gap-1.5 rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 px-3 py-2 text-zinc-800 dark:text-zinc-200 font-bold transition-colors shadow-xs"
              >
                <FileSpreadsheet className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                <span>Teams CSV</span>
              </button>

              <button
                type="button"
                onClick={handleExportJSONBackup}
                className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 px-3 py-2 text-zinc-800 dark:text-zinc-200 font-bold transition-colors shadow-xs"
              >
                <FileCode className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                <span>Full Event Backup (JSON)</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {confirmDialog?.isOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 shadow-2xl space-y-4">
            <button
              onClick={() => setConfirmDialog(null)}
              className="absolute right-3.5 top-3.5 text-zinc-400 hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400 shrink-0">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-mono-tech text-xs font-bold text-zinc-950 dark:text-white uppercase tracking-wider">
                  {confirmDialog.title}
                </h3>
                <span className="text-[10px] font-mono-tech text-zinc-500 dark:text-zinc-400">Action Confirmation</span>
              </div>
            </div>

            <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed font-sans">
              {confirmDialog.description}
            </p>

            <div className="flex justify-end gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-900 font-mono-tech text-xs">
              <button
                type="button"
                onClick={() => setConfirmDialog(null)}
                className="rounded px-3 py-1.5 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDialog.onConfirm}
                className={`rounded px-4 py-1.5 font-bold text-black ${
                  confirmDialog.actionType === "danger"
                    ? "bg-red-500 hover:bg-red-400"
                    : confirmDialog.actionType === "warning"
                    ? "bg-amber-500 hover:bg-amber-400"
                    : "bg-emerald-500 hover:bg-emerald-400"
                }`}
              >
                {confirmDialog.actionLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

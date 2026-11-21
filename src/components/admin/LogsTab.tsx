"use client";

import { useState } from "react";
import {
  Terminal,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Search,
  Download,
  RefreshCw,
  Trash2,
} from "lucide-react";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";
import type { SubmissionLog, LogMetrics } from "@/lib/types";

interface LogsTabProps {
  logs: SubmissionLog[];
  metrics?: LogMetrics;
  onRefresh: () => void;
}

export default function LogsTab({
  logs,
  metrics,
  onRefresh,
}: LogsTabProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<"ALL" | "CORRECT" | "WRONG" | "FIRST_BLOOD" | "HINTS">("ALL");
  const [selectedChallengeFilter, setSelectedChallengeFilter] = useState<string>("ALL");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isClearModalOpen, setIsClearModalOpen] = useState(false);
  const [isClearing, setIsClearing] = useState(false);

  // Derive dynamic list of challenges that actually have activity logs
  const activeChallengesInLogs = Array.from(
    new Map(
      logs
        .filter((l) => Boolean(l.challengeTitle))
        .map((l) => [l.challengeTitle, { title: l.challengeTitle, category: l.category }])
    ).values()
  );

  const handleManualRefresh = async () => {
    setIsRefreshing(true);
    await onRefresh();
    setTimeout(() => setIsRefreshing(false), 400);
  };

  const handleConfirmClearLogs = async () => {
    setIsClearing(true);
    try {
      const res = await fetch("/api/admin/logs", {
        method: "DELETE",
      });
      if (res.ok) {
        setIsClearModalOpen(false);
        await onRefresh();
      }
    } finally {
      setIsClearing(false);
    }
  };

  const filteredLogs = logs.filter((log) => {
    // Filter Type
    if (filterType === "CORRECT" && (!log.isCorrect || log.type === "HINT_UNLOCK")) return false;
    if (filterType === "WRONG" && (log.isCorrect || log.type === "HINT_UNLOCK")) return false;
    if (filterType === "FIRST_BLOOD" && !log.isFirstBlood) return false;
    if (filterType === "HINTS" && log.type !== "HINT_UNLOCK") return false;

    // Filter Challenge
    if (selectedChallengeFilter !== "ALL" && log.challengeId !== selectedChallengeFilter && log.challengeTitle !== selectedChallengeFilter) {
      return false;
    }

    // Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      const matchUser = log.username.toLowerCase().includes(q);
      const matchTeam = (log.groupName || "").toLowerCase().includes(q);
      const matchChal = log.challengeTitle.toLowerCase().includes(q);
      const matchDetail = log.detail.toLowerCase().includes(q);
      return matchUser || matchTeam || matchChal || matchDetail;
    }

    return true;
  });

  const handleExportCSV = () => {
    const headers = [
      "ID",
      "Timestamp",
      "Type",
      "Username",
      "Team",
      "Challenge",
      "Category",
      "Detail / Flag",
      "Points Delta",
      "Status",
      "First Blood",
    ];

    const rows = filteredLogs.map((l) => [
      l.id,
      l.createdAt,
      l.type,
      l.username,
      l.groupName || "-",
      l.challengeTitle,
      l.category || "-",
      l.detail,
      l.pointsDelta,
      l.type === "HINT_UNLOCK" ? "HINT_UNLOCK" : l.isCorrect ? "CORRECT" : "WRONG",
      l.isFirstBlood ? "YES" : "NO",
    ]);

    const tableHtml = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="utf-8" />
  <!--[if gte mso 9]>
  <xml>
    <x:ExcelWorkbook>
      <x:ExcelWorksheets>
        <x:ExcelWorksheet>
          <x:Name>Audit Logs</x:Name>
          <x:WorksheetOptions>
            <x:DisplayGridlines/>
          </x:WorksheetOptions>
        </x:ExcelWorksheet>
      </x:ExcelWorksheets>
    </x:ExcelWorkbook>
  </xml>
  <![endif]-->
</head>
<body>
  <table border="1" style="border-collapse:collapse; font-family:Calibri, Arial, sans-serif; font-size:11pt;">
    <thead>
      <tr>
        ${headers
          .map(
            (h) =>
              `<th style="background-color:#9BC2E6; color:#000000; font-weight:bold; text-align:center; padding:8px 12px; border:1px solid #7FA6CD;">${h}</th>`
          )
          .join("")}
      </tr>
    </thead>
    <tbody>
      ${rows
        .map(
          (r) =>
            `<tr>${r
              .map(
                (cell) =>
                  `<td style="padding:5px 8px; border:1px solid #D9D9D9; vertical-align:middle;">${String(
                    cell ?? ""
                  )
                    .replace(/&/g, "&amp;")
                    .replace(/</g, "&lt;")
                    .replace(/>/g, "&gt;")}</td>`
              )
              .join("")}</tr>`
        )
        .join("")}
    </tbody>
  </table>
</body>
</html>`;

    const blob = new Blob(["\uFEFF" + tableHtml], { type: "application/vnd.ms-excel;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ETH0_Audit_Logs_${new Date().toISOString().slice(0, 10)}.xls`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const totalSubs = metrics?.totalSubmissions ?? logs.filter((l) => l.type !== "HINT_UNLOCK").length;
  const totalCorrect = metrics?.totalCorrect ?? logs.filter((l) => l.isCorrect).length;
  const totalWrong = metrics?.totalWrong ?? logs.filter((l) => l.isCorrect === false).length;
  const totalHints = metrics?.totalHintsUnlocked ?? logs.filter((l) => l.type === "HINT_UNLOCK").length;
  const accuracy = metrics?.accuracyRate ?? (totalSubs > 0 ? Math.round((totalCorrect / totalSubs) * 100) : 0);

  return (
    <div className="space-y-4">
      {/* 4 Cards Metrics Header */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-1 shadow-sm dark:shadow-none transition-colors">
          <span className="text-[10px] font-mono-tech text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
            Total Submisi Flag
          </span>
          <span className="font-mono-tech text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white">
            {totalSubs.toLocaleString()}
          </span>
        </div>

        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-1 shadow-sm dark:shadow-none transition-colors">
          <span className="text-[10px] font-mono-tech text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
            Solves / Akurasi
          </span>
          <div className="flex items-baseline gap-1.5">
            <span className="font-mono-tech text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
              {totalCorrect}
            </span>
            <span className="font-mono-tech text-xs text-emerald-700 dark:text-emerald-400 font-bold">
              ({accuracy}%)
            </span>
          </div>
        </div>

        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-1 shadow-sm dark:shadow-none transition-colors">
          <span className="text-[10px] font-mono-tech text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
            Gagal / Salah Flag
          </span>
          <span className="font-mono-tech text-2xl sm:text-3xl font-extrabold text-red-600 dark:text-red-400">
            {totalWrong.toLocaleString()}
          </span>
        </div>

        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-1 shadow-sm dark:shadow-none transition-colors">
          <span className="text-[10px] font-mono-tech text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
            Hints Unlocked
          </span>
          <span className="font-mono-tech text-2xl sm:text-3xl font-extrabold text-amber-600 dark:text-amber-400">
            {totalHints}
          </span>
        </div>
      </div>

      {/* Main Logs Container */}
      <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden shadow-sm dark:shadow-none transition-colors">
        {/* Controls Toolbar */}
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
            <div className="flex items-center gap-2">
              <Terminal className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <h2 className="font-mono-tech text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
                AUDIT LOGS & ACTIVITY MONITOR ({filteredLogs.length})
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleManualRefresh}
                disabled={isRefreshing}
                className="inline-flex items-center gap-1.5 rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1.5 text-xs font-mono-tech text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors shadow-xs"
                title="Refresh Logs"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin text-emerald-500" : ""}`} />
                <span className="hidden sm:inline">Refresh</span>
              </button>

              <button
                type="button"
                onClick={() => setIsClearModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded border border-zinc-300 dark:border-zinc-800 hover:border-red-500/40 bg-zinc-50 dark:bg-zinc-900 hover:bg-red-50 dark:hover:bg-red-950/30 text-zinc-700 dark:text-zinc-300 hover:text-red-600 dark:hover:text-red-400 px-2.5 py-1.5 text-xs font-mono-tech font-bold transition-colors shadow-xs"
                title="Clear All Logs"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Clear Logs</span>
              </button>

              <button
                type="button"
                onClick={handleExportCSV}
                className="inline-flex items-center gap-1.5 rounded bg-emerald-500 hover:bg-emerald-400 text-black px-3 py-1.5 text-xs font-mono-tech font-bold transition-colors shadow-sm"
                title="Download Excel Audit"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Export Excel</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
            <div className="sm:col-span-6 relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari username, tim, soal, atau string flag..."
                className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-8 pr-3 py-1.5 text-xs font-mono-tech text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-6 flex gap-2">
              <select
                value={selectedChallengeFilter}
                onChange={(e) => setSelectedChallengeFilter(e.target.value)}
                className="flex-1 rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1.5 text-xs font-mono-tech text-zinc-900 dark:text-white focus:border-emerald-500 focus:outline-none truncate"
              >
                <option value="ALL">
                  {activeChallengesInLogs.length > 0
                    ? `Semua Soal yang Pernah Diakses (${activeChallengesInLogs.length})`
                    : "Belum Ada Soal yang Diakses"}
                </option>
                {activeChallengesInLogs.map((c) => (
                  <option key={c.title} value={c.title}>
                    {c.title} {c.category ? `[${c.category.toUpperCase()}]` : ""}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-[11px] font-mono-tech font-bold">
            {(
              [
                { key: "ALL", label: "SEMUA" },
                { key: "CORRECT", label: "SOLVES" },
                { key: "WRONG", label: "FAILED" },
                { key: "FIRST_BLOOD", label: "🩸 1ST BLOOD" },
                { key: "HINTS", label: "HINTS" },
              ] as const
            ).map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setFilterType(item.key)}
                className={`px-2.5 py-1 rounded transition-colors whitespace-nowrap ${
                  filterType === item.key
                    ? item.key === "FIRST_BLOOD"
                      ? "bg-rose-500 text-white font-black"
                      : item.key === "CORRECT"
                      ? "bg-emerald-500 text-black font-black"
                      : item.key === "WRONG"
                      ? "bg-red-500 text-white font-black"
                      : item.key === "HINTS"
                      ? "bg-amber-500 text-black font-black"
                      : "bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white border border-zinc-900 dark:border-zinc-700"
                    : "border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Logs Table */}
        <div className="overflow-x-auto w-full touch-pan-x overscroll-x-contain select-auto">
          <table className="w-full text-left text-xs font-mono-tech min-w-[580px]">
            <thead className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-[10px] text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
              <tr>
                <th className="px-3 sm:px-4 py-2.5">Waktu</th>
                <th className="px-3 sm:px-4 py-2.5">Peserta & Tim</th>
                <th className="px-3 sm:px-4 py-2.5">Tantangan</th>
                <th className="px-3 sm:px-4 py-2.5">Flag / Detail Aktivitas</th>
                <th className="px-3 sm:px-4 py-2.5 text-right">Poin</th>
                <th className="px-3 sm:px-4 py-2.5 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {filteredLogs.map((log) => {
                const isHint = log.type === "HINT_UNLOCK";
                const isCorrect = log.isCorrect;

                return (
                  <tr
                    key={log.id}
                    className={`transition-colors ${
                      log.isFirstBlood
                        ? "bg-rose-50/40 dark:bg-rose-950/20 hover:bg-rose-100/50 dark:hover:bg-rose-950/30"
                        : "hover:bg-zinc-50 dark:hover:bg-zinc-900/60"
                    }`}
                  >
                    <td className="px-3 sm:px-4 py-2.5 text-zinc-500 dark:text-zinc-400 text-[11px] whitespace-nowrap">
                      {log.timestamp}
                    </td>

                    <td className="px-3 sm:px-4 py-2.5 font-bold text-zinc-900 dark:text-white">
                      <div className="space-y-0.5">
                        <span className="truncate block max-w-[130px] sm:max-w-none">{log.username}</span>
                        {log.groupName && (
                          <span className="text-[10px] text-zinc-500 font-normal block truncate max-w-[120px]">
                            [{log.groupName}]
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="px-3 sm:px-4 py-2.5">
                      <div className="space-y-0.5">
                        <span className="font-bold text-zinc-900 dark:text-white block truncate max-w-[140px] sm:max-w-none">
                          {log.challengeTitle}
                        </span>
                        {log.category && (
                          <span className="text-[9px] uppercase font-bold text-amber-600 dark:text-amber-400">
                            {log.category}
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="px-3 sm:px-4 py-2.5 font-mono text-[11px]">
                      {isHint ? (
                        <span className="text-amber-700 dark:text-amber-300 italic">{log.detail}</span>
                      ) : (
                        <code
                          className={`px-1.5 py-0.5 rounded text-[11px] break-all ${
                            isCorrect
                              ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 font-bold"
                              : "bg-red-500/10 text-red-700 dark:text-red-400 border border-red-500/20"
                          }`}
                        >
                          {log.detail}
                        </code>
                      )}
                    </td>

                    <td className="px-3 sm:px-4 py-2.5 text-right font-bold whitespace-nowrap">
                      {isCorrect ? (
                        <span className="text-emerald-600 dark:text-emerald-400">+{log.pointsDelta} PTS</span>
                      ) : isHint ? (
                        <span className="text-amber-600 dark:text-amber-400">{log.pointsDelta} PTS</span>
                      ) : (
                        <span className="text-zinc-400">-</span>
                      )}
                    </td>

                    <td className="px-3 sm:px-4 py-2.5 text-center whitespace-nowrap">
                      {log.isFirstBlood ? (
                        <span className="inline-flex items-center gap-1 rounded bg-rose-500/20 border border-rose-500/40 text-rose-700 dark:text-rose-400 px-2 py-0.5 text-[9px] font-black uppercase">
                          🩸 1ST BLOOD
                        </span>
                      ) : isCorrect ? (
                        <span className="inline-flex items-center gap-1 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-700 px-2 py-0.5 text-[9px] font-bold">
                          <CheckCircle2 className="h-3 w-3" />
                          <span>SOLVED</span>
                        </span>
                      ) : isHint ? (
                        <span className="inline-flex items-center gap-1 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-400 border border-amber-300 dark:border-amber-700 px-2 py-0.5 text-[9px] font-bold">
                          <Lightbulb className="h-3 w-3" />
                          <span>HINT</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded bg-red-100 dark:bg-red-950 text-red-800 dark:text-red-400 border border-red-300 dark:border-red-700 px-2 py-0.5 text-[9px] font-bold">
                          <XCircle className="h-3 w-3" />
                          <span>FAILED</span>
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}

              {filteredLogs.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-xs font-mono-tech text-zinc-400">
                    Tidak ada log aktivitas yang cocok dengan kriteria pencarian / filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Clear Logs Confirmation Modal */}
      <ConfirmDeleteModal
        isOpen={isClearModalOpen}
        title="BERSIHKAN SELURUH AUDIT LOGS"
        itemName="Riwayat Log Submisi & Pembukaan Hint"
        itemType="Data"
        description="Tindakan ini akan menghapus seluruh rekaman log submisi dan pembukaan hint di database secara permanen. Pastikan Anda telah mengekspor file spreadsheet jika diperlukan."
        confirmText="Ya, Bersihkan Log"
        isLoading={isClearing}
        onClose={() => {
          if (!isClearing) setIsClearModalOpen(false);
        }}
        onConfirm={handleConfirmClearLogs}
      />
    </div>
  );
}

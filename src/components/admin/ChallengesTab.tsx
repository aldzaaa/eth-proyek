"use client";

import { useState } from "react";
import {
  FileText,
  Edit2,
  Trash2,
  Lock,
  Unlock,
  ChevronDown,
  ChevronRight,
  Key,
  Copy,
  Check,
  Lightbulb,
  AlignLeft,
  Link2,
} from "lucide-react";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";
import type { AdminChallenge } from "@/lib/types";

interface ChallengesTabProps {
  challenges: AdminChallenge[];
  usersCount: number;
  totalSubmissions?: number;
  onTogglePrivate: (id: string) => void;
  onDeleteChallenge: (id: string) => void;
  onEditChallenge: (challenge: AdminChallenge) => void;
}

export default function ChallengesTab({
  challenges,
  usersCount,
  totalSubmissions = 0,
  onTogglePrivate,
  onDeleteChallenge,
  onEditChallenge,
}: ChallengesTabProps) {
  const [deletingChallenge, setDeletingChallenge] = useState<AdminChallenge | null>(null);
  const [expandedChallengeId, setExpandedChallengeId] = useState<string | null>(null);
  const [copiedFlagId, setCopiedFlagId] = useState<string | null>(null);

  const publicChallenges = challenges.filter((c) => !c.isPrivate);
  const totalPoints = publicChallenges.reduce((sum, c) => sum + c.points, 0);

  const toggleExpand = (id: string) => {
    setExpandedChallengeId((prev) => (prev === id ? null : id));
  };

  const handleCopyFlag = (id: string, flag: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(flag);
    setCopiedFlagId(id);
    setTimeout(() => {
      setCopiedFlagId((curr) => (curr === id ? null : curr));
    }, 2000);
  };

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-1 shadow-sm dark:shadow-none transition-colors">
          <span className="text-[10px] font-mono-tech text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
            Active Players
          </span>
          <span className="font-mono-tech text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white">{usersCount}</span>
        </div>
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-1 shadow-sm dark:shadow-none transition-colors">
          <span className="text-[10px] font-mono-tech text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
            Submissions
          </span>
          <span className="font-mono-tech text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white">
            {totalSubmissions.toLocaleString()}
          </span>
        </div>
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-1 shadow-sm dark:shadow-none transition-colors">
          <span className="text-[10px] font-mono-tech text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
            Live / Private Soal
          </span>
          <div className="flex items-baseline gap-1.5">
            <span className="font-mono-tech text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">{publicChallenges.length}</span>
            <span className="font-mono-tech text-xs text-amber-600 dark:text-amber-400 font-bold">/ {challenges.length - publicChallenges.length} priv</span>
          </div>
        </div>
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-1 shadow-sm dark:shadow-none transition-colors">
          <span className="text-[10px] font-mono-tech text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
            Live Points
          </span>
          <span className="font-mono-tech text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">{totalPoints.toLocaleString()}</span>
        </div>
      </div>

      <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden shadow-sm dark:shadow-none transition-colors">
        <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <h2 className="font-mono-tech text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
              CHALLENGES LIST ({challenges.length})
            </h2>
          </div>
          <span className="text-[10px] font-mono-tech text-zinc-500 dark:text-zinc-400">
            Klik baris soal untuk melihat flag &amp; detail
          </span>
        </div>

        <div className="overflow-x-auto w-full touch-pan-x overscroll-x-contain select-auto">
          <table className="w-full text-left text-xs font-mono-tech min-w-[560px]">
            <thead className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-[10px] text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
              <tr>
                <th className="w-7 sm:w-8 px-1.5 sm:px-2 py-2.5 text-center"></th>
                <th className="px-3 sm:px-4 py-2.5">Title &amp; Category</th>
                <th className="hidden sm:table-cell px-4 py-2.5">Category</th>
                <th className="hidden sm:table-cell px-4 py-2.5">Diff</th>
                <th className="px-3 sm:px-4 py-2.5 text-right">Points</th>
                <th className="px-3 sm:px-4 py-2.5 text-right">Solves</th>
                <th className="px-3 sm:px-4 py-2.5 text-center">Status</th>
                <th className="px-3 sm:px-4 py-2.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {challenges.map((c) => {
                const isExpanded = expandedChallengeId === c.id;
                const isCopied = copiedFlagId === c.id;

                return (
                  <div key={c.id} className="contents">
                    <tr
                      onClick={() => toggleExpand(c.id)}
                      className={`cursor-pointer transition-colors ${
                        isExpanded
                          ? "bg-zinc-100/70 dark:bg-zinc-900/70"
                          : "hover:bg-zinc-50 dark:hover:bg-zinc-900/40"
                      }`}
                    >
                      <td className="px-1.5 sm:px-2 py-3 text-center text-zinc-400">
                        {isExpanded ? (
                          <ChevronDown className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <ChevronRight className="h-4 w-4" />
                        )}
                      </td>
                      <td className="px-3 sm:px-4 py-3 font-bold text-zinc-900 dark:text-white">
                        <div className="space-y-0.5 min-w-0 max-w-[180px] sm:max-w-none">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="truncate">{c.title}</span>
                            {c.isPrivate && (
                              <span className="rounded bg-amber-100 dark:bg-amber-950 px-1 py-0.2 text-[8px] sm:text-[9px] font-black text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700 shrink-0">
                                PRIVATE
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-1.5 text-[10px] sm:hidden font-normal text-zinc-500 dark:text-zinc-400">
                            <span className="uppercase text-amber-600 dark:text-amber-400 font-bold">{c.category}</span>
                            <span>&bull;</span>
                            <span>{c.difficulty}</span>
                          </div>
                        </div>
                      </td>
                      <td className="hidden sm:table-cell px-4 py-3 text-zinc-600 dark:text-zinc-400 uppercase text-[11px]">
                        {c.category}
                      </td>
                      <td className="hidden sm:table-cell px-4 py-3">
                        <span className="text-zinc-700 dark:text-zinc-300 font-bold text-[11px]">{c.difficulty}</span>
                      </td>
                      <td className="px-3 sm:px-4 py-3 text-right font-bold text-amber-600 dark:text-amber-400 whitespace-nowrap">
                        {c.points} <span className="text-[10px] font-normal">PTS</span>
                      </td>
                      <td className="px-3 sm:px-4 py-3 text-right text-zinc-600 dark:text-zinc-300">
                        {c.solvers}
                      </td>
                      <td
                        className="px-3 sm:px-4 py-3 text-center whitespace-nowrap"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          onClick={() => onTogglePrivate(c.id)}
                          className={`inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded text-[8px] sm:text-[9px] font-bold transition-colors ${
                            c.isPrivate
                              ? "bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-400 border border-amber-300 dark:border-amber-700 hover:bg-amber-200 dark:hover:bg-amber-900"
                              : "bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-700 hover:bg-emerald-200 dark:hover:bg-emerald-900"
                          }`}
                        >
                          {c.isPrivate ? <Lock className="h-2.5 w-2.5" /> : <Unlock className="h-2.5 w-2.5" />}
                          <span className="hidden sm:inline">{c.isPrivate ? "PRIVATE (DRAFT)" : "PUBLIC (LIVE)"}</span>
                          <span className="sm:hidden">{c.isPrivate ? "DRAFT" : "LIVE"}</span>
                        </button>
                      </td>
                      <td
                        className="px-3 sm:px-4 py-3 text-right whitespace-nowrap"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="inline-flex items-center gap-1">
                          <button
                            onClick={() => onEditChallenge(c)}
                            title="Edit Challenge"
                            className="p-1 text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-zinc-800 rounded transition-colors"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => setDeletingChallenge(c)}
                            disabled={c.solvers > 0}
                            title={c.solvers > 0 ? "Soal sudah dikerjakan; sembunyikan untuk menjaga riwayat" : "Hapus soal"}
                            className="p-1 text-zinc-500 dark:text-zinc-400 hover:text-red-600 hover:bg-red-50 dark:hover:text-red-400 dark:hover:bg-red-950 rounded transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>

                    {/* Expandable Challenge Details Row */}
                    {isExpanded && (
                      <tr className="bg-zinc-50/50 dark:bg-zinc-950/50">
                        <td colSpan={8} className="px-4 sm:px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">
                          <div className="ml-2 sm:ml-4 pl-3 sm:pl-4 border-l-2 border-amber-500/50 space-y-3.5">
                            {/* Flag Box */}
                            <div className="p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-1.5">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[10px] font-mono-tech font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 flex items-center gap-1.5">
                                  <Key className="h-3.5 w-3.5" />
                                  <span>SECRET FLAG</span>
                                </span>
                                <button
                                  type="button"
                                  onClick={(e) => handleCopyFlag(c.id, c.flag, e)}
                                  className="inline-flex items-center gap-1 rounded bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 px-2 py-0.5 text-[11px] font-mono-tech text-zinc-700 dark:text-zinc-300 font-bold transition-colors"
                                >
                                  {isCopied ? (
                                    <>
                                      <Check className="h-3 w-3 text-emerald-500" />
                                      <span className="text-emerald-600 dark:text-emerald-400">Copied!</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="h-3 w-3" />
                                      <span>Copy Flag</span>
                                    </>
                                  )}
                                </button>
                              </div>
                              <code className="block text-xs font-mono break-all font-bold text-amber-600 dark:text-amber-400 bg-zinc-50 dark:bg-zinc-950 p-2 rounded border border-zinc-200 dark:border-zinc-800 select-all">
                                {c.flag}
                              </code>
                            </div>

                            {/* Description Box */}
                            {c.description && (
                              <div className="p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-1">
                                <span className="text-[10px] font-mono-tech font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                                  <AlignLeft className="h-3.5 w-3.5" />
                                  <span>DESKRIPSI TANTANGAN</span>
                                </span>
                                <p className="text-xs text-zinc-700 dark:text-zinc-300 font-sans leading-relaxed">
                                  {c.description}
                                </p>
                              </div>
                            )}

                            {/* Attachments Link Box */}
                            {c.attachments && c.attachments.length > 0 && (
                              <div className="p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-2">
                                <span className="text-[10px] font-mono-tech font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400 flex items-center gap-1.5">
                                  <Link2 className="h-3.5 w-3.5" />
                                  <span>LINK LAMPIRAN ({c.attachments.length})</span>
                                </span>
                                <div className="space-y-1.5 font-mono-tech text-xs">
                                  {c.attachments.map((att) => (
                                    <div key={att.id} className="flex items-center gap-2 p-2 rounded bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
                                      <span className="font-bold text-zinc-800 dark:text-zinc-200">{att.filename}</span>
                                      <span className="text-zinc-400">&rarr;</span>
                                      <a
                                        href={att.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={(e) => e.stopPropagation()}
                                        className="text-cyan-600 dark:text-cyan-400 hover:underline truncate max-w-[280px]"
                                      >
                                        {att.url}
                                      </a>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Hints Box */}
                            <div className="p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] font-mono-tech font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                                  <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
                                  <span>PETUNJUK / HINTS ({c.hints?.length || 0})</span>
                                </span>
                              </div>

                              {c.hints && c.hints.length > 0 ? (
                                <div className="space-y-1.5">
                                  {c.hints.map((hint, hIdx) => (
                                    <div
                                      key={hint.id || hIdx}
                                      className="p-2 rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-xs font-mono-tech flex items-start justify-between gap-3"
                                    >
                                      <div className="space-y-0.5 min-w-0 flex-1">
                                        <span className="text-[10px] font-bold text-amber-700 dark:text-amber-400 uppercase block">
                                          HINT #{(hint.position ?? hIdx) + 1}
                                        </span>
                                        <p className="text-zinc-700 dark:text-zinc-300 font-sans leading-relaxed">
                                          {hint.content}
                                        </p>
                                      </div>
                                      <span className="shrink-0 rounded bg-amber-500/15 border border-amber-500/30 text-amber-700 dark:text-amber-400 px-1.5 py-0.5 text-[10px] font-bold">
                                        -{hint.cost} PTS
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <p className="text-xs font-mono-tech text-zinc-400 italic">
                                  Tidak ada petunjuk yang dikonfigurasi untuk soal ini.
                                </p>
                              )}
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </div>
                );
              })}

              {challenges.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center py-12 text-xs font-mono-tech text-zinc-400">
                    Belum ada challenge. Klik &quot;NEW CHALLENGE&quot; di atas untuk membuat soal.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Custom Confirm Delete Modal for Challenge */}
      <ConfirmDeleteModal
        isOpen={Boolean(deletingChallenge)}
        title="KONFIRMASI HAPUS SOAL / CHALLENGE"
        itemType="Soal"
        itemName={deletingChallenge ? `${deletingChallenge.title} (${deletingChallenge.points} PTS)` : ""}
        description="Soal hanya dapat dihapus jika belum memiliki aktivitas peserta. Jika sudah ada aktivitas, sembunyikan soal agar riwayat tetap tersimpan."
        confirmText="Hapus Soal"
        onClose={() => setDeletingChallenge(null)}
        onConfirm={() => {
          if (deletingChallenge) {
            onDeleteChallenge(deletingChallenge.id);
            setDeletingChallenge(null);
          }
        }}
      />
    </>
  );
}

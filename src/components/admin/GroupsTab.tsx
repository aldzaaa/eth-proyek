"use client";

import { useState } from "react";
import { Users, Zap, Edit2, Trash2, ChevronDown, ChevronRight, UserCheck } from "lucide-react";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";
import type { AdminGroup } from "@/lib/types";

interface GroupsTabProps {
  groups: AdminGroup[];
  onEditGroup: (group: AdminGroup) => void;
  onDeleteGroup: (id: string) => void;
  onOpenBatchModal: () => void;
}

export default function GroupsTab({
  groups,
  onEditGroup,
  onDeleteGroup,
  onOpenBatchModal,
}: GroupsTabProps) {
  const [deletingGroup, setDeletingGroup] = useState<AdminGroup | null>(null);
  const [expandedGroupId, setExpandedGroupId] = useState<string | null>(null);

  const totalMembers = groups.reduce((sum, g) => sum + g.membersCount, 0);
  const totalGroupPoints = groups.reduce((sum, g) => sum + g.totalPoints, 0);
  const totalGroupSolves = groups.reduce((sum, g) => sum + g.totalSolves, 0);

  const toggleExpand = (id: string) => {
    setExpandedGroupId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-1 shadow-sm dark:shadow-none transition-colors">
          <span className="text-[10px] font-mono-tech text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
            Total Teams / Groups
          </span>
          <span className="font-mono-tech text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white">
            {groups.length}
          </span>
        </div>
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-1 shadow-sm dark:shadow-none transition-colors">
          <span className="text-[10px] font-mono-tech text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
            Assigned Members
          </span>
          <span className="font-mono-tech text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
            {totalMembers}
          </span>
        </div>
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-1 shadow-sm dark:shadow-none transition-colors">
          <span className="text-[10px] font-mono-tech text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
            Total Team Solves
          </span>
          <span className="font-mono-tech text-2xl sm:text-3xl font-extrabold text-amber-600 dark:text-amber-400">
            {totalGroupSolves}
          </span>
        </div>
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-1 shadow-sm dark:shadow-none transition-colors">
          <span className="text-[10px] font-mono-tech text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
            Accumulated Points
          </span>
          <span className="font-mono-tech text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
            {totalGroupPoints.toLocaleString()}
          </span>
        </div>
      </div>

      <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden shadow-sm dark:shadow-none transition-colors">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 gap-2">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <h2 className="font-mono-tech text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
              GROUPS & TEAMS DIRECTORY ({groups.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onOpenBatchModal}
            className="inline-flex items-center gap-1.5 rounded bg-emerald-500/15 border border-emerald-500/40 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500 hover:text-black px-3 py-1.5 text-xs font-mono-tech font-bold transition-all shadow-sm"
          >
            <Zap className="h-3.5 w-3.5 fill-current" />
            <span>BATCH CREATE TEAM & ACCOUNTS</span>
          </button>
        </div>

        <div className="overflow-x-auto w-full touch-pan-x overscroll-x-contain select-auto">
          <table className="w-full text-left text-xs font-mono-tech min-w-[540px]">
            <thead className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-[10px] text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
              <tr>
                <th className="w-7 sm:w-8 px-1.5 sm:px-2 py-2.5 text-center"></th>
                <th className="px-3 sm:px-4 py-2.5">Team & Code</th>
                <th className="hidden sm:table-cell px-4 py-2.5">Code</th>
                <th className="px-2 sm:px-4 py-2.5 text-center">Members</th>
                <th className="hidden md:table-cell px-4 py-2.5 text-right">Solves</th>
                <th className="px-3 sm:px-4 py-2.5 text-right">Points</th>
                <th className="px-3 sm:px-4 py-2.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {groups.map((g) => {
                const isExpanded = expandedGroupId === g.id;
                return (
                  <div key={g.id} className="contents">
                    <tr
                      onClick={() => toggleExpand(g.id)}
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
                        <div className="space-y-0.5 min-w-0 max-w-[170px] sm:max-w-none">
                          <span className="font-extrabold text-xs sm:text-sm flex items-center gap-1.5 truncate">
                            {g.name}
                          </span>
                          <div className="flex items-center gap-1 text-[10px] text-zinc-500 font-normal">
                            {g.code && <span className="sm:hidden font-mono font-bold text-amber-600 dark:text-amber-400">[{g.code}]</span>}
                            {g.description && (
                              <p className="font-sans line-clamp-1">
                                {g.description}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="hidden sm:table-cell px-4 py-3 text-zinc-600 dark:text-zinc-400">
                        {g.code ? (
                          <span className="rounded bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 text-[10px] font-bold border border-zinc-300 dark:border-zinc-700">
                            {g.code}
                          </span>
                        ) : (
                          <span className="text-zinc-400">-</span>
                        )}
                      </td>
                      <td className="px-2 sm:px-4 py-3 text-center whitespace-nowrap">
                        <span className="rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800 px-1.5 sm:px-2 py-0.5 font-bold text-[10px] sm:text-[11px]">
                          {g.membersCount} mbr
                        </span>
                      </td>
                      <td className="hidden md:table-cell px-4 py-3 text-right font-bold text-zinc-700 dark:text-zinc-300">
                        {g.totalSolves}
                      </td>
                      <td className="px-3 sm:px-4 py-3 text-right font-black text-emerald-600 dark:text-emerald-400 text-xs sm:text-sm whitespace-nowrap">
                        <div className="flex flex-col items-end">
                          <span>{g.totalPoints.toLocaleString()} <span className="text-[10px] font-normal">PTS</span></span>
                          {g.isAutoPoints ? (
                            <span className="text-[8px] sm:text-[9px] font-mono-tech text-zinc-400 dark:text-zinc-500 font-bold uppercase">
                              AUTO
                            </span>
                          ) : (
                            <span className="rounded bg-amber-500/15 border border-amber-500/30 text-amber-700 dark:text-amber-400 px-1 text-[7px] sm:text-[8px] font-bold uppercase">
                              CUSTOM
                            </span>
                          )}
                        </div>
                      </td>
                      <td
                        className="px-3 sm:px-4 py-3 text-right whitespace-nowrap"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="inline-flex items-center gap-1">
                          <button
                            onClick={() => onEditGroup(g)}
                            title="Edit Team & Members"
                            className="p-1 text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 hover:bg-zinc-200 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-zinc-800 rounded transition-colors"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => setDeletingGroup(g)}
                            title="Delete Group"
                            className="p-1 text-zinc-500 dark:text-zinc-400 hover:text-red-600 hover:bg-red-50 dark:text-zinc-400 dark:hover:text-red-400 dark:hover:bg-red-950 rounded transition-colors"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>

                    {/* Indented Member Details Section on Click */}
                    {isExpanded && (
                      <tr className="bg-zinc-50/50 dark:bg-zinc-950/50">
                        <td colSpan={7} className="px-6 py-3 border-b border-zinc-200 dark:border-zinc-800">
                          <div className="ml-4 pl-4 border-l-2 border-emerald-500/50 space-y-2.5">
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-mono-tech font-bold uppercase text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                                <UserCheck className="h-3.5 w-3.5" />
                                <span>DAFTAR ANGGOTA ({g.members?.length || 0})</span>
                              </span>
                              <span className="text-[10px] font-mono-tech text-zinc-500">
                                Klik tombol edit pensil di kanan untuk ubah poin
                              </span>
                            </div>

                            {g.members && g.members.length > 0 ? (
                              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                                {g.members.map((m) => {
                                  const isBanned = m.status === "BANNED";
                                  return (
                                    <div
                                      key={m.id}
                                      className={`p-2.5 rounded-lg border flex items-center justify-between text-xs font-mono-tech shadow-xs ${
                                        isBanned
                                          ? "border-red-300 dark:border-red-900 bg-red-50/40 dark:bg-red-950/20"
                                          : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900"
                                      }`}
                                    >
                                      <div className="min-w-0 pr-2 space-y-0.5">
                                        <div className="flex items-center gap-1.5 flex-wrap">
                                          <span className="font-bold text-zinc-900 dark:text-white truncate">
                                            {m.username}
                                          </span>
                                          {isBanned && (
                                            <span className="rounded bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-400 border border-red-300 dark:border-red-800 px-1 py-0.2 text-[9px] font-bold">
                                              BANNED
                                            </span>
                                          )}
                                        </div>
                                        <span className="text-[10px] text-zinc-500 dark:text-zinc-400 block">
                                          {m.solvesCount} solves {isBanned ? "• poin ditahan" : ""}
                                        </span>
                                      </div>
                                      <span
                                        className={`text-xs font-black shrink-0 ${
                                          isBanned
                                            ? "text-zinc-400 line-through"
                                            : "text-emerald-600 dark:text-emerald-400"
                                        }`}
                                      >
                                        {m.points.toLocaleString()} PTS
                                      </span>
                                    </div>
                                  );
                                })}
                              </div>
                            ) : (
                              <p className="text-xs font-mono-tech text-zinc-500 italic py-1">
                                Belum ada anggota yang terdaftar di tim ini.
                              </p>
                            )}
                          </div>
                        </td>
                      </tr>
                    )}
                  </div>
                );
              })}

              {groups.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-xs font-mono-tech text-zinc-400">
                    Belum ada grup / tim. Klik &quot;Batch Create Team & Accounts&quot; untuk membuat kelompok.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Custom Confirm Delete Modal for Group */}
      <ConfirmDeleteModal
        isOpen={Boolean(deletingGroup)}
        title="KONFIRMASI HAPUS GRUP / TIM"
        itemType="Grup"
        itemName={deletingGroup ? `${deletingGroup.name} (${deletingGroup.membersCount} Anggota)` : ""}
        description={
          deletingGroup && deletingGroup.membersCount > 0
            ? `Peringatan: Tim ini memiliki ${deletingGroup.membersCount} anggota terdaftar. Menghapus tim tidak akan menghapus akun peserta, namun seluruh anggota akan otomatis dilepas menjadi peserta individu (tanpa tim).`
            : "Tim ini tidak memiliki anggota dan dapat dihapus dengan aman."
        }
        confirmText="Hapus Grup"
        onClose={() => setDeletingGroup(null)}
        onConfirm={() => {
          if (deletingGroup) {
            onDeleteGroup(deletingGroup.id);
            setDeletingGroup(null);
          }
        }}
      />
    </>
  );
}

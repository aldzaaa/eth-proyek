"use client";

import { useState } from "react";
import {
  Users,
  CheckCircle2,
  Ban,
  RotateCcw,
  Edit2,
  Trash2,
  Filter,
} from "lucide-react";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";
import type { AdminUser } from "@/lib/types";

interface UsersTabProps {
  usersList: AdminUser[];
  onToggleBan: (id: string) => void;
  onResetProgress: (id: string) => void;
  onDeleteUser: (id: string) => void;
  onEditUser: (user: AdminUser) => void;
}

export default function UsersTab({
  usersList,
  onToggleBan,
  onResetProgress,
  onDeleteUser,
  onEditUser,
}: UsersTabProps) {
  const [deletingUser, setDeletingUser] = useState<AdminUser | null>(null);
  const [selectedGroupFilter, setSelectedGroupFilter] = useState<string>("ALL");
  const activeSolversCount = usersList.filter((u) => u.solvesCount > 0).length;

  const uniqueGroups = Array.from(
    new Set(usersList.map((u) => u.groupName).filter(Boolean) as string[])
  );

  const filteredUsers = usersList.filter((u) => {
    if (selectedGroupFilter === "ALL") return true;
    if (selectedGroupFilter === "INDIVIDUAL") return !u.groupName;
    return u.groupName === selectedGroupFilter;
  });

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-1 shadow-sm dark:shadow-none transition-colors">
          <span className="text-[10px] font-mono-tech text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
            Total Users
          </span>
          <span className="font-mono-tech text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white">{usersList.length}</span>
        </div>
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-1 shadow-sm dark:shadow-none transition-colors">
          <span className="text-[10px] font-mono-tech text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
            Active Solvers
          </span>
          <span className="font-mono-tech text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">{activeSolversCount}</span>
        </div>
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-1 shadow-sm dark:shadow-none transition-colors">
          <span className="text-[10px] font-mono-tech text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
            Admins
          </span>
          <span className="font-mono-tech text-2xl sm:text-3xl font-extrabold text-amber-600 dark:text-amber-400">
            {usersList.filter((u) => u.isAdmin).length}
          </span>
        </div>
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-1 shadow-sm dark:shadow-none transition-colors">
          <span className="text-[10px] font-mono-tech text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
            Banned
          </span>
          <span className="font-mono-tech text-2xl sm:text-3xl font-extrabold text-red-600 dark:text-red-400">
            {usersList.filter((u) => u.status === "BANNED").length}
          </span>
        </div>
      </div>

      <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden shadow-sm dark:shadow-none transition-colors">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 gap-2">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <h2 className="font-mono-tech text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
              PARTICIPANT MANAGEMENT ({filteredUsers.length}/{usersList.length})
            </h2>
          </div>

          <div className="flex items-center gap-2 font-mono-tech text-xs">
            <Filter className="h-3.5 w-3.5 text-zinc-400" />
            <select
              value={selectedGroupFilter}
              onChange={(e) => setSelectedGroupFilter(e.target.value)}
              className="rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1 text-[11px] text-zinc-900 dark:text-white focus:border-amber-500 focus:outline-none"
            >
              <option value="ALL">All Teams ({usersList.length})</option>
              <option value="INDIVIDUAL">Individual Only</option>
              {uniqueGroups.map((gName) => (
                <option key={gName} value={gName}>
                  Team: {gName}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto w-full touch-pan-x overscroll-x-contain select-auto">
          <table className="w-full text-left text-xs font-mono-tech min-w-[520px]">
            <thead className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-[10px] text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
              <tr>
                <th className="px-3 sm:px-4 py-2.5">User & Team</th>
                <th className="hidden sm:table-cell px-4 py-2.5">Team</th>
                <th className="hidden md:table-cell px-4 py-2.5">Role</th>
                <th className="px-3 sm:px-4 py-2.5 text-right">Points</th>
                <th className="px-3 sm:px-4 py-2.5 text-right">Solves</th>
                <th className="px-3 sm:px-4 py-2.5 text-center">Status</th>
                <th className="px-3 sm:px-4 py-2.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {filteredUsers.map((u) => (
                <tr key={u.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors">
                  <td className="px-3 sm:px-4 py-3 font-bold text-zinc-900 dark:text-white">
                    <div className="space-y-0.5 min-w-0 max-w-[160px] sm:max-w-none">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="truncate">{u.username}</span>
                        {u.isAdmin && (
                          <span className="rounded bg-amber-100 dark:bg-amber-950 px-1 py-0.2 text-[8px] sm:text-[9px] font-black text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700 shrink-0">
                            ADM
                          </span>
                        )}
                      </div>
                      <div className="sm:hidden text-[10px] font-normal">
                        {u.groupName ? (
                          <span className="text-emerald-700 dark:text-emerald-400 font-bold">[{u.groupName}]</span>
                        ) : (
                          <span className="text-zinc-400 italic">Individual</span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="hidden sm:table-cell px-4 py-3 text-zinc-600 dark:text-zinc-400">
                    {u.groupName ? (
                      <span className="rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800 px-1.5 py-0.5 text-[10px] font-bold">
                        {u.groupName}
                      </span>
                    ) : (
                      <span className="text-zinc-400 dark:text-zinc-600 text-[10px] italic">Individual</span>
                    )}
                  </td>
                  <td className="hidden md:table-cell px-4 py-3 text-zinc-600 dark:text-zinc-400">
                    {u.isAdmin ? "Administrator" : "Participant"}
                  </td>
                  <td className="px-3 sm:px-4 py-3 text-right font-bold text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                    {u.points.toLocaleString()} <span className="text-[10px] font-normal">PTS</span>
                  </td>
                  <td className="px-3 sm:px-4 py-3 text-right text-zinc-600 dark:text-zinc-300">
                    {u.solvesCount}
                  </td>
                  <td className="px-3 sm:px-4 py-3 text-center whitespace-nowrap">
                    <button
                      onClick={() => onToggleBan(u.id)}
                      className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[8px] sm:text-[9px] font-bold ${
                        u.status === "ACTIVE"
                          ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-700"
                          : "bg-red-100 dark:bg-red-950 text-red-800 dark:text-red-400 border border-red-300 dark:border-red-700"
                      }`}
                    >
                      {u.status === "ACTIVE" ? <CheckCircle2 className="h-2.5 w-2.5" /> : <Ban className="h-2.5 w-2.5" />}
                      <span>{u.status}</span>
                    </button>
                  </td>
                  <td className="px-3 sm:px-4 py-3 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1">
                      <button
                        onClick={() => onResetProgress(u.id)}
                        title="Reset Score & Solves"
                        className="p-1 text-zinc-500 dark:text-zinc-400 hover:text-amber-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-amber-400 dark:hover:bg-zinc-800 rounded transition-colors"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => onEditUser(u)}
                        title="Edit User & Points"
                        className="p-1 text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-zinc-800 rounded transition-colors"
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => setDeletingUser(u)}
                        title="Delete User"
                        className="p-1 text-zinc-500 dark:text-zinc-400 hover:text-red-600 hover:bg-red-50 dark:text-zinc-400 dark:hover:text-red-400 dark:hover:bg-red-950 rounded transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-xs font-mono-tech text-zinc-400">
                    Tidak ada user dalam filter ini.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Custom Confirm Delete Modal for User */}
      <ConfirmDeleteModal
        isOpen={Boolean(deletingUser)}
        title="KONFIRMASI HAPUS PESERTA / USER"
        itemType="Peserta"
        itemName={deletingUser ? `${deletingUser.username} (${deletingUser.points} PTS)` : ""}
        description={
          deletingUser && deletingUser.isAdmin
            ? "PERINGATAN: Akun ini memiliki hak akses Administrator. Menghapusnya akan mencabut seluruh akses admin."
            : deletingUser?.groupName
            ? `User ini terdaftar di tim [${deletingUser.groupName}]. Menghapus user akan otomatis mengurangi poin & jumlah solves tim tersebut.`
            : "Seluruh riwayat submisi, solves, dan unlock hint milik user ini akan ikut dihapus secara permanen."
        }
        confirmText="Hapus User"
        onClose={() => setDeletingUser(null)}
        onConfirm={() => {
          if (deletingUser) {
            onDeleteUser(deletingUser.id);
            setDeletingUser(null);
          }
        }}
      />
    </>
  );
}

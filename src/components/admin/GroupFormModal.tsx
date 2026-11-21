"use client";

import { useState } from "react";
import { X, Users, Award, UserCheck, Plus, AlertTriangle, Undo2, Ban } from "lucide-react";
import type { AdminGroup, AdminUser } from "@/lib/types";

interface GroupFormModalProps {
  isOpen: boolean;
  initialData: AdminGroup | null;
  allUsers?: AdminUser[];
  onClose: () => void;
  onSave: (groupData: {
    id?: string;
    name: string;
    code?: string;
    description?: string;
    customPoints?: number;
    pointsAction?: "auto" | "set_each" | "add_bonus" | "subtract_penalty";
    memberPoints?: Array<{ id: string; points: number }>;
    addedMemberUsernames?: string[];
    removedMemberIds?: string[];
  }) => void;
}

export default function GroupFormModal({
  isOpen,
  initialData,
  allUsers = [],
  onClose,
  onSave,
}: GroupFormModalProps) {
  const [name, setName] = useState(initialData?.name || "");
  const [code, setCode] = useState(initialData?.code || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [customPoints, setCustomPoints] = useState<number | "">("");
  const [pointsAction, setPointsAction] = useState<"auto" | "set_each" | "add_bonus" | "subtract_penalty">("auto");
  const [dirtyMemberIds, setDirtyMemberIds] = useState<Set<string>>(new Set());

  // Local state for members management
  const [memberScores, setMemberScores] = useState<Record<string, number>>(() => {
    const map: Record<string, number> = {};
    if (initialData?.members) {
      initialData.members.forEach((m) => {
        map[m.id] = m.points;
      });
    }
    return map;
  });

  const [removedMemberIds, setRemovedMemberIds] = useState<string[]>([]);
  const [pendingAddedUsers, setPendingAddedUsers] = useState<
    Array<{ id: string; username: string; points: number; solvesCount: number; status: string; fromGroupName?: string | null }>
  >([]);

  // Input for adding by handle/username with suggestions dropdown
  const [inputUsername, setInputUsername] = useState("");
  const [addError, setAddError] = useState("");
  const [isSuggestOpen, setIsSuggestOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  // Transfer confirmation prompt state
  const [transferPrompt, setTransferPrompt] = useState<{
    user: AdminUser;
  } | null>(null);

  if (!isOpen) return null;

  const currentMembers = initialData?.members || [];
  const existingUsernames = new Set([
    ...currentMembers.filter((m) => !removedMemberIds.includes(m.id)).map((m) => m.username.toLowerCase()),
    ...pendingAddedUsers.map((u) => u.username.toLowerCase()),
  ]);

  const candidateSuggestions = inputUsername.trim()
    ? allUsers
        .filter((u) => !u.isAdmin && !existingUsernames.has(u.username.toLowerCase()))
        .filter((u) => u.username.toLowerCase().includes(inputUsername.trim().toLowerCase()))
        .slice(0, 6)
    : [];

  const handleSelectCandidate = (selectedUser: AdminUser) => {
    setIsSuggestOpen(false);
    setAddError("");

    if (selectedUser.groupId && selectedUser.groupId !== initialData?.id) {
      setTransferPrompt({ user: selectedUser });
      return;
    }

    setPendingAddedUsers((prev) => [
      ...prev,
      {
        id: selectedUser.id,
        username: selectedUser.username,
        points: selectedUser.points,
        solvesCount: selectedUser.solvesCount,
        status: selectedUser.status,
        fromGroupName: null,
      },
    ]);
    setMemberScores((prev) => ({ ...prev, [selectedUser.id]: selectedUser.points }));
    setInputUsername("");
  };

  const handleAddUserClick = (e: React.FormEvent) => {
    e.preventDefault();
    setAddError("");
    const trimmed = inputUsername.trim();
    if (!trimmed) return;

    const matchedUser = allUsers.find((u) => u.username.toLowerCase() === trimmed.toLowerCase());

    if (!matchedUser) {
      setAddError(`User "${trimmed}" tidak ditemukan di daftar participants.`);
      return;
    }

    if (matchedUser.isAdmin) {
      setAddError(`Akun "${matchedUser.username}" adalah Administrator dan tidak bisa dimasukkan ke tim.`);
      return;
    }

    if (existingUsernames.has(matchedUser.username.toLowerCase())) {
      setAddError(`User "${matchedUser.username}" sudah berada di tim ini.`);
      return;
    }

    // Check if user is currently in another group
    if (matchedUser.groupId && matchedUser.groupId !== initialData?.id) {
      setTransferPrompt({ user: matchedUser });
      return;
    }

    // Direct add if user has no group
    setPendingAddedUsers((prev) => [
      ...prev,
      {
        id: matchedUser.id,
        username: matchedUser.username,
        points: matchedUser.points,
        solvesCount: matchedUser.solvesCount,
        status: matchedUser.status,
        fromGroupName: null,
      },
    ]);
    setMemberScores((prev) => ({ ...prev, [matchedUser.id]: matchedUser.points }));
    setInputUsername("");
  };

  const handleConfirmTransfer = () => {
    if (!transferPrompt) return;
    const { user } = transferPrompt;

    setPendingAddedUsers((prev) => [
      ...prev,
      {
        id: user.id,
        username: user.username,
        points: user.points,
        solvesCount: user.solvesCount,
        status: user.status,
        fromGroupName: user.groupName || "Tim Lain",
      },
    ]);
    setMemberScores((prev) => ({ ...prev, [user.id]: user.points }));
    setInputUsername("");
    setTransferPrompt(null);
    setAddError("");
  };

  const handleToggleRemoveExisting = (memberId: string) => {
    setRemovedMemberIds((prev) =>
      prev.includes(memberId) ? prev.filter((id) => id !== memberId) : [...prev, memberId]
    );
  };

  const handleRemovePendingAdd = (userId: string) => {
    setPendingAddedUsers((prev) => prev.filter((u) => u.id !== userId));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    // Only send memberPoints for members whose score was explicitly modified in this modal session
    const modifiedMembers = Array.from(dirtyMemberIds)
      .filter((id) => !removedMemberIds.includes(id) && memberScores[id] !== undefined)
      .map((id) => ({ id, points: Number(memberScores[id]) || 0 }));

    onSave({
      id: initialData?.id,
      name: name.trim(),
      code: code.trim() || undefined,
      description: description.trim() || undefined,
      customPoints: typeof customPoints === "number" ? customPoints : undefined,
      pointsAction,
      memberPoints: modifiedMembers.length > 0 ? modifiedMembers : undefined,
      addedMemberUsernames: pendingAddedUsers.map((u) => u.username),
      removedMemberIds: removedMemberIds.length > 0 ? removedMemberIds : undefined,
    });
    onClose();
  };

  // Calculate live member counts
  const totalCount = currentMembers.length - removedMemberIds.length + pendingAddedUsers.length;
  const activeMembersInModal = [
    ...currentMembers.filter((m) => !removedMemberIds.includes(m.id) && m.status === "ACTIVE"),
    ...pendingAddedUsers.filter((u) => u.status === "ACTIVE"),
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-lg my-8 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 sm:p-6 shadow-2xl transition-colors max-h-[90vh] flex flex-col">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-zinc-400 hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 mb-3 shrink-0">
          <Users className="h-4 w-4 text-amber-500" />
          <h3 className="font-mono-tech text-base font-bold text-zinc-950 dark:text-white uppercase tracking-tight">
            {initialData ? "EDIT GROUP / TEAM" : "CREATE NEW GROUP"}
          </h3>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 overflow-y-auto pr-1">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-mono-tech font-bold uppercase text-zinc-600 dark:text-zinc-400 mb-1">
                Team / Group Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Cyber Force Team A"
                className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono-tech text-xs text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono-tech font-bold uppercase text-zinc-600 dark:text-zinc-400 mb-1">
                Code (Optional)
              </label>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="e.g. ALPHA-01"
                className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono-tech text-xs text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:border-amber-500 focus:outline-none uppercase"
              />
            </div>
          </div>

          {/* Member List with Real-Time Add by Username & Remove Actions */}
          {initialData && (
            <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 p-3.5 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono-tech font-bold text-zinc-900 dark:text-white">
                <span className="flex items-center gap-1.5">
                  <UserCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>DAFTAR ANGGOTA TIM</span>
                </span>
                <span className="rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 text-[10px] font-bold border border-emerald-500/30">
                  {totalCount} total • {activeMembersInModal.length} aktif
                </span>
              </div>

              {/* Add Member by Username Quick Bar with Autocomplete Suggestions Dropdown */}
              <div className="space-y-1.5 relative">
                <div className="flex gap-1.5">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      value={inputUsername}
                      onFocus={() => setIsSuggestOpen(true)}
                      onChange={(e) => {
                        setInputUsername(e.target.value);
                        setIsSuggestOpen(true);
                        setHighlightedIndex(-1);
                        if (addError) setAddError("");
                      }}
                      onKeyDown={(e) => {
                        if (candidateSuggestions.length > 0 && isSuggestOpen) {
                          if (e.key === "ArrowDown") {
                            e.preventDefault();
                            setHighlightedIndex((prev) => (prev < candidateSuggestions.length - 1 ? prev + 1 : 0));
                          } else if (e.key === "ArrowUp") {
                            e.preventDefault();
                            setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : candidateSuggestions.length - 1));
                          } else if (e.key === "Enter" && highlightedIndex >= 0) {
                            e.preventDefault();
                            handleSelectCandidate(candidateSuggestions[highlightedIndex]);
                          } else if (e.key === "Escape") {
                            setIsSuggestOpen(false);
                          }
                        }
                      }}
                      placeholder="Ketik handle / username peserta..."
                      className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 font-mono-tech text-xs text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:border-emerald-500 focus:outline-none"
                    />

                    {/* Autocomplete Dropdown List */}
                    {isSuggestOpen && candidateSuggestions.length > 0 && (
                      <div className="absolute left-0 right-0 top-full mt-1 z-30 max-h-44 overflow-y-auto rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xl py-1 font-mono-tech text-xs animate-in fade-in">
                        {candidateSuggestions.map((candidate, idx) => (
                          <button
                            key={candidate.id}
                            type="button"
                            onClick={() => handleSelectCandidate(candidate)}
                            onMouseEnter={() => setHighlightedIndex(idx)}
                            className={`w-full text-left px-3 py-1.5 flex items-center justify-between transition-colors ${
                              highlightedIndex === idx
                                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 font-bold"
                                : "hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200"
                            }`}
                          >
                            <div className="flex items-center gap-1.5 truncate">
                              <span className="truncate">{candidate.username}</span>
                              {candidate.status === "BANNED" && (
                                <span className="rounded bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-400 px-1 text-[9px] font-bold">
                                  BANNED
                                </span>
                              )}
                            </div>
                            <span className="text-[10px] text-zinc-500 shrink-0 ml-2">
                              {candidate.groupName ? `[${candidate.groupName}]` : "Tanpa Tim"}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleAddUserClick}
                    className="inline-flex items-center gap-1 rounded bg-emerald-500 hover:bg-emerald-400 text-black px-3 py-1.5 text-xs font-mono-tech font-bold transition-colors shrink-0"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Tambah</span>
                  </button>
                </div>
                {addError && (
                  <p className="text-[11px] font-mono-tech text-red-600 dark:text-red-400">{addError}</p>
                )}
              </div>

              {/* Transfer Confirmation Box */}
              {transferPrompt && (
                <div className="p-3 rounded-lg border border-amber-500/40 bg-amber-500/10 space-y-2 animate-in fade-in">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                    <div className="space-y-1 text-xs font-mono-tech">
                      <p className="font-bold text-zinc-900 dark:text-white">
                        Konfirmasi Pemindahan Tim ({transferPrompt.user.username})
                      </p>
                      <p className="text-zinc-600 dark:text-zinc-300 text-[11px] font-sans leading-relaxed">
                        User <strong>{transferPrompt.user.username}</strong> saat ini berada di tim{" "}
                        <span className="font-bold text-amber-700 dark:text-amber-400">
                          [{transferPrompt.user.groupName || "Tim Lain"}]
                        </span>
                        .
                      </p>
                      <p className="text-[11px] font-sans leading-relaxed text-zinc-600 dark:text-zinc-300">
                        {transferPrompt.user.status === "BANNED" ? (
                          <span className="text-red-600 dark:text-red-400 font-bold">
                            User berstatus BANNED. Poin tersimpan ({transferPrompt.user.points} PTS) tidak akan dihitung
                            ke tim ini sampai status user aktif kembali (ACTIVE).
                          </span>
                        ) : (
                          <span>
                            Poin user (<strong>{transferPrompt.user.points} PTS</strong> • {transferPrompt.user.solvesCount} solves)
                            akan <strong>otomatis keluar dari tim lama</strong> dan <strong>ditambahkan ke tim ini</strong>.
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 pt-1 font-mono-tech text-[11px]">
                    <button
                      type="button"
                      onClick={() => setTransferPrompt(null)}
                      className="px-2.5 py-1 rounded text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
                    >
                      Batal
                    </button>
                    <button
                      type="button"
                      onClick={handleConfirmTransfer}
                      className="px-3 py-1 rounded bg-amber-500 hover:bg-amber-400 text-black font-bold"
                    >
                      Ya, Pindahkan ke Tim Ini
                    </button>
                  </div>
                </div>
              )}

              {/* Members List Container */}
              <div className="max-h-52 overflow-y-auto space-y-1.5 ml-2 pl-2.5 border-l-2 border-emerald-500/40">
                {/* Existing Members */}
                {currentMembers.map((m) => {
                  const isRemoved = removedMemberIds.includes(m.id);
                  const isBanned = m.status === "BANNED";

                  return (
                    <div
                      key={m.id}
                      className={`flex items-center justify-between p-2 rounded border text-xs font-mono-tech transition-colors ${
                        isRemoved
                          ? "border-red-300 dark:border-red-900 bg-red-50/40 dark:bg-red-950/20 opacity-60"
                          : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950"
                      }`}
                    >
                      <div className="min-w-0 pr-2 space-y-0.5">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`font-bold truncate ${
                              isRemoved ? "line-through text-zinc-400" : "text-zinc-900 dark:text-white"
                            }`}
                          >
                            {m.username}
                          </span>
                          {isBanned && (
                            <span className="inline-flex items-center gap-0.5 rounded bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-400 border border-red-300 dark:border-red-800 px-1 py-0.2 text-[9px] font-bold">
                              <Ban className="h-2.5 w-2.5" /> BANNED
                            </span>
                          )}
                          {isRemoved && (
                            <span className="text-[10px] text-red-600 dark:text-red-400 font-bold">
                              (akan dikeluarkan)
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] text-zinc-500 dark:text-zinc-400 block">
                          {m.solvesCount} solves {isBanned && !isRemoved ? "• poin ditahan" : ""}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <div className="flex items-center gap-1">
                          <input
                            type="number"
                            min={0}
                            disabled={isRemoved}
                            value={memberScores[m.id] !== undefined ? memberScores[m.id] : m.points}
                            onChange={(e) => {
                              const val = Math.max(0, Number(e.target.value) || 0);
                              setMemberScores({
                                ...memberScores,
                                [m.id]: val,
                              });
                              setDirtyMemberIds((prev) => new Set(prev).add(m.id));
                            }}
                            className={`w-16 rounded border px-1.5 py-0.5 text-xs text-right font-bold transition-colors ${
                              isRemoved
                                ? "border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-400 cursor-not-allowed"
                                : "border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-emerald-600 dark:text-emerald-400"
                            }`}
                          />
                          <span className="text-[10px] text-zinc-400">PTS</span>
                        </div>

                        {isRemoved ? (
                          <button
                            type="button"
                            onClick={() => handleToggleRemoveExisting(m.id)}
                            title="Batalkan pengeluaran"
                            className="p-1 rounded text-zinc-500 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                          >
                            <Undo2 className="h-3.5 w-3.5" />
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleToggleRemoveExisting(m.id)}
                            title={`Keluarkan ${m.username} dari tim`}
                            className="p-1 rounded text-zinc-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}

                {/* Pending Added Members */}
                {pendingAddedUsers.map((u) => {
                  const isBanned = u.status === "BANNED";
                  return (
                    <div
                      key={u.id}
                      className="flex items-center justify-between p-2 rounded border border-emerald-400/50 dark:border-emerald-600/50 bg-emerald-50/40 dark:bg-emerald-950/20 text-xs font-mono-tech animate-in fade-in"
                    >
                      <div className="min-w-0 pr-2 space-y-0.5">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-bold text-zinc-900 dark:text-white truncate">{u.username}</span>
                          <span className="rounded bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 px-1 py-0.2 text-[9px] font-bold">
                            {u.fromGroupName ? `pindahan dari ${u.fromGroupName}` : "akan ditambah"}
                          </span>
                          {isBanned && (
                            <span className="inline-flex items-center gap-0.5 rounded bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-400 border border-red-300 dark:border-red-800 px-1 py-0.2 text-[9px] font-bold">
                              <Ban className="h-2.5 w-2.5" /> BANNED
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] text-zinc-500 dark:text-zinc-400 block">
                          {u.solvesCount} solves {isBanned ? "• poin ditahan" : ""}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <div className="flex items-center gap-1">
                          <input
                            type="number"
                            min={0}
                            value={memberScores[u.id] !== undefined ? memberScores[u.id] : u.points}
                            onChange={(e) =>
                              setMemberScores({
                                ...memberScores,
                                [u.id]: Math.max(0, Number(e.target.value) || 0),
                              })
                            }
                            className="w-16 rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-1.5 py-0.5 text-xs text-right font-bold text-emerald-600 dark:text-emerald-400"
                          />
                          <span className="text-[10px] text-zinc-400">PTS</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleRemovePendingAdd(u.id)}
                          title="Batalkan penambahan"
                          className="p-1 rounded text-zinc-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}

                {currentMembers.length === 0 && pendingAddedUsers.length === 0 && (
                  <p className="text-[11px] font-mono-tech text-zinc-400 italic py-1">
                    Belum ada anggota. Ketik username di atas untuk menambahkan peserta ke tim ini.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Custom Group Points Adjustment for Existing Group */}
          {initialData && (
            <div className="p-3.5 rounded-lg border border-amber-500/30 bg-amber-500/5 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-mono-tech font-bold text-amber-700 dark:text-amber-400">
                  <Award className="h-4 w-4" />
                  <span>PENILAIAN POIN GRUP / TIM</span>
                </div>
                <span className="text-[10px] font-mono-tech text-zinc-500 dark:text-zinc-400">
                  Total Saat Ini: <strong className="text-emerald-600 dark:text-emerald-400">{initialData.totalPoints.toLocaleString()} PTS</strong>
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-mono-tech uppercase text-zinc-500 dark:text-zinc-400 mb-0.5">
                    Mode / Aksi Poin Grup
                  </label>
                  <select
                    value={pointsAction}
                    onChange={(e) => {
                      const act = e.target.value as "auto" | "set_each" | "add_bonus" | "subtract_penalty";
                      setPointsAction(act);
                      if (act === "auto") setCustomPoints("");
                    }}
                    className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2.5 py-1.5 text-[11px] font-mono-tech text-zinc-900 dark:text-white focus:border-amber-500 focus:outline-none"
                  >
                    <option value="auto">&#9679; Mode AUTO (Total Skor Member)</option>
                    <option value="add_bonus">+ Tambah Bonus Poin Grup</option>
                    <option value="subtract_penalty">&minus; Kurangi Poin Penalti Grup</option>
                    <option value="set_each">= Set Poin Khusus Grup</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono-tech uppercase text-zinc-500 dark:text-zinc-400 mb-0.5">
                    {pointsAction === "auto" ? "Status Mode" : "Nilai Poin (PTS)"}
                  </label>
                  {pointsAction === "auto" ? (
                    <div className="w-full rounded border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1.5 text-[11px] font-mono-tech text-emerald-700 dark:text-emerald-400 font-bold flex items-center justify-between">
                      <span>OTOMATIS (SUM MEMBER)</span>
                      <span className="text-[10px]">{initialData.totalPoints} PTS</span>
                    </div>
                  ) : (
                    <input
                      type="number"
                      min={0}
                      value={customPoints}
                      onChange={(e) => setCustomPoints(e.target.value === "" ? "" : Math.abs(Number(e.target.value)))}
                      placeholder={pointsAction === "set_each" ? "e.g. 500" : "e.g. 50"}
                      className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2.5 py-1.5 text-xs font-mono-tech text-amber-600 dark:text-amber-400 font-bold focus:border-amber-500 focus:outline-none"
                    />
                  )}
                </div>
              </div>

              <div className="rounded border border-zinc-200 dark:border-zinc-800/80 bg-zinc-50 dark:bg-zinc-900/60 p-2 text-[10px] font-mono-tech text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {pointsAction === "auto" && (
                  <span>
                    <strong>Mode AUTO:</strong> Poin tim akan otomatis dihitung dari penjumlahan skor seluruh anggota tim aktif. Menambah/mengurangi skor individu anggota akan langsung otomatis merefleksikan total skor tim.
                  </span>
                )}
                {pointsAction === "add_bonus" && (
                  <span>
                    <strong>+ Tambah Bonus:</strong> Menambahkan bonus poin ke total tim ini secara mandiri <em>tanpa merubah skor individu peserta</em>.
                  </span>
                )}
                {pointsAction === "subtract_penalty" && (
                  <span>
                    <strong>&minus; Kurangi Penalti:</strong> Mengurangi poin total tim ini <em>tanpa memotong atau menghapus skor individu peserta</em>.
                  </span>
                )}
                {pointsAction === "set_each" && (
                  <span>
                    <strong>= Set Poin:</strong> Menetapkan skor tim ke angka tertentu <em>tanpa mengubah skor individu peserta</em>.
                  </span>
                )}
              </div>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-mono-tech font-bold uppercase text-zinc-600 dark:text-zinc-400 mb-1">
              Description (Optional)
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief description of this group..."
              className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1.5 font-mono-tech text-xs text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-900 font-mono-tech text-xs shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="rounded px-3 py-1.5 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded bg-amber-500 px-4 py-1.5 font-bold text-black hover:bg-amber-400"
            >
              {initialData ? "Save Changes" : "Create Group"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

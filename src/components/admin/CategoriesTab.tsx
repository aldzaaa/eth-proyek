"use client";

import { useState } from "react";
import { Tags, Edit2, Trash2, ShieldAlert, Plus } from "lucide-react";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";
import type { AdminCategory } from "@/lib/types";

interface CategoriesTabProps {
  categories: AdminCategory[];
  onRefresh: () => void;
}

export default function CategoriesTab({ categories, onRefresh }: CategoriesTabProps) {
  const [newCatName, setNewCatName] = useState("");
  const [newCatId, setNewCatId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Edit State
  const [editingCategory, setEditingCategory] = useState<AdminCategory | null>(null);
  const [editName, setEditName] = useState("");
  const [isSavingEdit, setIsSavingEdit] = useState(false);

  // Delete State
  const [deletingCategory, setDeletingCategory] = useState<AdminCategory | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;

    setIsSubmitting(true);
    setErrorMsg("");
    setSuccessMsg("");
    setDeleteError("");

    try {
      const res = await fetch("/api/admin/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newCatName.trim(),
          id: newCatId.trim() || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Gagal membuat kategori.");
        setIsSubmitting(false);
        return;
      }

      setSuccessMsg(`Kategori "${data.category.name}" berhasil ditambahkan.`);
      setNewCatName("");
      setNewCatId("");
      setIsSubmitting(false);
      onRefresh();
    } catch {
      setErrorMsg("Network error saat menambahkan kategori.");
      setIsSubmitting(false);
    }
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCategory || !editName.trim()) return;

    setIsSavingEdit(true);
    setErrorMsg("");
    setDeleteError("");

    try {
      const res = await fetch("/api/admin/categories", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingCategory.id,
          name: editName.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Gagal memperbarui kategori.");
        setIsSavingEdit(false);
        return;
      }

      setEditingCategory(null);
      setIsSavingEdit(false);
      onRefresh();
    } catch {
      setErrorMsg("Network error saat menyimpan perubahan kategori.");
      setIsSavingEdit(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingCategory) return;
    setDeleteError("");
    setErrorMsg("");
    setSuccessMsg("");
    setIsDeleting(true);

    try {
      const res = await fetch(`/api/admin/categories?id=${encodeURIComponent(deletingCategory.id)}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (!res.ok) {
        setDeleteError(data.error || "Gagal menghapus kategori.");
        setDeletingCategory(null);
        setIsDeleting(false);
        return;
      }

      setDeletingCategory(null);
      setIsDeleting(false);
      onRefresh();
    } catch {
      setDeleteError("Network error saat menghapus kategori.");
      setDeletingCategory(null);
      setIsDeleting(false);
    }
  };

  const totalChallenges = categories.reduce((sum, c) => sum + (c.challengesCount || 0), 0);

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-1 shadow-sm dark:shadow-none transition-colors">
          <span className="text-[10px] font-mono-tech text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
            Total Categories
          </span>
          <span className="font-mono-tech text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white">
            {categories.length}
          </span>
        </div>
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-1 shadow-sm dark:shadow-none transition-colors">
          <span className="text-[10px] font-mono-tech text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
            Assigned Challenges
          </span>
          <span className="font-mono-tech text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
            {totalChallenges}
          </span>
        </div>
        <div className="col-span-2 md:col-span-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-1 shadow-sm dark:shadow-none transition-colors">
          <span className="text-[10px] font-mono-tech text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
            Status Kategori
          </span>
          <span className="font-mono-tech text-sm font-bold text-zinc-700 dark:text-zinc-300 block pt-1">
            {categories.filter((c) => (c.challengesCount || 0) > 0).length} Aktif Dipakai
          </span>
        </div>
      </div>

      {deleteError && (
        <div className="p-3 rounded-lg border border-red-500/40 bg-red-500/10 flex items-start gap-2.5 text-xs font-mono-tech text-red-600 dark:text-red-400 animate-in fade-in">
          <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="font-bold block">PENGHAPUSAN KATEGORI DIBLOKIR:</span>
            <span>{deleteError}</span>
          </div>
        </div>
      )}

      {/* Quick Add Category Card */}
      <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-3 shadow-sm dark:shadow-none transition-colors">
        <div className="flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-2">
          <Plus className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <h3 className="font-mono-tech text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
            TAMBAH KATEGORI BARU
          </h3>
        </div>

        <form onSubmit={handleCreate} className="space-y-2">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
            <div className="sm:col-span-6">
              <label className="block text-[10px] font-mono-tech font-bold uppercase text-zinc-500 dark:text-zinc-400 mb-1">
                Nama Kategori
              </label>
              <input
                type="text"
                required
                value={newCatName}
                onChange={(e) => {
                  setNewCatName(e.target.value);
                  if (!newCatId || newCatId === newCatName.toLowerCase().replace(/[^a-z0-9]/g, "_").slice(0, 16)) {
                    setNewCatId(e.target.value.toLowerCase().replace(/[^a-z0-9]/g, "_").slice(0, 16));
                  }
                }}
                placeholder="e.g. Cloud Security, IoT, Pwn"
                className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono-tech text-xs text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-4">
              <label className="block text-[10px] font-mono-tech font-bold uppercase text-zinc-500 dark:text-zinc-400 mb-1">
                ID / Slug (Opsional)
              </label>
              <input
                type="text"
                value={newCatId}
                onChange={(e) => setNewCatId(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, ""))}
                placeholder="e.g. cloud_sec"
                className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono-tech text-xs text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2 flex items-end">
              <button
                type="submit"
                disabled={isSubmitting || !newCatName.trim()}
                className="w-full rounded bg-emerald-500 hover:bg-emerald-400 text-black py-1.5 text-xs font-mono-tech font-bold transition-colors disabled:opacity-50 flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{isSubmitting ? "Menyimpan..." : "Tambah"}</span>
              </button>
            </div>
          </div>

          {errorMsg && <p className="text-[11px] font-mono-tech text-red-600 dark:text-red-400">{errorMsg}</p>}
          {successMsg && <p className="text-[11px] font-mono-tech text-emerald-600 dark:text-emerald-400">{successMsg}</p>}
        </form>
      </div>

      {/* Categories Table Directory */}
      <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden shadow-sm dark:shadow-none transition-colors">
        <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <Tags className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <h2 className="font-mono-tech text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
              DAFTAR KATEGORI ({categories.length})
            </h2>
          </div>
        </div>

        <div className="overflow-x-auto w-full touch-pan-x overscroll-x-contain select-auto">
          <table className="w-full text-left text-xs font-mono-tech min-w-[460px]">
            <thead className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-[10px] text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
              <tr>
                <th className="px-3 sm:px-4 py-2.5">Kategori & Slug</th>
                <th className="hidden sm:table-cell px-4 py-2.5">ID / Slug</th>
                <th className="px-2 sm:px-4 py-2.5 text-center">Dipakai Soal</th>
                <th className="px-3 sm:px-4 py-2.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors">
                  <td className="px-3 sm:px-4 py-3 font-bold text-zinc-900 dark:text-white">
                    <div className="space-y-0.5 min-w-0 max-w-[160px] sm:max-w-none">
                      <div className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-zinc-400 dark:bg-zinc-600 shrink-0" />
                        <span className="truncate">{cat.name}</span>
                      </div>
                      <div className="sm:hidden pl-3 text-[10px] font-mono text-zinc-500 font-normal">
                        [{cat.id}]
                      </div>
                    </div>
                  </td>
                  <td className="hidden sm:table-cell px-4 py-3 text-zinc-500 dark:text-zinc-400 font-mono">
                    <span className="rounded bg-zinc-100 dark:bg-zinc-900 px-1.5 py-0.5 text-[11px] border border-zinc-200 dark:border-zinc-800">
                      {cat.id}
                    </span>
                  </td>
                  <td className="px-2 sm:px-4 py-3 text-center whitespace-nowrap">
                    <span
                      className={`rounded-full px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-bold border ${
                        (cat.challengesCount || 0) > 0
                          ? "bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800"
                          : "bg-zinc-100 dark:bg-zinc-900 text-zinc-500 border-zinc-200 dark:border-zinc-800"
                      }`}
                    >
                      {cat.challengesCount || 0} Soal
                    </span>
                  </td>
                  <td className="px-3 sm:px-4 py-3 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1">
                      <button
                        onClick={() => {
                          setEditingCategory(cat);
                          setEditName(cat.name);
                        }}
                        title="Edit Nama Kategori"
                        className="p-1 text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-zinc-800 rounded transition-colors"
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          setDeleteError("");
                          setDeletingCategory(cat);
                        }}
                        title="Hapus Kategori"
                        className="p-1 text-zinc-500 dark:text-zinc-400 hover:text-red-600 hover:bg-red-50 dark:text-zinc-400 dark:hover:text-red-400 dark:hover:bg-red-950 rounded transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {categories.length === 0 && (
                <tr>
                  <td colSpan={4} className="text-center py-10 text-xs font-mono-tech text-zinc-400">
                    Belum ada kategori. Gunakan form di atas untuk menambahkan kategori.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Category Modal */}
      {editingCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 shadow-2xl space-y-4 animate-in fade-in">
            <h3 className="font-mono-tech text-sm font-bold text-zinc-950 dark:text-white uppercase tracking-tight flex items-center gap-2">
              <Edit2 className="h-4 w-4 text-amber-500" />
              <span>EDIT NAMA KATEGORI</span>
            </h3>

            <form onSubmit={handleSaveEdit} className="space-y-3 font-mono-tech text-xs">
              <div>
                <label className="block text-[10px] uppercase text-zinc-500 mb-1 font-bold">Category ID / Slug</label>
                <input
                  type="text"
                  disabled
                  value={editingCategory.id}
                  className="w-full rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-2.5 py-1.5 text-zinc-500 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase text-zinc-600 dark:text-zinc-400 mb-1 font-bold">
                  Nama Kategori Baru
                </label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2.5 py-1.5 text-zinc-900 dark:text-white focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-900">
                <button
                  type="button"
                  onClick={() => setEditingCategory(null)}
                  className="rounded px-3 py-1.5 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingEdit || !editName.trim()}
                  className="rounded bg-amber-500 px-4 py-1.5 font-bold text-black hover:bg-amber-400 disabled:opacity-50"
                >
                  {isSavingEdit ? "Menyimpan..." : "Simpan Perubahan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Custom Dark Confirm Delete Modal */}
      <ConfirmDeleteModal
        isOpen={Boolean(deletingCategory)}
        title="KONFIRMASI HAPUS KATEGORI"
        itemType="Kategori"
        itemName={deletingCategory?.name || ""}
        description={
          (deletingCategory?.challengesCount || 0) > 0
            ? `Peringatan: Kategori ini masih memiliki ${deletingCategory?.challengesCount} challenge terkait. Penghapusan akan ditolak server jika masih ada soal di dalamnya.`
            : "Kategori ini belum memiliki challenge terkait dan dapat dihapus dengan aman."
        }
        confirmText="Hapus Kategori"
        isLoading={isDeleting}
        onClose={() => {
          if (!isDeleting) setDeletingCategory(null);
        }}
        onConfirm={handleConfirmDelete}
      />
    </>
  );
}

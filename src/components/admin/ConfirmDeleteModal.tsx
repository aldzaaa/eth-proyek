"use client";

import { X, AlertTriangle, Trash2 } from "lucide-react";

interface ConfirmDeleteModalProps {
  isOpen: boolean;
  title: string;
  itemName: string;
  itemType?: string;
  description?: string;
  confirmText?: string;
  isLoading?: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function ConfirmDeleteModal({
  isOpen,
  title,
  itemName,
  itemType,
  description,
  confirmText = "Ya, Hapus Permanen",
  isLoading = false,
  onClose,
  onConfirm,
}: ConfirmDeleteModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="relative w-full max-w-md rounded-xl border border-red-500/30 bg-white dark:bg-zinc-950 p-5 sm:p-6 shadow-2xl space-y-4">
        <button
          type="button"
          onClick={onClose}
          disabled={isLoading}
          className="absolute right-4 top-4 text-zinc-400 hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-white transition-colors disabled:opacity-50"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-2.5 text-red-600 dark:text-red-400 shrink-0 mt-0.5">
            <AlertTriangle className="h-5 w-5" />
          </div>

          <div className="space-y-1.5 min-w-0 pr-4">
            <h3 className="font-mono-tech text-sm font-bold text-zinc-950 dark:text-white uppercase tracking-tight">
              {title}
            </h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Apakah Anda yakin ingin menghapus {itemType ? itemType.toLowerCase() + " " : ""}
              <strong className="text-zinc-900 dark:text-white font-bold break-words">{itemName}</strong>?
            </p>
          </div>
        </div>

        {description && (
          <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-3 text-[11px] font-mono-tech text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {description}
          </div>
        )}

        <div className="flex items-center justify-end gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className="rounded px-3.5 py-1.5 text-xs font-mono-tech font-bold text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors disabled:opacity-50"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isLoading}
            className="inline-flex items-center gap-1.5 rounded bg-red-600 hover:bg-red-500 text-white px-4 py-1.5 text-xs font-mono-tech font-bold transition-colors shadow-sm disabled:opacity-50"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>{isLoading ? "Menghapus..." : confirmText}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

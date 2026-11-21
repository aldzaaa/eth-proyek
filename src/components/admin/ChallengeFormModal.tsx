"use client";

import { useEffect, useState } from "react";
import { X, Lock, Unlock, Lightbulb, Plus, Trash2, Link2 } from "lucide-react";
import type { AdminChallenge, AdminChallengeHint, AdminChallengeAttachment, AdminCategory } from "@/lib/types";

export default function ChallengeFormModal({
  isOpen,
  initialData,
  categories = [],
  flagPrefix = "ETH0{",
  onClose,
  onSave,
}: {
  isOpen: boolean;
  initialData: AdminChallenge | null;
  categories?: AdminCategory[];
  flagPrefix?: string;
  onClose: () => void;
  onSave: (challenge: AdminChallenge) => Promise<string | null>;
}) {
  const defaultCategory = initialData?.category || categories[0]?.id || "web";
  const [title, setTitle] = useState(initialData?.title || "");
  const [category, setCategory] = useState(defaultCategory);
  const [points, setPoints] = useState(initialData?.points || 100);
  const [flag, setFlag] = useState(initialData?.flag || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [difficulty, setDifficulty] = useState<AdminChallenge["difficulty"]>(initialData?.difficulty || "Easy");
  const [isPrivate, setIsPrivate] = useState<boolean>(initialData?.isPrivate ?? true);
  const [hints, setHints] = useState<AdminChallengeHint[]>(initialData?.hints || []);
  const [attachments, setAttachments] = useState<AdminChallengeAttachment[]>(initialData?.attachments || []);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    return () => previousFocus?.focus();
  }, [isOpen]);

  if (!isOpen) return null;

  const handleAddAttachment = () => {
    setAttachments((prev) => [
      ...prev,
      {
        id: `temp_att_${Date.now()}_${prev.length}`,
        filename: "",
        url: "",
      },
    ]);
  };

  const handleUpdateAttachment = (index: number, field: "filename" | "url", value: string) => {
    setAttachments((prev) =>
      prev.map((a, i) => (i === index ? { ...a, [field]: value } : a))
    );
  };

  const handleRemoveAttachment = (index: number) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  };

  const handleAddHint = () => {
    setHints((prev) => [
      ...prev,
      {
        id: `temp_hint_${Date.now()}_${prev.length}`,
        cost: Math.min(25, points),
        content: "",
        position: prev.length,
      },
    ]);
  };

  const handleUpdateHint = (index: number, field: "content" | "cost", value: string | number) => {
    setHints((prev) =>
      prev.map((h, i) => (i === index ? { ...h, [field]: value } : h))
    );
  };

  const handleRemoveHint = (index: number) => {
    setHints((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !flag.trim() || saving) return;

    // Filter out empty hints & sanitize cost
    const cleanedHints = hints
      .filter((h) => h.content.trim() !== "")
      .map((h, idx) => ({
        id: h.id?.startsWith("temp_hint_") ? undefined : h.id,
        cost: Math.max(0, Math.min(Number(h.cost) || 0, Number(points))),
        content: h.content.trim(),
        position: idx,
      }));

    // Filter out empty attachments
    const cleanedAttachments = attachments
      .filter((a) => a.filename.trim() !== "" && a.url.trim() !== "")
      .map((a) => ({
        id: a.id?.startsWith("temp_att_") ? undefined : a.id,
        filename: a.filename.trim(),
        url: a.url.trim(),
      }));

    setSaving(true);
    setSaveError("");
    const error = await onSave({
      id: initialData?.id || `chal_${Date.now()}`,
      title: title.trim(),
      category,
      points: Number(points),
      flag: flag.trim(),
      description: description.trim(),
      solvers: initialData?.solvers || 0,
      isPrivate,
      difficulty,
      hints: cleanedHints,
      attachments: cleanedAttachments,
    });
    setSaving(false);
    if (error) setSaveError(error);
    else onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="challenge-dialog-title"
        onKeyDown={(event) => {
          if (event.key === "Escape" && !saving) onClose();
          if (event.key !== "Tab") return;
          const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled)'));
          if (event.shiftKey && document.activeElement === controls[0]) {
            controls.at(-1)?.focus();
            event.preventDefault();
          } else if (!event.shiftKey && document.activeElement === controls.at(-1)) {
            controls[0]?.focus();
            event.preventDefault();
          }
        }}
        className="relative w-full max-w-xl my-8 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 sm:p-6 shadow-2xl transition-colors max-h-[90vh] flex flex-col"
      >
        <button
          onClick={onClose}
          disabled={saving}
          aria-label="Tutup formulir soal"
          className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <h3 id="challenge-dialog-title" className="font-mono-tech text-base font-bold text-zinc-950 dark:text-white mb-4 shrink-0">
          {initialData ? "EDIT CHALLENGE" : "NEW CHALLENGE"}
        </h3>

        <form onSubmit={handleSubmit} aria-busy={saving} className="space-y-4 overflow-y-auto pr-1">
          <div>
            <label htmlFor="challenge-title" className="block text-[11px] font-mono-tech font-bold uppercase text-zinc-600 dark:text-zinc-400 mb-1">
              Title
            </label>
            <input
              id="challenge-title"
              type="text"
              autoFocus
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Cookie Monster"
              className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono-tech text-xs text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div>
              <label htmlFor="challenge-category" className="block text-[11px] font-mono-tech font-bold uppercase text-zinc-600 dark:text-zinc-400 mb-1">
                Category
              </label>
              <select
                id="challenge-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono-tech text-xs text-zinc-900 dark:text-white focus:border-amber-500 focus:outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name} ({cat.id})
                  </option>
                ))}
                {categories.length === 0 && (
                  <option value={category}>{category}</option>
                )}
              </select>
            </div>

            <div>
              <label htmlFor="challenge-difficulty" className="block text-[11px] font-mono-tech font-bold uppercase text-zinc-600 dark:text-zinc-400 mb-1">
                Difficulty
              </label>
              <select
                id="challenge-difficulty"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as AdminChallenge["difficulty"])}
                className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono-tech text-xs text-zinc-900 dark:text-white focus:border-amber-500 focus:outline-none"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
                <option value="Expert">Expert</option>
              </select>
            </div>

            <div>
              <label htmlFor="challenge-points" className="block text-[11px] font-mono-tech font-bold uppercase text-zinc-600 dark:text-zinc-400 mb-1">
                Points
              </label>
              <input
                id="challenge-points"
                type="number"
                required
                min={1}
                value={points}
                onChange={(e) => setPoints(Number(e.target.value))}
                className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono-tech text-xs text-zinc-900 dark:text-white focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="challenge-flag" className="block text-[11px] font-mono-tech font-bold uppercase text-zinc-600 dark:text-zinc-400 mb-1">
              Secret Flag
            </label>
            <input
              id="challenge-flag"
              type="text"
              required
              value={flag}
              onChange={(e) => setFlag(e.target.value)}
              placeholder={`${flagPrefix}...}`}
              className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono-tech text-xs text-emerald-700 dark:text-emerald-400 placeholder-zinc-400 dark:placeholder-zinc-600 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="challenge-description" className="block text-[11px] font-mono-tech font-bold uppercase text-zinc-600 dark:text-zinc-400 mb-1">
              Description (Markdown)
            </label>
            <textarea
              id="challenge-description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Challenge description and instructions..."
              className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono-tech text-xs text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:border-amber-500 focus:outline-none"
            />
          </div>

          {/* Dynamic Challenge Link Attachments Section */}
          <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 p-3.5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-mono-tech font-bold text-zinc-900 dark:text-white">
                <Link2 className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                <span>LINK LAMPIRAN / RESOURCE ({attachments.length})</span>
              </div>
              <button
                type="button"
                onClick={handleAddAttachment}
                className="inline-flex items-center gap-1 rounded bg-zinc-200 dark:bg-zinc-800 hover:bg-zinc-300 dark:hover:bg-zinc-700 px-2 py-1 text-[11px] font-mono-tech font-bold text-zinc-900 dark:text-zinc-200 transition-colors"
              >
                <Plus className="h-3 w-3" />
                <span>Add Link</span>
              </button>
            </div>

            {attachments.length === 0 ? (
              <p className="text-[11px] font-mono-tech text-zinc-500 dark:text-zinc-400 py-1 italic">
                Belum ada link lampiran. Klik &quot;Add Link&quot; untuk menyematkan tautan file / web lab pada soal.
              </p>
            ) : (
              <div className="space-y-2.5">
                {attachments.map((att, idx) => (
                  <div
                    key={att.id || `att_${idx}`}
                    className="p-2.5 rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono-tech font-bold text-cyan-700 dark:text-cyan-400 uppercase">
                        LINK #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveAttachment(idx)}
                        className="text-zinc-400 hover:text-red-600 dark:hover:text-red-400 p-1 rounded transition-colors"
                        title="Delete Link"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono-tech">
                      <div>
                        <label htmlFor={`attachment-name-${idx}`} className="block text-[10px] uppercase text-zinc-500 font-bold mb-0.5">
                          Teks Tautan (Wajib)
                        </label>
                        <input
                          id={`attachment-name-${idx}`}
                          type="text"
                          required
                          value={att.filename}
                          onChange={(e) => handleUpdateAttachment(idx, "filename", e.target.value)}
                          placeholder="e.g. Unduh Source Code.zip"
                          className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1 text-xs text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:border-cyan-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor={`attachment-url-${idx}`} className="block text-[10px] uppercase text-zinc-500 font-bold mb-0.5">
                          URL Link Tujuan (https://...)
                        </label>
                        <input
                          id={`attachment-url-${idx}`}
                          type="text"
                          required
                          value={att.url}
                          onChange={(e) => handleUpdateAttachment(idx, "url", e.target.value)}
                          placeholder="https://drive.google.com/..."
                          className="w-full rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1 text-xs text-cyan-600 dark:text-cyan-400 placeholder-zinc-400 dark:placeholder-zinc-600 focus:border-cyan-500 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Dynamic Challenge Hints Section */}
          <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 p-3.5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-mono-tech font-bold text-zinc-900 dark:text-white">
                <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
                <span>CHALLENGE HINTS ({hints.length})</span>
              </div>
              <button
                type="button"
                onClick={handleAddHint}
                className="inline-flex items-center gap-1 rounded bg-zinc-200 dark:bg-zinc-800 hover:bg-zinc-300 dark:hover:bg-zinc-700 px-2 py-1 text-[11px] font-mono-tech font-bold text-zinc-900 dark:text-zinc-200 transition-colors"
              >
                <Plus className="h-3 w-3" />
                <span>Add Hint</span>
              </button>
            </div>

            {hints.length === 0 ? (
              <p className="text-[11px] font-mono-tech text-zinc-500 dark:text-zinc-400 py-1 italic">
                No hints configured. Click &quot;Add Hint&quot; to provide clues with score point penalty.
              </p>
            ) : (
              <div className="space-y-2.5">
                {hints.map((hint, idx) => (
                  <div
                    key={hint.id || `hint_${idx}`}
                    className="p-3 rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono-tech font-bold text-amber-700 dark:text-amber-400 uppercase">
                        HINT #{idx + 1}
                      </span>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1.5 text-[11px] font-mono-tech">
                          <label htmlFor={`hint-cost-${idx}`} className="text-zinc-500 dark:text-zinc-400 text-[10px] uppercase font-bold">Penalty (PTS):</label>
                          <input
                            id={`hint-cost-${idx}`}
                            type="number"
                            min={0}
                            max={points}
                            value={hint.cost}
                            onChange={(e) => handleUpdateHint(idx, "cost", Number(e.target.value))}
                            className="w-16 rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2 py-0.5 text-xs text-amber-600 dark:text-amber-400 font-bold focus:border-amber-500 focus:outline-none text-right"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveHint(idx)}
                          className="text-zinc-400 hover:text-red-600 dark:hover:text-red-400 p-1 rounded"
                          title="Delete Hint"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <textarea
                      aria-label={`Isi hint ${idx + 1}`}
                      rows={2}
                      value={hint.content}
                      onChange={(e) => handleUpdateHint(idx, "content", e.target.value)}
                      placeholder={`Clue content for hint #${idx + 1}...`}
                      className="w-full rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1.5 font-mono-tech text-xs text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="p-3 rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 flex items-center justify-between">
            <div>
              <span className="block text-xs font-mono-tech font-bold text-zinc-900 dark:text-white">Private Challenge</span>
              <span className="text-[10px] font-mono-tech text-zinc-500 dark:text-zinc-400">Private challenges are hidden from participants</span>
            </div>
            <button
              type="button"
              aria-pressed={isPrivate}
              onClick={() => setIsPrivate(!isPrivate)}
              className={`flex items-center gap-1.5 px-3 py-1 rounded font-mono-tech text-xs font-bold transition-colors ${
                isPrivate
                  ? "bg-amber-500 text-black border border-amber-400"
                  : "bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-400 border border-zinc-300 dark:border-zinc-700"
              }`}
            >
              {isPrivate ? <Lock className="h-3 w-3" /> : <Unlock className="h-3 w-3" />}
              <span>{isPrivate ? "PRIVATE" : "PUBLIC"}</span>
            </button>
          </div>

          <div className="flex flex-wrap justify-end gap-2 pt-2 shrink-0">
            {saveError && <p role="alert" className="w-full text-sm text-red-700 dark:text-red-400">{saveError}</p>}
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="rounded px-4 min-h-11 text-xs font-mono-tech text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded bg-emerald-500 px-4 min-h-11 text-xs font-mono-tech font-bold text-black hover:bg-emerald-400 disabled:opacity-50"
            >
              {saving ? "Menyimpan…" : initialData ? "Save Challenge" : "Create Challenge"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

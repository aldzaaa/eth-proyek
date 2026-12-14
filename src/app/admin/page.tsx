"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import AdminSkeleton from "@/components/admin/AdminSkeleton";
import ChallengeFormModal from "@/components/admin/ChallengeFormModal";
import UserFormModal from "@/components/admin/UserFormModal";
import GroupFormModal from "@/components/admin/GroupFormModal";
import GroupBatchModal from "@/components/admin/GroupBatchModal";
import CategoriesTab from "@/components/admin/CategoriesTab";
import ChallengesTab from "@/components/admin/ChallengesTab";
import UsersTab from "@/components/admin/UsersTab";
import GroupsTab from "@/components/admin/GroupsTab";
import LogsTab from "@/components/admin/LogsTab";
import SettingsTab from "@/components/admin/SettingsTab";
import LiveSolveNotifier from "@/components/LiveSolveNotifier";
import type { AdminChallenge, AdminUser, AdminGroup, AdminCategory, SubmissionLog, LogMetrics, AuthUser } from "@/lib/types";
import { EVENT_CONFIG } from "@/lib/mock-data";
import { Lock, Plus, FileText, Users, Sliders, Shield, Zap, Tags, ScrollText } from "lucide-react";

export default function AdminPage() {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"challenges" | "categories" | "users" | "groups" | "logs" | "settings">("challenges");

  const [challenges, setChallenges] = useState<AdminChallenge[]>([]);
  const [categoriesList, setCategoriesList] = useState<AdminCategory[]>([]);
  const [usersList, setUsersList] = useState<AdminUser[]>([]);
  const [groupsList, setGroupsList] = useState<AdminGroup[]>([]);
  const [logs, setLogs] = useState<SubmissionLog[]>([]);
  const [logMetrics, setLogMetrics] = useState<LogMetrics | undefined>(undefined);
  const [totalSubmissions, setTotalSubmissions] = useState<number>(0);
  const [challengeError, setChallengeError] = useState("");

  const [eventTitle, setEventTitle] = useState(EVENT_CONFIG.title);
  const [flagPrefix, setFlagPrefix] = useState(EVENT_CONFIG.flagPrefix);
  const [rateLimitSec, setRateLimitSec] = useState(EVENT_CONFIG.rateLimitSec);
  const [isFrozen, setIsFrozen] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [startTime, setStartTime] = useState(EVENT_CONFIG.startAt);
  const [endTime, setEndTime] = useState(EVENT_CONFIG.endAt);

  const [chalModalOpen, setChalModalOpen] = useState(false);
  const [editingChallenge, setEditingChallenge] = useState<AdminChallenge | null>(null);

  const [userModalOpen, setUserModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<AdminUser | null>(null);

  const [groupModalOpen, setGroupModalOpen] = useState(false);
  const [editingGroup, setEditingGroup] = useState<AdminGroup | null>(null);
  const [batchModalOpen, setBatchModalOpen] = useState(false);

  const fetchAdminData = useCallback(async () => {
    try {
      const [chalRes, catRes, usersRes, groupsRes, logsRes, setRes] = await Promise.all([
        fetch("/api/admin/challenges"),
        fetch("/api/admin/categories"),
        fetch("/api/admin/users"),
        fetch("/api/admin/groups"),
        fetch("/api/admin/logs"),
        fetch("/api/admin/settings"),
      ]);

      if (chalRes.ok) {
        const d = await chalRes.json();
        setChallenges(d.challenges || []);
      }

      if (catRes.ok) {
        const d = await catRes.json();
        setCategoriesList(d.categories || []);
      }

      if (usersRes.ok) {
        const d = await usersRes.json();
        setUsersList(d.users || []);
      }

      if (groupsRes.ok) {
        const d = await groupsRes.json();
        setGroupsList(d.groups || []);
      }

      if (logsRes.ok) {
        const d = await logsRes.json();
        setLogs(d.logs || []);
        if (d.metrics) {
          setLogMetrics(d.metrics);
        }
        if (typeof d.totalSubmissions === "number") {
          setTotalSubmissions(d.totalSubmissions);
        }
      }

      if (setRes.ok) {
        const d = await setRes.json();
        if (d.config) {
          setEventTitle(d.config.title);
          setFlagPrefix(d.config.flagPrefix);
          setRateLimitSec(d.config.rateLimitSec);
          setIsFrozen(d.config.isFrozen);
          setIsPaused(Boolean(d.config.isPaused));
          if (d.config.startAt) setStartTime(d.config.startAt.slice(0, 16));
          if (d.config.endAt) setEndTime(d.config.endAt.slice(0, 16));
        }
      }
    } catch {
      // Keep state
    }
  }, []);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => {
        if (!res.ok) {
          router.push("/arena");
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (data?.user?.isAdmin) {
          setUser(data.user);
          return fetchAdminData();
        } else {
          router.push("/arena");
        }
      })
      .catch(() => {
        router.push("/arena");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [router, fetchAdminData]);

  const fetchLogsOnly = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/logs");
      if (res.ok) {
        const d = await res.json();
        setLogs(d.logs || []);
        if (d.metrics) {
          setLogMetrics(d.metrics);
        }
        if (typeof d.totalSubmissions === "number") {
          setTotalSubmissions(d.totalSubmissions);
        }
      }
    } catch {
      // Silent error catch
    }
  }, []);

  // Silent live SSE listener for automatic audit logs update without disturbing user interactions
  useEffect(() => {
    if (!user?.isAdmin) return;

    let es: EventSource | null = null;
    try {
      es = new EventSource("/api/events/solves");

      const handleLiveEvent = () => {
        void fetchLogsOnly();
      };

      es.addEventListener("solve", handleLiveEvent);
      es.addEventListener("audit", handleLiveEvent);
      es.onmessage = handleLiveEvent;

      es.onerror = () => {
        // SSE will auto retry
      };
    } catch {}

    return () => {
      if (es) {
        es.close();
      }
    };
  }, [user, fetchLogsOnly]);

  // Smart background live polling specifically when the Admin is actively inspecting the Logs tab
  useEffect(() => {
    if (!user?.isAdmin || activeTab !== "logs") return;

    const interval = setInterval(() => {
      void fetchLogsOnly();
    }, 3000);

    return () => clearInterval(interval);
  }, [user, activeTab, fetchLogsOnly]);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      setUser(null);
      router.push("/arena");
    }
  };

  const handleTogglePrivate = async (id: string) => {
    const target = challenges.find((c) => c.id === id);
    if (!target) return;

    setChallengeError("");
    try {
      const res = await fetch("/api/admin/challenges", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, isPrivate: !target.isPrivate }),
      });

      if (res.ok) {
        setChallenges((prev) =>
          prev.map((c) => (c.id === id ? { ...c, isPrivate: !c.isPrivate } : c))
        );
      } else {
        const data = await res.json();
        setChallengeError(data.error || "Status soal gagal diubah.");
      }
    } catch {
      setChallengeError("Koneksi terputus. Status soal belum berubah.");
    }
  };

  const handleDeleteChallenge = async (id: string) => {
    setChallengeError("");
    try {
      const res = await fetch(`/api/admin/challenges?id=${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setChallenges((prev) => prev.filter((c) => c.id !== id));
      } else {
        const data = await res.json();
        setChallengeError(data.error || "Soal gagal dihapus.");
      }
    } catch {
      setChallengeError("Koneksi terputus. Soal belum dihapus.");
    }
  };

  const handleSaveChallenge = async (chal: AdminChallenge) => {
    const isEditing = challenges.some((c) => c.id === chal.id);

    try {
      const res = await fetch("/api/admin/challenges", {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(chal),
      });

      const d = await res.json();
      if (!res.ok || !d.challenge) return d.error || "Soal gagal disimpan. Coba lagi.";
      setChallenges((prev) => isEditing
        ? prev.map((c) => (c.id === chal.id ? d.challenge : c))
        : [d.challenge, ...prev]
      );
      return null;
    } catch {
      return "Koneksi terputus. Periksa jaringan lalu coba lagi.";
    }
  };

  const handleToggleUserBan = async (id: string) => {
    const target = usersList.find((u) => u.id === id);
    if (!target) return;

    const nextStatus = target.status === "ACTIVE" ? "BANNED" : "ACTIVE";

    try {
      const res = await fetch("/api/admin/users", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: nextStatus }),
      });

      if (res.ok) {
        setUsersList((prev) =>
          prev.map((u) => (u.id === id ? { ...u, status: nextStatus } : u))
        );
      }
    } catch {
      // Ignore
    }
  };

  const handleResetUserProgress = async (id: string) => {
    try {
      const res = await fetch("/api/admin/users", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, action: "reset" }),
      });

      if (res.ok) {
        setUsersList((prev) =>
          prev.map((u) => (u.id === id ? { ...u, points: 0, solvesCount: 0 } : u))
        );
      }
    } catch {
      // Ignore
    }
  };

  const handleDeleteUser = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/users?id=${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setUsersList((prev) => prev.filter((u) => u.id !== id));
      }
    } catch {
      // Ignore
    }
  };

  const handleSaveUser = async (userData: AdminUser & { password?: string }) => {
    const isEditing = Boolean(userData.id && usersList.some((u) => u.id === userData.id));

    try {
      const payload = {
        ...userData,
        id: isEditing ? userData.id : undefined,
      };

      const res = await fetch("/api/admin/users", {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        fetchAdminData();
      }
    } catch {
      // Ignore
    }
  };

  const handleSaveGroup = async (groupData: { id?: string; name: string; code?: string; description?: string }) => {
    const isEditing = Boolean(groupData.id);

    try {
      const res = await fetch("/api/admin/groups", {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(groupData),
      });

      if (res.ok) {
        fetchAdminData();
      }
    } catch {
      // Ignore
    }
  };

  const handleDeleteGroup = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/groups?id=${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setGroupsList((prev) => prev.filter((g) => g.id !== id));
        fetchAdminData();
      }
    } catch {
      // Ignore
    }
  };

  const handleUpdateSettings = async (updates: Record<string, unknown>) => {
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });

      if (res.ok) {
        const d = await res.json();
        if (d.config) {
          setEventTitle(d.config.title);
          setFlagPrefix(d.config.flagPrefix);
          setRateLimitSec(d.config.rateLimitSec);
          setIsFrozen(d.config.isFrozen);
        }
      }
    } catch {
      // Ignore
    }
  };

  if (!user && isLoading) return null;
  if (!user) return null;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-100 flex flex-col pb-28 sm:pb-0 transition-colors duration-250">
      <Navbar
        user={user}
        onLoginClick={() => {}}
        onLogoutClick={handleLogout}
      />

      <main className="flex-1 py-6 sm:py-10"><Link className="block mx-auto max-w-7xl px-6 mb-6 text-emerald-600" href="/admin/community">Kelola konten komunitas ↗</Link>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-5">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950 px-2 py-0.5 text-[10px] font-mono-tech text-amber-700 dark:text-amber-400 mb-1.5">
                <Lock className="h-3 w-3" />
                <span className="font-bold uppercase tracking-wider">ADMIN ACCESS</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tighter text-zinc-950 dark:text-white uppercase">
                ADMIN CONSOLE
              </h1>
            </div>

            <div className="flex items-center gap-2">
              {activeTab === "challenges" && (
                <button
                  onClick={() => {
                    setEditingChallenge(null);
                    setChalModalOpen(true);
                  }}
                  className="flex items-center gap-1.5 rounded bg-amber-500 px-3.5 py-1.5 text-xs font-mono-tech font-bold text-black hover:bg-amber-400 transition-colors"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>NEW CHALLENGE</span>
                </button>
              )}

              {activeTab === "users" && (
                <button
                  onClick={() => {
                    setEditingUser(null);
                    setUserModalOpen(true);
                  }}
                  className="flex items-center gap-1.5 rounded bg-amber-500 px-3.5 py-1.5 text-xs font-mono-tech font-bold text-black hover:bg-amber-400 transition-colors"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>NEW USER</span>
                </button>
              )}

              {activeTab === "groups" && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setBatchModalOpen(true)}
                    className="flex items-center gap-1.5 rounded bg-emerald-500/15 border border-emerald-500/40 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500 hover:text-black px-3.5 py-1.5 text-xs font-mono-tech font-bold transition-all"
                  >
                    <Zap className="h-3.5 w-3.5 fill-current" />
                    <span>BATCH GENERATOR</span>
                  </button>
                  <button
                    onClick={() => {
                      setEditingGroup(null);
                      setGroupModalOpen(true);
                    }}
                    className="flex items-center gap-1.5 rounded bg-amber-500 px-3.5 py-1.5 text-xs font-mono-tech font-bold text-black hover:bg-amber-400 transition-colors"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>NEW GROUP</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 border-b border-zinc-200 dark:border-zinc-800 pb-2.5">
            <button
              onClick={() => setActiveTab("challenges")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded text-xs font-mono-tech font-bold uppercase transition-colors whitespace-nowrap ${
                activeTab === "challenges"
                  ? "bg-zinc-900 text-white dark:bg-zinc-800 dark:text-amber-400 border border-zinc-900 dark:border-zinc-700"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Challenges ({challenges.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("categories")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded text-xs font-mono-tech font-bold uppercase transition-colors whitespace-nowrap ${
                activeTab === "categories"
                  ? "bg-zinc-900 text-white dark:bg-zinc-800 dark:text-amber-400 border border-zinc-900 dark:border-zinc-700"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
              }`}
            >
              <Tags className="h-3.5 w-3.5" />
              <span>Categories ({categoriesList.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("users")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded text-xs font-mono-tech font-bold uppercase transition-colors whitespace-nowrap ${
                activeTab === "users"
                  ? "bg-zinc-900 text-white dark:bg-zinc-800 dark:text-amber-400 border border-zinc-900 dark:border-zinc-700"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
              }`}
            >
              <Users className="h-3.5 w-3.5" />
              <span>Participants ({usersList.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("groups")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded text-xs font-mono-tech font-bold uppercase transition-colors whitespace-nowrap ${
                activeTab === "groups"
                  ? "bg-zinc-900 text-white dark:bg-zinc-800 dark:text-amber-400 border border-zinc-900 dark:border-zinc-700"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
              }`}
            >
              <Shield className="h-3.5 w-3.5" />
              <span>Groups & Teams ({groupsList.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("logs")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded text-xs font-mono-tech font-bold uppercase transition-colors whitespace-nowrap ${
                activeTab === "logs"
                  ? "bg-zinc-900 text-white dark:bg-zinc-800 dark:text-amber-400 border border-zinc-900 dark:border-zinc-700"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
              }`}
            >
              <ScrollText className="h-3.5 w-3.5" />
              <span>Audit Logs ({logs.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("settings")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded text-xs font-mono-tech font-bold uppercase transition-colors whitespace-nowrap ${
                activeTab === "settings"
                  ? "bg-zinc-900 text-white dark:bg-zinc-800 dark:text-amber-400 border border-zinc-900 dark:border-zinc-700"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
              }`}
            >
              <Sliders className="h-3.5 w-3.5" />
              <span>Event Settings</span>
            </button>
          </div>

          {isLoading ? (
            <AdminSkeleton />
          ) : (
            <div className="space-y-6">

              {activeTab === "challenges" && (
                <>
                {challengeError && <p role="alert" className="rounded border border-red-300 bg-red-50 p-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-300">{challengeError}</p>}
                <ChallengesTab
                  challenges={challenges}
                  usersCount={usersList.length}
                  totalSubmissions={totalSubmissions}
                  onTogglePrivate={handleTogglePrivate}
                  onDeleteChallenge={handleDeleteChallenge}
                  onEditChallenge={(c) => {
                    setEditingChallenge(c);
                    setChalModalOpen(true);
                  }}
                />
                </>
              )}

              {activeTab === "categories" && (
                <CategoriesTab
                  categories={categoriesList}
                  onRefresh={fetchAdminData}
                />
              )}

              {activeTab === "users" && (
                <UsersTab
                  usersList={usersList}
                  onToggleBan={handleToggleUserBan}
                  onResetProgress={handleResetUserProgress}
                  onDeleteUser={handleDeleteUser}
                  onEditUser={(u) => {
                    setEditingUser(u);
                    setUserModalOpen(true);
                  }}
                />
              )}

              {activeTab === "groups" && (
                <GroupsTab
                  groups={groupsList}
                  onEditGroup={(g) => {
                    setEditingGroup(g);
                    setGroupModalOpen(true);
                  }}
                  onDeleteGroup={handleDeleteGroup}
                  onOpenBatchModal={() => setBatchModalOpen(true)}
                />
              )}

              {activeTab === "logs" && (
                <LogsTab
                  logs={logs}
                  metrics={logMetrics}
                  onRefresh={fetchAdminData}
                />
              )}

              {activeTab === "settings" && (
                <SettingsTab
                  eventTitle={eventTitle}
                  onEventTitleChange={(v) => {
                    setEventTitle(v);
                    handleUpdateSettings({ title: v });
                  }}
                  flagPrefix={flagPrefix}
                  onFlagPrefixChange={(v) => {
                    setFlagPrefix(v);
                    handleUpdateSettings({ flagPrefix: v });
                  }}
                  rateLimitSec={rateLimitSec}
                  onRateLimitChange={(v) => {
                    setRateLimitSec(v);
                    handleUpdateSettings({ rateLimitSec: v });
                  }}
                  isFrozen={isFrozen}
                  onToggleFrozen={() => {
                    const next = !isFrozen;
                    setIsFrozen(next);
                    handleUpdateSettings({ isFrozen: next });
                  }}
                  isPaused={isPaused}
                  onTogglePaused={() => {
                    const next = !isPaused;
                    setIsPaused(next);
                    handleUpdateSettings({ isPaused: next });
                  }}
                  startTime={startTime}
                  onStartTimeChange={(v) => {
                    setStartTime(v);
                    handleUpdateSettings({ startAt: v });
                  }}
                  endTime={endTime}
                  onEndTimeChange={(v) => {
                    setEndTime(v);
                    handleUpdateSettings({ endAt: v });
                  }}
                  onStartNow={() => {
                    const nowStr = new Date().toISOString().slice(0, 16);
                    setStartTime(nowStr);
                    setIsPaused(false);
                    handleUpdateSettings({ startAt: nowStr, isPaused: false });
                  }}
                  onEndNow={() => {
                    const nowStr = new Date().toISOString().slice(0, 16);
                    setEndTime(nowStr);
                    handleUpdateSettings({ endAt: nowStr });
                  }}
                  usersList={usersList}
                  groupsList={groupsList}
                  currentAdminId={user?.id}
                />
              )}

            </div>
          )}

        </div>
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black py-6 transition-colors">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono-tech text-zinc-500 dark:text-zinc-400">
          <div className="flex items-center gap-2">
            <Shield className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
            <span className="font-bold text-zinc-900 dark:text-white">ETH-0 ADMIN</span>
            <span>&copy; 2026</span>
          </div>
          <div>Restricted Console</div>
        </div>
      </footer>

      {chalModalOpen && <ChallengeFormModal
        key={editingChallenge?.id || "new_chal"}
        isOpen={chalModalOpen}
        initialData={editingChallenge}
        categories={categoriesList}
        flagPrefix={flagPrefix}
        onClose={() => {
          setChalModalOpen(false);
          setEditingChallenge(null);
        }}
        onSave={handleSaveChallenge}
      />}

      <UserFormModal
        key={editingUser?.id || "new_user"}
        isOpen={userModalOpen}
        initialData={editingUser}
        groups={groupsList}
        onClose={() => {
          setUserModalOpen(false);
          setEditingUser(null);
        }}
        onSave={handleSaveUser}
      />

      <GroupFormModal
        key={editingGroup?.id || "new_grp"}
        isOpen={groupModalOpen}
        initialData={editingGroup}
        allUsers={usersList}
        onClose={() => {
          setGroupModalOpen(false);
          setEditingGroup(null);
        }}
        onSave={handleSaveGroup}
      />

      <GroupBatchModal
        isOpen={batchModalOpen}
        onClose={() => setBatchModalOpen(false)}
        onSuccess={() => {
          fetchAdminData();
        }}
      />

      <LiveSolveNotifier />
    </div>
  );
}

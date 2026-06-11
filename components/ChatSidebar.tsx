"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ChatIcon, TrashIcon } from "./Icons";

export type ChatSessionSummary = {
  id: string;
  title: string;
  updatedAt: string;
};

type ChatSidebarProps = {
  activeSessionId: string | null;
  onSelect: (id: string) => void;
  onSessionDeleted: (deletedSessionId: string) => void;
  refreshToken: number;
};

function formatSessionTime(updatedAt: string) {
  const updated = new Date(updatedAt);
  const now = new Date();
  const diffMs = now.getTime() - updated.getTime();
  const diffMinutes = Math.floor(diffMs / 60000);

  if (diffMinutes < 1) return "Just now";
  if (diffMinutes < 60) return `${diffMinutes} min${diffMinutes === 1 ? "" : "s"} ago`;

  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? "" : "s"} ago`;
  if (diffHours < 48) return "Yesterday";

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays} days ago`;

  return updated.toLocaleDateString("en-IN", { month: "short", day: "numeric" });
}

export default function ChatSidebar({ activeSessionId, onSelect, onSessionDeleted, refreshToken }: ChatSidebarProps) {
  const [sessions, setSessions] = useState<ChatSessionSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [deletingSessionId, setDeletingSessionId] = useState<string | null>(null);
  const router = useRouter();
  const params = useSearchParams();

  async function loadSessions() {
    const userId = window.localStorage.getItem("userId");
    if (!userId) {
      setSessions([]);
      return;
    }

    const response = await fetch(`/api/sessions?userId=${encodeURIComponent(userId)}`, { cache: "no-store" });
    const data = await response.json();
    setSessions(data.sessions ?? []);
  }

  useEffect(() => {
    loadSessions();
  }, [refreshToken]);

  async function createSession() {
    setLoading(true);
    try {
      const userId = window.localStorage.getItem("userId");
      if (!userId) {
        router.replace("/login");
        return;
      }

      const response = await fetch("/api/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId })
      });
      const data = await response.json();
      await loadSessions();
      if (data.session?.id) {
        onSelect(data.session.id);
        const nextParams = new URLSearchParams(params.toString());
        nextParams.set("session", data.session.id);
        router.push(`/chat?${nextParams.toString()}`);
      }
    } finally {
      setLoading(false);
    }
  }

  async function deleteSession(sessionId: string) {
    const userId = window.localStorage.getItem("userId");
    if (!userId) {
      router.replace("/login");
      return;
    }

    setDeletingSessionId(sessionId);
    try {
      const response = await fetch(`/api/sessions/${sessionId}?userId=${encodeURIComponent(userId)}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        return;
      }

      await loadSessions();
      onSessionDeleted(sessionId);
    } finally {
      setDeletingSessionId(null);
    }
  }

  return (
    <aside className="flex h-full w-full flex-col bg-sidebar px-8 py-10 text-white md:w-[330px]">
      <div className="mb-10 flex items-center gap-3 font-heading text-xl font-extrabold">
        <span>CampaignIQ</span>
      </div>
      <div className="mb-7 text-sm uppercase tracking-[0.12em] text-slate-400">Chat History</div>
      <div className="space-y-4">
        {sessions.length === 0 ? (
          <div className="rounded-2xl border border-slate-700/70 bg-slate-800/70 px-5 py-6 text-sm leading-6 text-slate-400">
            No chat history yet. Start a new chat and it will appear here.
          </div>
        ) : sessions.map((session) => {
          const active = activeSessionId === session.id;
          return (
            <div
              key={session.id}
              className={`flex items-center gap-3 rounded-lg px-5 py-4 transition hover:bg-blue-900/50 ${active ? "border-l-4 border-primary bg-blue-900/70" : "text-slate-300"}`}
            >
              <button onClick={() => onSelect(session.id)} className="flex min-w-0 flex-1 items-center gap-4 text-left">
                <ChatIcon className={active ? "h-5 w-5 shrink-0 text-blue-100" : "h-5 w-5 shrink-0 text-slate-500"} />
                <span className="min-w-0">
                  <span className="block truncate font-heading font-bold">{session.title}</span>
                  <span className="text-sm text-slate-400">{formatSessionTime(session.updatedAt)}</span>
                </span>
              </button>
              <button
                type="button"
                onClick={() => deleteSession(session.id)}
                disabled={deletingSessionId === session.id}
                aria-label={`Delete ${session.title}`}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-slate-400 transition hover:bg-slate-800 hover:text-white disabled:opacity-50"
              >
                <TrashIcon className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
      <div className="mt-auto">
        <button
          onClick={createSession}
          disabled={loading}
          className="flex w-full items-center justify-center gap-3 rounded-xl bg-emerald-300 px-6 py-5 text-lg font-semibold text-slate-950 shadow-lg shadow-emerald-400/20 transition hover:-translate-y-0.5 hover:bg-emerald-200 disabled:opacity-70"
        >
          <span className="grid h-6 w-6 place-items-center rounded-full border-2 border-slate-950 text-lg leading-none">+</span>
          {loading ? "Creating..." : "New Chat"}
        </button>
      </div>
    </aside>
  );
}

"use client";

import { ChangeEvent, FormEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ChatSidebar from "./ChatSidebar";
import MessageBubble from "./MessageBubble";
import { BotIcon } from "./Icons";
import { ChatAttachment, ChatMessage, parseStoredMessage } from "@/lib/chat-message";

const MAX_ATTACHMENTS = 5;
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const TEXT_ATTACHMENT_TYPES = [
  "text/",
  "application/json",
  "application/javascript",
  "application/typescript",
  "application/xml"
];

export default function ChatWindow() {
  const [authReady, setAuthReady] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [attachments, setAttachments] = useState<ChatAttachment[]>([]);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [sidebarRefreshToken, setSidebarRefreshToken] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const searchParams = useSearchParams();
  const router = useRouter();

  const hasDataInsight = useMemo(
    () => messages.some((message) => /data|market|goal|campaign|45|lakh/i.test(message.content)),
    [messages]
  );

  const selectSession = useCallback(async (id: string) => {
    const userId = window.localStorage.getItem("userId");
    if (!userId) {
      router.replace("/login");
      return;
    }

    setSessionId(id);
    router.push(`/chat?session=${id}`);
    const response = await fetch(`/api/sessions/${id}?userId=${encodeURIComponent(userId)}`, { cache: "no-store" });
    if (!response.ok) return;
    const data = await response.json();
    const loaded = data.session?.messages?.map((message: any) => {
      const parsed = parseStoredMessage(typeof message.content === "string" ? message.content : "");

      return {
        ...parsed,
        content: typeof parsed.text === "string" ? parsed.text : "",
        attachments: Array.isArray(parsed.attachments) ? parsed.attachments : [],
        id: message.id,
        role: message.role,
        createdAt: message.createdAt
      };
    });
    setMessages(loaded ?? []);
  }, [router]);

  useEffect(() => {
    const userId = window.localStorage.getItem("userId");
    if (!userId) {
      router.replace("/login");
      return;
    }

    setAuthReady(true);
  }, [router]);

  useEffect(() => {
    if (!authReady) return;
    const id = searchParams.get("session");
    if (id) {
      selectSession(id);
      return;
    }
    setSessionId(null);
    setMessages([]);
  }, [authReady, searchParams, selectSession]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function submitMessage(rawMessage: string, messageAttachments: ChatAttachment[] = []) {
    const trimmed = rawMessage.trim();
    if ((!trimmed && messageAttachments.length === 0) || loading) return;

    const userMessage: ChatMessage = { role: "user", content: trimmed || "Uploaded files", attachments: messageAttachments };
    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setLoading(true);
    setUploadError(null);

    try {
      const userId = window.localStorage.getItem("userId");
      if (!userId) {
        router.replace("/login");
        return;
      }

      let currentSessionId = sessionId;
      if (!currentSessionId) {
        const sessionResponse = await fetch("/api/sessions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId })
        });
        const sessionData = await sessionResponse.json();
        currentSessionId = sessionData.session.id;
        setSessionId(currentSessionId);
        router.replace(`/chat?session=${currentSessionId}`);
        setSidebarRefreshToken((value) => value + 1);
      }

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          attachments: messageAttachments,
          sessionId: currentSessionId,
          userId,
          history: messages.map(({ role, content, attachments: historyAttachments }) => ({
            role,
            content,
            attachments: historyAttachments ?? []
          }))
        })
      });
      const data = await response.json();
      setMessages([...nextMessages, { role: "assistant", content: data.reply }]);
      setSidebarRefreshToken((value) => value + 1);
    } catch {
      setMessages([
        ...nextMessages,
        {
          role: "assistant",
          content:
            "I could not reach the advisor service. Try again after checking your local server and Groq API key."
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  async function readAttachment(file: File): Promise<ChatAttachment> {
    const base = {
      name: file.name,
      type: file.type || "application/octet-stream",
      size: file.size
    };

    if (file.type.startsWith("image/")) {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result ?? ""));
        reader.onerror = () => reject(new Error("Failed to read image"));
        reader.readAsDataURL(file);
      });

      return { ...base, dataUrl };
    }

    if (TEXT_ATTACHMENT_TYPES.some((type) => file.type.startsWith(type) || file.type === type)) {
      const textContent = (await file.text()).slice(0, 4000);
      return { ...base, textContent };
    }

    return base;
  }

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const selectedFiles = Array.from(event.target.files ?? []);
    if (selectedFiles.length === 0) return;

    const remainingSlots = MAX_ATTACHMENTS - attachments.length;
    const filesToRead = selectedFiles.slice(0, remainingSlots);
    const oversizedFile = filesToRead.find((file) => file.size > MAX_FILE_SIZE);

    if (oversizedFile) {
      setUploadError(`${oversizedFile.name} is larger than 5 MB.`);
      event.target.value = "";
      return;
    }

    try {
      const nextAttachments = await Promise.all(filesToRead.map(readAttachment));
      setAttachments((current) => [...current, ...nextAttachments]);
      setUploadError(
        selectedFiles.length > filesToRead.length
          ? `Only ${MAX_ATTACHMENTS} attachments can be added to one message.`
          : null
      );
    } catch {
      setUploadError("One or more files could not be read.");
    } finally {
      event.target.value = "";
    }
  }

  function removeAttachment(index: number) {
    setAttachments((current) => current.filter((_, currentIndex) => currentIndex !== index));
  }

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextInput = input;
    const nextAttachments = attachments;
    setInput("");
    setAttachments([]);
    await submitMessage(nextInput, nextAttachments);
  }

  if (!authReady) {
    return <div className="p-10 text-slate-500">Loading CampaignIQ...</div>;
  }

  function handleSessionDeleted(deletedSessionId: string) {
    setSidebarRefreshToken((value) => value + 1);

    if (deletedSessionId !== sessionId) {
      return;
    }

    setSessionId(null);
    setMessages([]);
    router.replace("/chat");
  }

  return (
    <div className="flex h-[calc(100vh-92px)] overflow-hidden bg-white">
      <div className="hidden md:block">
        <ChatSidebar
          activeSessionId={sessionId}
          onSelect={selectSession}
          onSessionDeleted={handleSessionDeleted}
          refreshToken={sidebarRefreshToken}
        />
      </div>
      <section className="flex min-w-0 flex-1 flex-col bg-[#f7f7fb]">
        <div className="flex h-24 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-8 md:px-12">
          <div className="flex items-center gap-5">
            <div className="grid h-14 w-14 place-items-center rounded-full bg-blue-100 text-primary">
              <BotIcon className="h-7 w-7" />
            </div>
            <div>
              <h1 className="font-heading text-2xl font-extrabold text-slate-950">AI Campaign Advisor</h1>
              <div className="mt-1 flex items-center gap-2 text-sm font-semibold text-emerald-600">
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
                ONLINE
              </div>
            </div>
          </div>
          <div className="hidden gap-4 md:flex">
            <button className="grid h-12 w-12 place-items-center rounded-full border border-slate-200 text-slate-700 transition hover:bg-slate-50" aria-label="Search">
              <span className="text-2xl">⌕</span>
            </button>
            <button className="grid h-12 w-12 place-items-center rounded-full border border-slate-200 text-slate-700 transition hover:bg-slate-50" aria-label="More">
              <span className="text-2xl">⋮</span>
            </button>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-10 md:px-16">
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto mb-10 w-fit rounded-full bg-slate-200 px-4 py-2 text-sm font-bold uppercase tracking-wider text-slate-500">Today</div>
            {messages.length === 0 && !loading ? (
              <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white/80 px-8 py-14 text-center shadow-sm">
                <div className="mx-auto max-w-2xl">
                  <h2 className="font-heading text-3xl font-extrabold text-slate-900">No messages yet</h2>
                  <p className="mt-4 text-lg leading-8 text-slate-500">
                    Start a new conversation about your campaign. New accounts begin with an empty history, and only your real chats are saved.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                {messages.map((message, index) => (
                  <MessageBubble
                    key={`${message.role}-${index}-${(message.content ?? "").slice(0, 12)}`}
                    message={message}
                    onQuickAction={submitMessage}
                    disabled={loading}
                  />
                ))}
                {loading && (
                  <div className="ml-16 w-fit rounded-2xl border border-slate-200 bg-white px-6 py-4 shadow-sm">
                    <span className="animate-pulse text-slate-500">CampaignIQ is thinking...</span>
                  </div>
                )}
                {hasDataInsight && (
                  <div className="flex justify-center pt-4">
                    <div className="rounded-full border border-blue-200 bg-blue-100 px-8 py-4 font-heading text-lg font-bold text-primary">
                      ✨ Insight: Similar campaigns peaked at ₹45 lakh funding goals last quarter.
                    </div>
                  </div>
                )}
                <div ref={scrollRef} />
              </div>
            )}
          </div>
        </div>

        <form onSubmit={sendMessage} className="shrink-0 border-t border-slate-100 bg-white px-5 py-7 md:px-12">
          <div className="mx-auto max-w-5xl">
            {attachments.length ? (
              <div className="mb-4 flex flex-wrap gap-3">
                {attachments.map((attachment, index) => (
                  <div key={`${attachment.name}-${index}`} className="max-w-xs rounded-2xl border border-slate-200 bg-[#f7f7fb] px-4 py-3">
                    <div className="flex items-start gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-semibold text-slate-900">{attachment.name}</div>
                        <div className="mt-1 text-xs text-slate-500">
                          {attachment.type || "File"} · {Math.max(1, Math.round(attachment.size / 1024))} KB
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeAttachment(index)}
                        className="text-lg text-slate-400 transition hover:text-slate-700"
                        aria-label={`Remove ${attachment.name}`}
                      >
                        ×
                      </button>
                    </div>
                    {attachment.dataUrl ? (
                      <img
                        src={attachment.dataUrl}
                        alt={attachment.name}
                        className="mt-3 max-h-28 w-full rounded-xl object-cover"
                      />
                    ) : null}
                  </div>
                ))}
              </div>
            ) : null}
            {uploadError ? <div className="mb-4 text-sm font-medium text-rose-600">{uploadError}</div> : null}
            <div className="flex items-center gap-5">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                onChange={handleFileChange}
                className="hidden"
                aria-label="Upload image or file"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-slate-200 text-2xl text-slate-500 transition hover:bg-slate-50 hover:text-slate-700"
                aria-label="Attach file"
              >
                +
              </button>
              <div className="flex min-w-0 flex-1 items-center rounded-full border border-slate-200 bg-[#f7f7fb] px-7 py-3 shadow-sm">
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask me about your campaign or upload files..."
                className="min-w-0 flex-1 bg-transparent text-lg text-slate-900 outline-none placeholder:text-slate-400"
              />
                <button
                  type="submit"
                  disabled={loading || (!input.trim() && attachments.length === 0)}
                  className="grid h-12 w-12 place-items-center rounded-full bg-primary text-white shadow-md transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                  aria-label="Send message"
                >
                  ▶
                </button>
              </div>
              <button type="button" className="text-3xl text-slate-400 transition hover:text-slate-600" aria-label="Voice input">♩</button>
            </div>
          </div>
          <div className="mt-6 text-center text-xs font-bold uppercase tracking-[0.28em] text-slate-300">
            Powered by CampaignIQ AI Engine V2.4
          </div>
        </form>
      </section>
    </div>
  );
}

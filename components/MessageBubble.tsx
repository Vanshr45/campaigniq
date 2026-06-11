"use client";

import { useMemo, useState } from "react";
import ReactMarkdown from "react-markdown";
import { ChatAttachment, ChatMessage } from "@/lib/chat-message";

type MessageBubbleProps = {
  message: ChatMessage;
  onQuickAction?: (prompt: string) => void;
  disabled?: boolean;
};

function formatAttachmentSize(size: number) {
  if (size >= 1024 * 1024) return `${(size / (1024 * 1024)).toFixed(1)} MB`;
  if (size >= 1024) return `${Math.round(size / 1024)} KB`;
  return `${size} B`;
}

function AttachmentCard({ attachment, compact = false }: { attachment: ChatAttachment; compact?: boolean }) {
  const isImage = attachment.type.startsWith("image/") && attachment.dataUrl;

  return (
    <div className={`rounded-2xl border border-slate-200 bg-white/70 dark:border-[#2a2a2a] dark:bg-[#1a1a1a] ${compact ? "p-3" : "p-4"}`}>
      {isImage ? (
        <img
          src={attachment.dataUrl}
          alt={attachment.name}
          className="mb-3 max-h-56 w-full rounded-xl object-cover"
        />
      ) : null}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold text-slate-900 dark:text-[#f0f0f0]">{attachment.name}</div>
          <div className="mt-1 text-xs text-slate-500 dark:text-[#a0a0a0]">
            {attachment.type || "File"} · {formatAttachmentSize(attachment.size)}
          </div>
        </div>
      </div>
      {attachment.textContent ? (
        <pre className="mt-3 max-h-40 overflow-auto whitespace-pre-wrap rounded-xl bg-slate-900/90 p-3 text-xs text-slate-100">
          {attachment.textContent}
        </pre>
      ) : null}
    </div>
  );
}

const SQL_QUERY_BLOCK_REGEX = /```sql-query\s*\n([\s\S]*?)```/i;
const SQL_KEYWORD_REGEX = /\b(SELECT|FROM|WHERE|GROUP\s+BY|ORDER\s+BY|COUNT|AS)\b/gi;

function parseSqlQueryBlock(content: string) {
  const match = content.match(SQL_QUERY_BLOCK_REGEX);

  if (!match) {
    return {
      markdownContent: content,
      sqlQuery: null
    };
  }

  return {
    markdownContent: content.replace(match[0], "").trim(),
    sqlQuery: match[1].trim()
  };
}

function highlightSql(sql: string) {
  return sql.split(SQL_KEYWORD_REGEX).map((part, index) => {
    if (/^(SELECT|FROM|WHERE|GROUP\s+BY|ORDER\s+BY|COUNT|AS)$/i.test(part)) {
      return (
        <span key={`${part}-${index}`} className="text-violet-300">
          {part}
        </span>
      );
    }

    return part;
  });
}

function DatabaseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
      <ellipse cx="12" cy="5" rx="7" ry="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M5 5v10c0 1.66 3.13 3 7 3s7-1.34 7-3V5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M5 10c0 1.66 3.13 3 7 3s7-1.34 7-3" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function SqlQueryPanel({ sql }: { sql: string }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="ml-16 mt-3 max-w-[78%] rounded-xl border border-slate-200 bg-white text-xs shadow-sm dark:border-[#2a2a2a] dark:bg-[#1a1a1a]">
      <button
        type="button"
        onClick={() => setExpanded((current) => !current)}
        className="flex w-full items-center gap-2 px-4 py-3 text-left font-bold text-slate-700 transition hover:bg-slate-50 dark:text-[#f0f0f0] dark:hover:bg-[#242424]"
        aria-expanded={expanded}
      >
        <span className="text-primary">
          <DatabaseIcon />
        </span>
        <span>SQL Query</span>
        <svg
          viewBox="0 0 20 20"
          aria-hidden="true"
          className={`ml-auto h-4 w-4 text-slate-500 transition-transform dark:text-[#a0a0a0] ${expanded ? "rotate-180" : ""}`}
        >
          <path d="M5.5 7.5 10 12l4.5-4.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </svg>
      </button>
      {expanded ? (
        <pre className="m-3 overflow-x-auto rounded-lg bg-[#1e1e1e] p-4 font-mono text-[12px] leading-6 text-slate-100">
          <code>{highlightSql(sql)}</code>
        </pre>
      ) : null}
    </div>
  );
}

export default function MessageBubble({ message, onQuickAction, disabled = false }: MessageBubbleProps) {
  const { markdownContent, sqlQuery } = useMemo(
    () => parseSqlQueryBlock(message.content),
    [message.content]
  );

  if (message.role === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[78%] rounded-2xl bg-primary px-8 py-5 text-lg leading-8 text-white shadow-md">
          <p>{message.content}</p>
          {message.attachments?.length ? (
            <div className="mt-4 space-y-3">
              {message.attachments.map((attachment, index) => (
                <AttachmentCard key={`${attachment.name}-${index}`} attachment={attachment} compact />
              ))}
            </div>
          ) : null}
          <div className="mt-3 text-right text-xs text-blue-100">10:42 AM</div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-start gap-5">
        <div className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary text-white shadow-sm">
          <span className="text-sm">AI</span>
        </div>
        <div className="max-w-[78%] rounded-2xl border border-slate-200 bg-white px-8 py-6 text-lg leading-8 text-slate-900 shadow-sm dark:border-[#2a2a2a] dark:bg-[#1a1a1a] dark:text-[#f0f0f0]">
          {message.attachments?.length ? (
            <div className="mb-5 space-y-3">
              {message.attachments.map((attachment, index) => (
                <AttachmentCard key={`${attachment.name}-${index}`} attachment={attachment} />
              ))}
            </div>
          ) : null}
          <div className="markdown-content">
            <ReactMarkdown>{markdownContent}</ReactMarkdown>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              disabled={disabled || !onQuickAction}
              onClick={() => onQuickAction?.("Analyze similar Indian campaigns for my idea and show what funding goals, positioning, and reward tiers tend to work best.")}
              className="rounded-full bg-blue-100 px-4 py-2 text-sm font-bold text-primary transition hover:bg-blue-200 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-blue-950/40 dark:text-blue-300 dark:hover:bg-blue-950/70"
            >
              Analyze similar Indian campaigns
            </button>
            <button
              type="button"
              disabled={disabled || !onQuickAction}
              onClick={() => onQuickAction?.("Estimate my INR buffer for this campaign, including platform fees, taxes, fulfillment risk, and a safe contingency range.")}
              className="rounded-full bg-blue-100 px-4 py-2 text-sm font-bold text-primary transition hover:bg-blue-200 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-blue-950/40 dark:text-blue-300 dark:hover:bg-blue-950/70"
            >
              Estimate my INR buffer
            </button>
          </div>
        </div>
      </div>
      {sqlQuery ? <SqlQueryPanel sql={sqlQuery} /> : null}
    </div>
  );
}

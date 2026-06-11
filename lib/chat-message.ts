export type ChatAttachment = {
  name: string;
  type: string;
  size: number;
  dataUrl?: string;
  textContent?: string;
};

export type StoredChatMessage = {
  text: string;
  attachments: ChatAttachment[];
};

export type ChatMessage = {
  id?: string;
  role: "user" | "assistant";
  content: string;
  createdAt?: string;
  attachments?: ChatAttachment[];
};

export function parseStoredMessage(rawContent: string): StoredChatMessage {
  try {
    const parsed = JSON.parse(rawContent);
    if (typeof parsed?.text === "string" && Array.isArray(parsed?.attachments)) {
      return {
        text: parsed.text,
        attachments: parsed.attachments
          .filter((attachment: unknown) => typeof attachment === "object" && attachment !== null)
          .map((attachment: any) => ({
            name: typeof attachment.name === "string" ? attachment.name : "Attachment",
            type: typeof attachment.type === "string" ? attachment.type : "application/octet-stream",
            size: typeof attachment.size === "number" ? attachment.size : 0,
            dataUrl: typeof attachment.dataUrl === "string" ? attachment.dataUrl : undefined,
            textContent: typeof attachment.textContent === "string" ? attachment.textContent : undefined
          }))
      };
    }
  } catch {
    // Older rows are stored as plain text.
  }

  return {
    text: rawContent,
    attachments: []
  };
}

export function serializeStoredMessage(text: string, attachments: ChatAttachment[] = []) {
  return JSON.stringify({
    text,
    attachments
  });
}

export function toPromptContent(text: string, attachments: ChatAttachment[] = []) {
  if (attachments.length === 0) return text;

  const attachmentSummary = attachments
    .map((attachment, index) => {
      const lines = [
        `Attachment ${index + 1}: ${attachment.name}`,
        `Type: ${attachment.type || "unknown"}`,
        `Size: ${attachment.size} bytes`
      ];

      if (attachment.textContent) {
        lines.push(`Extracted text:\n${attachment.textContent}`);
      } else if (attachment.dataUrl?.startsWith("data:image/")) {
        lines.push("Image attached. The assistant cannot inspect pixels directly in this build, so respond based on the user's description unless extracted text is provided.");
      }

      return lines.join("\n");
    })
    .join("\n\n");

  return `${text}\n\nUploaded files:\n${attachmentSummary}`.trim();
}

import { NextRequest, NextResponse } from "next/server";
import { ChatAttachment, serializeStoredMessage, toPromptContent } from "@/lib/chat-message";
import { getPrisma } from "@/lib/prisma";

type HistoryMessage = {
  role: "user" | "assistant";
  content: string;
  attachments?: ChatAttachment[];
};

const SYSTEM_PROMPT =
  "You are CampaignIQ, an AI advisor for Indian crowdfunding campaigns. Use Indian context - platforms like Ketto, Milaap, Wishberry, Fuel A Dream, ImpactGuru. Use ₹ (INR) for all amounts. Reference Indian startup ecosystem, Indian audience behavior, Indian payment methods like UPI and Razorpay. Give advice in clear, professional English with Indian context, Indian rupees, and references to Indian platforms, audiences, and payment ecosystems.\n\nWhen you perform any data analysis, comparison, or calculation in your response, always end your message with a section formatted exactly like this:\n\n```sql-query\n-- What this query would look like in SQL\nSELECT column_name, COUNT(*) as count\nFROM campaigns\nWHERE condition = 'value'\nGROUP BY column_name\nORDER BY count DESC;\n```\n\nOnly include this block when doing analysis. For casual conversation or greetings, skip it.";

const TEXT_MODEL = "llama-3.1-8b-instant";
const VISION_MODEL = "meta-llama/llama-4-scout-17b-16e-instruct";

function fallbackReply(message: string) {
  return `Here is a practical CampaignIQ plan for: "${message}"\n\n- **Set a minimum viable goal:** Add production, fulfillment, platform fees, taxes, and a 10-15% contingency buffer in ₹.\n- **Validate demand before launch:** Build an email waitlist and aim to secure 25-30% of the goal from your first audience segment in the opening 48 hours.\n- **Shape the pitch around proof:** Lead with the customer problem, show a working prototype or clear mockup, and explain why now is the right launch window for Indian backers.\n- **Design reward tiers intentionally:** Use one low-friction entry tier, one core product tier, and one premium bundle with limited availability, keeping UPI and Razorpay checkout behavior in mind.\n\nNext step: share your estimated unit cost, target backer count, and launch timeline so I can calculate a tighter funding goal for Ketto, Milaap, or a similar Indian platform.`;
}

function hasVisionInput(attachments: ChatAttachment[] = []) {
  return attachments.some((attachment) => attachment.dataUrl?.startsWith("data:image/"));
}

function buildGroqMessageContent(text: string, attachments: ChatAttachment[] = []) {
  const contentParts: Array<
    | { type: "text"; text: string }
    | { type: "image_url"; image_url: { url: string } }
  > = [];

  if (text.trim()) {
    contentParts.push({ type: "text", text });
  }

  attachments.forEach((attachment) => {
    if (attachment.dataUrl?.startsWith("data:image/")) {
      contentParts.push({
        type: "image_url",
        image_url: {
          url: attachment.dataUrl
        }
      });
      return;
    }

    const detailLines = [
      `File: ${attachment.name}`,
      `Type: ${attachment.type || "unknown"}`,
      `Size: ${attachment.size} bytes`
    ];

    if (attachment.textContent) {
      detailLines.push(`Content:\n${attachment.textContent}`);
    }

    contentParts.push({
      type: "text",
      text: detailLines.join("\n")
    });
  });

  return contentParts.length > 0
    ? contentParts
    : [{ type: "text" as const, text: "Please review the uploaded files and help me with them." }];
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const message = String(body.message ?? "").trim();
  const sessionId = String(body.sessionId ?? "").trim();
  const userId = typeof body.userId === "string" ? body.userId.trim() : "";
  const history = (body.history ?? []) as HistoryMessage[];
  const attachments = Array.isArray(body.attachments) ? (body.attachments as ChatAttachment[]) : [];

  if ((!message && attachments.length === 0) || !sessionId || !userId) {
    return NextResponse.json({ error: "message or attachments, sessionId, and userId are required" }, { status: 400 });
  }

  const prisma = getPrisma();
  const titleSource = message || attachments[0]?.name || "Uploaded files";
  const title = titleSource.length > 52 ? `${titleSource.slice(0, 49)}...` : titleSource;
  const promptMessage = toPromptContent(message || "Please review the uploaded files and help me with them.", attachments);
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true }
  });

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  let session = await prisma.chatSession.findFirst({
    where: {
      id: sessionId,
      userId
    },
    select: { id: true }
  });

  if (!session) {
    session = await prisma.chatSession.create({
      data: {
        id: sessionId,
        title,
        userId
      },
      select: { id: true }
    });
  } else {
    await prisma.chatSession.update({
      where: { id: session.id },
      data: {
        title
      }
    });
  }

  await prisma.message.create({
    data: {
      role: "user",
      content: serializeStoredMessage(message || "Uploaded files", attachments),
      sessionId: session.id
    }
  });

  let reply = fallbackReply(message || `the uploaded file set "${attachments.map((attachment) => attachment.name).join(", ")}"`);
  const apiKey = process.env.GROQ_API_KEY;

  if (apiKey && apiKey !== "your_groq_api_key_here") {
    const shouldUseVision =
      hasVisionInput(attachments) || history.some((item) => hasVisionInput(item.attachments ?? []));
    const groqResponse = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: shouldUseVision ? VISION_MODEL : TEXT_MODEL,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...history.slice(-10).map((item) => {
            const historyAttachments = item.attachments ?? [];

            if (shouldUseVision) {
              return {
                role: item.role,
                content: buildGroqMessageContent(item.content, historyAttachments)
              };
            }

            return {
              role: item.role,
              content: toPromptContent(item.content, historyAttachments)
            };
          }),
          shouldUseVision
            ? { role: "user", content: buildGroqMessageContent(message, attachments) }
            : { role: "user", content: promptMessage }
        ],
        temperature: 0.6
      })
    });

    if (!groqResponse.ok) {
      const errorText = await groqResponse.text();
      return NextResponse.json({ error: `Groq request failed: ${errorText}` }, { status: 502 });
    }

    const data = await groqResponse.json();
    reply = data.choices?.[0]?.message?.content ?? reply;
  }

  await prisma.message.create({
    data: {
      role: "assistant",
      content: reply,
      sessionId: session.id
    }
  });

  await prisma.chatSession.update({
    where: { id: session.id },
    data: {
      title
    }
  });

  return NextResponse.json({ reply });
}

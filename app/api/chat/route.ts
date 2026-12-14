import { NextRequest, NextResponse } from "next/server"
import fs from "fs"
import path from "path"
import { GoogleGenAI } from "@google/genai"
import { buildSystemPrompt, emptyReply, parseLocale } from "@/lib/chat/prompt"
import { checkRateLimit, getVisitor } from "@/lib/chat/rate-limit"

export const runtime = "nodejs"

type ChatMessage = {
  role: "user" | "assistant"
  content: string
}

const MAX_MESSAGES = 20
const MAX_MESSAGE_LENGTH = 2000

let aiClient: GoogleGenAI | null = null
function getClient() {
  if (!aiClient) aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! })
  return aiClient
}

let aboutMeCache: string | null = null
function getAboutMe() {
  if (!aboutMeCache) {
    aboutMeCache = fs.readFileSync(path.join(process.cwd(), "lib", "about-me.md"), "utf-8")
  }
  return aboutMeCache
}

function isChatMessage(value: unknown): value is ChatMessage {
  if (!value || typeof value !== "object") return false
  const m = value as Record<string, unknown>
  return (m.role === "user" || m.role === "assistant") && typeof m.content === "string"
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null)
    const raw = body?.messages
    const locale = parseLocale(body?.locale)

    if (!Array.isArray(raw) || raw.length === 0 || !raw.every(isChatMessage)) {
      return NextResponse.json({ error: "Invalid messages" }, { status: 400 })
    }

    const limit = checkRateLimit(getVisitor(req.headers))
    if (!limit.allowed) {
      return NextResponse.json(
        { error: limit.reason === "day" ? "daily_limit" : "too_fast" },
        { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
      )
    }

    const messages = (raw as ChatMessage[])
      .slice(-MAX_MESSAGES)
      .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_MESSAGE_LENGTH) }))

    const contents = messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }))

    const response = await getClient().models.generateContent({
      model: "gemini-3-flash-preview",
      contents,
      config: {
        systemInstruction: buildSystemPrompt(locale, getAboutMe()),
        maxOutputTokens: 1500,
        temperature: 0.7,
        thinkingConfig: {
          thinkingBudget: 0,
        },
      },
    })

    const reply = response.text?.trim() || emptyReply[locale]

    return NextResponse.json({ reply })
  } catch (err) {
    console.error("Chat endpoint error:", err)
    // Gemini se quedó sin cuota: no es culpa del visitante, pero reintentar enseguida no sirve.
    if ((err as { status?: number } | null)?.status === 429) {
      return NextResponse.json({ error: "quota" }, { status: 503 })
    }
    return NextResponse.json({ error: "Internal error" }, { status: 500 })
  }
}

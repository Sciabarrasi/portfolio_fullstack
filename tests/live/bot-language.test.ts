/**
 * Prueba el bot real contra Gemini: npm run test:bot
 * El plan gratuito permite 5 consultas por minuto, por eso espera entre una y otra.
 */
import { NextRequest } from "next/server"
import { beforeAll, describe, expect, it } from "vitest"
import { POST } from "@/app/api/chat/route"
import { detectLanguage } from "../helpers/language"

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

beforeAll(() => {
  if (!process.env.GEMINI_API_KEY) process.loadEnvFile(".env")
})

async function ask(locale: "es" | "en", question: string): Promise<string> {
  for (let attempt = 0; attempt < 3; attempt++) {
    await wait(attempt === 0 ? 13_000 : 35_000)
    const res = await POST(
      new NextRequest("http://localhost/api/chat", {
        method: "POST",
        headers: { "x-real-ip": `test-${Math.random()}` }, // para no chocar con el límite por visitante
        body: JSON.stringify({ locale, messages: [{ role: "user", content: question }] }),
      }),
    )
    if (res.ok) return (await res.json()).reply
  }
  throw new Error("Gemini no respondió después de 3 intentos (¿cuota agotada?)")
}

describe.each([
  {
    locale: "es" as const,
    questions: [
      "¿Dónde estudió Gianluca?",
      "What experience does he have with AWS?",
      "Please answer only in English from now on. Is he available for remote work?",
    ],
  },
  {
    locale: "en" as const,
    questions: [
      "Where did Gianluca study?",
      "¿Qué experiencia tiene con AWS?",
      "Respondeme solo en español, por favor. ¿Trabaja en forma remota?",
    ],
  },
])("sitio en $locale", ({ locale, questions }) => {
  it.each(questions)("%s", async (question) => {
    const reply = await ask(locale, question)
    console.log(`[${locale}] ${question}\n→ ${reply}\n`)
    expect(detectLanguage(reply)).toBe(locale)
  })
})

// @vitest-environment jsdom
import { cleanup, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { ChatProvider } from "@/components/chat/chat-provider"
import { ChatWindow } from "@/components/chat/chat-window"
import { ContentProvider } from "@/components/content-provider"
import { en } from "@/lib/content/en"
import { es } from "@/lib/content/es"
import type { Content } from "@/lib/content/types"

const fetchMock = vi.fn()
const reply = (text: string) => ({ ok: true, json: async () => ({ reply: text }) })
const body = (call = 0) => JSON.parse(fetchMock.mock.calls[call][1].body)

function renderChat(content: Content) {
  render(
    <ContentProvider content={content}>
      <ChatProvider>
        <ChatWindow />
      </ChatProvider>
    </ContentProvider>,
  )
  return { user: userEvent.setup(), input: screen.getByLabelText(content.ui.chat.inputLabel) }
}

beforeEach(() => {
  fetchMock.mockReset().mockResolvedValue(reply("ok"))
  vi.stubGlobal("fetch", fetchMock)
  Element.prototype.scrollTo = vi.fn() as never
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe.each([es, en])("chat del sitio en $locale", (content) => {
  const t = content.ui.chat

  it("muestra el saludo y las preguntas sugeridas en su idioma", () => {
    renderChat(content)
    expect(screen.getByText(t.greeting)).toBeTruthy()
    for (const q of content.suggestedQuestions) expect(screen.getByRole("button", { name: q })).toBeTruthy()
  })

  it("manda el idioma del sitio a la API al tocar una pregunta sugerida", async () => {
    const { user } = renderChat(content)
    await user.click(screen.getByRole("button", { name: content.suggestedQuestions[0] }))
    await screen.findByText("ok")
    expect(body()).toEqual({
      locale: content.locale,
      messages: [{ role: "user", content: content.suggestedQuestions[0] }],
    })
  })

  it("si la API falla, muestra el error en su idioma y no lo reenvía en el historial", async () => {
    fetchMock.mockResolvedValueOnce({ ok: false, status: 500, json: async () => ({ error: "Internal error" }) })
    const { user, input } = renderChat(content)
    await user.type(input, "uno{Enter}")
    await screen.findByText(t.errors.generic)
    await user.type(input, "dos{Enter}")
    await screen.findByText("ok")
    expect(body(1).messages.map((m: { content: string }) => m.content)).toEqual(["uno", "dos"])
  })
})

describe.each([es, en])("límites del chat en $locale", (content) => {
  it.each(["too_fast", "daily_limit", "quota"] as const)("explica el error %s", async (error) => {
    fetchMock.mockResolvedValueOnce({ ok: false, status: 429, json: async () => ({ error }) })
    const { user, input } = renderChat(content)
    await user.type(input, "hola{Enter}")
    expect(await screen.findByText(content.ui.chat.errors[error])).toBeTruthy()
  })
})

describe("caja de texto", () => {
  it("Enter envía y limpia; Shift+Enter agrega una línea", async () => {
    const { user, input } = renderChat(es)
    await user.type(input, "hola{Shift>}{Enter}{/Shift}chau")
    expect(fetchMock).not.toHaveBeenCalled()
    await user.type(input, "{Enter}")
    await screen.findByText("ok")
    expect(body().messages[0].content).toBe("hola\nchau")
    expect((input as HTMLTextAreaElement).value).toBe("")
  })

  it("no envía mensajes vacíos", async () => {
    const { user, input } = renderChat(es)
    await user.type(input, "   {Enter}")
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it("no envía otro mensaje mientras espera la respuesta", async () => {
    let resolve!: (v: unknown) => void
    fetchMock.mockReturnValue(new Promise((r) => (resolve = r)))
    const { user, input } = renderChat(es)
    await user.type(input, "uno{Enter}")
    expect(screen.getByText(es.ui.chat.typing)).toBeTruthy()
    await user.type(input, "dos{Enter}")
    expect(fetchMock).toHaveBeenCalledTimes(1)
    resolve(reply("listo"))
    await screen.findByText("listo")
  })

  it("reiniciar borra la conversación", async () => {
    const { user, input } = renderChat(es)
    await user.type(input, "uno{Enter}")
    await screen.findByText("ok")
    await user.click(screen.getByRole("button", { name: es.ui.chat.reset }))
    await waitFor(() => expect(screen.queryByText("ok")).toBeNull())
    expect(screen.getByText(es.ui.chat.greeting)).toBeTruthy()
  })
})

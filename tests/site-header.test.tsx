// @vitest-environment jsdom
import { act, cleanup, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { ContentProvider } from "@/components/content-provider"
import { SiteHeader } from "@/components/site-header"
import { en } from "@/lib/content/en"
import { es } from "@/lib/content/es"

let showSection: (id: string) => void

beforeEach(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: (entries: unknown[]) => void) {
        showSection = (id) =>
          act(() => callback([{ isIntersecting: true, target: { id }, boundingClientRect: { top: 0 } }]))
      }
      observe() {}
      disconnect() {}
    },
  )
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe.each([
  { content: es, other: "/en" },
  { content: en, other: "/" },
])("botón de idioma desde $content.locale", ({ content, other }) => {
  const link = () => screen.getByRole("link", { name: new RegExp(content.ui.header.switchDescription) })
  const renderHeader = () =>
    render(
      <ContentProvider content={content}>
        <SiteHeader />
      </ContentProvider>,
    )

  it("lleva a la otra versión", () => {
    renderHeader()
    expect(link().getAttribute("href")).toBe(other)
  })

  it("conserva la sección que se está leyendo", () => {
    renderHeader()
    showSection("proyectos")
    expect(link().getAttribute("href")).toBe(`${other}#proyectos`)
    showSection("inicio")
    expect(link().getAttribute("href")).toBe(other)
  })
})

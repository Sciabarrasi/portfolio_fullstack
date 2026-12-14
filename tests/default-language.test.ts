import { describe, expect, it } from "vitest"
import EnglishPage from "@/app/(en)/page"
import SpanishPage from "@/app/(es)/es/page"
import { defaultLocale, localePaths } from "@/lib/locales"
import nextConfig from "@/next.config.mjs"

describe("idioma por defecto", () => {
  it("es inglés y vive en la raíz", () => {
    expect(defaultLocale).toBe("en")
    expect(localePaths[defaultLocale]).toBe("/")
  })

  it("cada ruta muestra su idioma", () => {
    expect(EnglishPage().props.content.locale).toBe("en")
    expect(SpanishPage().props.content.locale).toBe("es")
  })

  it("los links viejos a /en redirigen a la raíz", () => {
    expect(nextConfig.redirects?.()).toContainEqual({ source: "/en", destination: "/", permanent: false })
  })
})

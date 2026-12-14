import fs from "node:fs"
import { describe, expect, it } from "vitest"
import { buildSystemPrompt, emptyReply, parseLocale } from "@/lib/chat/prompt"
import { detectLanguage } from "./helpers/language"

describe("parseLocale", () => {
  it.each([
    ["en", "en"],
    ["es", "es"],
    ["EN", "en"],
    ["fr", "en"],
    [undefined, "en"],
    [null, "en"],
    [{ locale: "es" }, "en"],
  ])("%o → %s", (input, expected) => {
    expect(parseLocale(input)).toBe(expected)
  })
})

describe("buildSystemPrompt", () => {
  const es = buildSystemPrompt("es", "DATOS_DE_PRUEBA")
  const en = buildSystemPrompt("en", "DATOS_DE_PRUEBA")

  it("en español, obliga a responder solo en español", () => {
    expect(es).toContain("respondé ÚNICAMENTE en español")
    expect(es).not.toContain("ÚNICAMENTE en inglés")
  })

  it("en inglés, obliga a responder solo en inglés", () => {
    expect(en).toContain("respondé ÚNICAMENTE en inglés")
    expect(en).not.toContain("ÚNICAMENTE en español")
  })

  it("no vuelve a la regla anterior de seguir el idioma del visitante", () => {
    for (const prompt of [es, en]) expect(prompt).not.toMatch(/idioma del último mensaje/i)
  })

  it("termina con el recordatorio de idioma, después de la información", () => {
    expect(es.trim().split("\n").at(-1)).toMatch(/tiene que estar en español/)
    expect(en.trim().split("\n").at(-1)).toMatch(/must be in English/)
    expect(en.indexOf("DATOS_DE_PRUEBA")).toBeLessThan(en.indexOf("Final reminder"))
  })

  it("incluye la información y las reglas contra inventar datos en los dos idiomas", () => {
    for (const prompt of [es, en]) {
      expect(prompt).toContain("DATOS_DE_PRUEBA")
      expect(prompt).toContain("No inventes datos")
      expect(prompt).toContain("EXCLUSIVAMENTE la información de abajo")
      expect(prompt).toContain("sciabarrasi.gianluca@gmail.com")
    }
  })

  it("tiene un mensaje de respuesta vacía en cada idioma", () => {
    expect(detectLanguage(emptyReply.en)).toBe("en")
    expect(emptyReply.es).toMatch(/No pude generar/)
  })
})

describe("about-me.md", () => {
  const aboutMe = fs.readFileSync("lib/about-me.md", "utf-8")

  it("cubre los temas que el bot tiene que saber responder", () => {
    for (const topic of ["UTN FRSF", "ICOP", "NFTYDoor", "MediTurno", "Prode", "Chiozzi", "full time y part time", "remota, presencial o híbrida", "Resolución de problemas", "gimnasio"]) {
      expect(aboutMe).toContain(topic)
    }
  })

  it("no expone DNI ni teléfono", () => {
    expect(aboutMe).not.toMatch(/\bDNI\b/i)
    expect(aboutMe).not.toMatch(/\b\d{2}[.,]?\d{3}[.,]?\d{3}\b/)
    expect(aboutMe).not.toMatch(/\+54|\b342[\s-]?\d{3}/)
  })
})

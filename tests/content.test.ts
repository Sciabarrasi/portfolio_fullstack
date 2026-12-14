import fs from "node:fs"
import { describe, expect, it } from "vitest"
import { en } from "@/lib/content/en"
import { es } from "@/lib/content/es"
import { profile } from "@/lib/content/shared"
import { buildMetadata } from "@/lib/metadata"

/** Estructura de un objeto sin sus textos: sirve para comparar dos idiomas. */
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape)
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => [k, shape(v)]))
  }
  return typeof value
}

function strings(value: unknown): string[] {
  if (typeof value === "string") return [value]
  if (value && typeof value === "object") return Object.values(value).flatMap(strings)
  return []
}

describe("contenido en español e inglés", () => {
  it("tiene la misma estructura y cantidad de elementos", () => {
    expect(shape(en)).toEqual(shape(es))
  })

  it("comparte secciones, proyectos, stacks, repos y certificados", () => {
    const facts = (c: typeof es) => ({
      nav: c.navItems.map((n) => n.id),
      projects: c.projects.map((p) => [p.slug, p.stack, p.repo, p.impact.value]),
      stack: c.experiences.map((e) => e.stack),
      certificates: c.education.map((e) => e.certificate),
    })
    expect(facts(en)).toEqual(facts(es))
  })

  it("no dejó textos en español en la versión en inglés", () => {
    const allowed = ["Ver esta página en español", "Club Atlético Belgrano de Coronda (sports club)", "Industria Gráfica Eduardo Chiozzi S.A. (printing company)"]
    const leftovers = strings(en).filter((s) => !allowed.includes(s) && /[áéíóúñ¿¡]|\b(el|los|las|para|con|del|una)\b/i.test(s))
    expect(leftovers).toEqual([])
  })

  it("no tiene textos vacíos, salvo el final del título del asistente", () => {
    for (const c of [es, en]) expect(strings(c).filter((s) => !s.trim())).toEqual([c.ui.assistant.title.after])
  })

  it("los archivos que enlaza existen", () => {
    for (const file of [profile.cv, profile.photo]) expect(fs.existsSync(`public${file}`)).toBe(true)
  })
})

describe("metadata", () => {
  it("cada idioma tiene su canonical y enlaza al otro", () => {
    expect(buildMetadata(es).alternates?.canonical).toBe("/es")
    expect(buildMetadata(en).alternates?.canonical).toBe("/")
    expect(buildMetadata(en).alternates?.languages).toEqual({ en: "/", es: "/es", "x-default": "/" })
  })
})

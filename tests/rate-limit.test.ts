import { beforeEach, describe, expect, it } from "vitest"
import { checkRateLimit, getVisitor, MAX_PER_DAY, MAX_PER_MINUTE, resetRateLimit } from "@/lib/chat/rate-limit"

const MINUTE = 60_000
const DAY = 24 * 60 * MINUTE

beforeEach(resetRateLimit)

describe("checkRateLimit", () => {
  it("permite hasta el máximo por minuto y se libera al pasar el minuto", () => {
    for (let i = 0; i < MAX_PER_MINUTE; i++) expect(checkRateLimit("a", i * 1000)).toEqual({ allowed: true })
    expect(checkRateLimit("a", 10_000)).toEqual({ allowed: false, reason: "minute", retryAfterSeconds: 50 })
    expect(checkRateLimit("a", MINUTE)).toEqual({ allowed: true })
  })

  it("permite hasta el máximo por día y se libera al pasar 24 horas", () => {
    for (let i = 0; i < MAX_PER_DAY; i++) expect(checkRateLimit("a", i * MINUTE)).toEqual({ allowed: true })
    expect(checkRateLimit("a", 60 * MINUTE)).toMatchObject({ allowed: false, reason: "day" })
    expect(checkRateLimit("a", DAY)).toEqual({ allowed: true })
  })

  it("insistir mientras está bloqueado no alarga la espera", () => {
    for (let i = 0; i < MAX_PER_MINUTE; i++) checkRateLimit("a", 0)
    for (let i = 0; i < 20; i++) checkRateLimit("a", 30_000)
    expect(checkRateLimit("a", MINUTE)).toEqual({ allowed: true })
  })

  it("lleva la cuenta de cada visitante por separado", () => {
    for (let i = 0; i < MAX_PER_MINUTE; i++) checkRateLimit("a", 0)
    expect(checkRateLimit("a", 0).allowed).toBe(false)
    expect(checkRateLimit("b", 0).allowed).toBe(true)
  })

  it("un solo visitante no puede gastar la cuota diaria gratuita de Gemini (20)", () => {
    expect(MAX_PER_DAY).toBeLessThan(20 / 2)
  })
})

describe("getVisitor", () => {
  it("usa x-real-ip, después la primera IP de x-forwarded-for", () => {
    expect(getVisitor(new Headers({ "x-real-ip": "1.1.1.1", "x-forwarded-for": "2.2.2.2" }))).toBe("1.1.1.1")
    expect(getVisitor(new Headers({ "x-forwarded-for": "2.2.2.2, 3.3.3.3" }))).toBe("2.2.2.2")
    expect(getVisitor(new Headers())).toBe("unknown")
  })
})

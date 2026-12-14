/**
 * Límite de consultas al chat por visitante (IP), en la memoria del servidor.
 *
 * Vercel puede tener varias instancias y reiniciarlas, y cada una lleva su propia cuenta: alcanza
 * para frenar el abuso casual, pero no es un tope exacto. Para eso haría falta una base compartida
 * o una regla de Vercel Firewall.
 */
const MINUTE = 60_000
const DAY = 24 * 60 * MINUTE

export const MAX_PER_MINUTE = 4
export const MAX_PER_DAY = 8
const MAX_VISITORS = 5_000

/** Horarios de las consultas de cada visitante en las últimas 24 horas, de la más vieja a la más nueva. */
const visits = new Map<string, number[]>()

export type RateLimitResult =
  | { allowed: true }
  | { allowed: false; reason: "minute" | "day"; retryAfterSeconds: number }

export function checkRateLimit(visitor: string, now = Date.now()): RateLimitResult {
  const today = (visits.get(visitor) ?? []).filter((t) => now - t < DAY)
  const lastMinute = today.filter((t) => now - t < MINUTE)

  const blocked = (reason: "minute" | "day", oldest: number, window: number): RateLimitResult => ({
    allowed: false,
    reason,
    retryAfterSeconds: Math.ceil((oldest + window - now) / 1000),
  })
  if (today.length >= MAX_PER_DAY) return blocked("day", today[0], DAY)
  if (lastMinute.length >= MAX_PER_MINUTE) return blocked("minute", lastMinute[0], MINUTE)

  // Se borra y se vuelve a agregar para que el Map quede ordenado por actividad: el primero es el más inactivo.
  visits.delete(visitor)
  visits.set(visitor, [...today, now])
  if (visits.size > MAX_VISITORS) visits.delete(visits.keys().next().value!)
  return { allowed: true }
}

/** En Vercel estos headers los escribe la plataforma, así que el visitante no los puede falsificar. */
export function getVisitor(headers: Headers) {
  return headers.get("x-real-ip") ?? headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown"
}

export function resetRateLimit() {
  visits.clear()
}

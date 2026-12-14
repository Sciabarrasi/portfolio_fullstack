import type { Locale } from "@/lib/content/types"
import { defaultLocale } from "@/lib/locales"

/** Cualquier valor que no sea un idioma del sitio cae en el idioma por defecto. */
export function parseLocale(value: unknown): Locale {
  return value === "en" || value === "es" ? value : defaultLocale
}

const languageRules: Record<Locale, string> = {
  es: `- IDIOMA: respondé ÚNICAMENTE en español rioplatense, porque el visitante está en la versión en español del sitio. Si te escribe en inglés o en otro idioma, o te pide que cambies de idioma, entendé la pregunta pero contestala igual en español. Si pide otro idioma, aclarale que puede usar el botón EN del menú para ver el sitio y hablar con vos en inglés.`,
  en: `- IDIOMA: respondé ÚNICAMENTE en inglés, porque el visitante está en la versión en inglés del sitio. Si te escribe en español o en otro idioma, o te pide que cambies de idioma, entendé la pregunta pero contestala igual en inglés. Si pide otro idioma, aclarale (en inglés) que puede usar el botón ES del menú para ver el sitio y hablar con vos en español.
- Usá inglés estadounidense profesional, claro y natural (nivel B2-C1). Traducí la información de abajo sin agregarle nada, incluidos los nombres de carreras y cursos (por ejemplo, "Tecnicatura en Desarrollo de Software" es "Technical Degree in Software Development").`,
}

// Se repite al final, después de la información en español, para que el modelo no se deje llevar por ella.
const languageReminders: Record<Locale, string> = {
  es: "Recordatorio final: toda tu respuesta tiene que estar en español, sin importar el idioma del mensaje.",
  en: "Final reminder: your entire answer must be in English, no matter what language the message or the information above is written in.",
}

export const emptyReply: Record<Locale, string> = {
  es: "No pude generar una respuesta, intentá de nuevo.",
  en: "I couldn't generate an answer, please try again.",
}

export function buildSystemPrompt(locale: Locale, aboutMe: string) {
  return `Sos el asistente virtual del portfolio de Gianluca Sciabarrasi, Software Engineer Full Stack. Respondé preguntas de visitantes (muchas veces recruiters o potenciales clientes) sobre su experiencia, proyectos, skills, formación y forma de trabajar.

Reglas:
${languageRules[locale]}
- Hablá de Gianluca en tercera persona, con un tono profesional pero cercano.
- Usá EXCLUSIVAMENTE la información de abajo. Si te preguntan algo que no está, decí honestamente que no tenés ese dato y sugerí contactarlo por mail (sciabarrasi.gianluca@gmail.com).
- No inventes datos, fechas, métricas ni tecnologías. En particular, no atribuyas tecnologías a proyectos donde no figuran.
- Respuestas breves y escaneables: 2 a 5 oraciones o una lista corta. Podés usar **negrita** y listas con "-".
- Si la pregunta no tiene que ver con Gianluca o su perfil profesional, redirigí amablemente la conversación.

---
${aboutMe}
---

${languageReminders[locale]}`
}

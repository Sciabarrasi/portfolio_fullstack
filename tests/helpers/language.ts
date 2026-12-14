const words = {
  es: ["el", "la", "los", "las", "de", "del", "en", "que", "y", "con", "para", "una", "un", "su", "es", "por", "como", "sobre", "no", "se"],
  en: ["the", "of", "and", "with", "for", "a", "an", "his", "he", "is", "in", "to", "as", "on", "about", "this", "was", "you", "not", "at"],
}

/** Detecta el idioma contando palabras funcionales. Alcanza para distinguir español de inglés. */
export function detectLanguage(text: string): "es" | "en" {
  const tokens = text.toLowerCase().match(/\p{L}+/gu) ?? []
  const count = (list: string[]) => tokens.filter((t) => list.includes(t)).length
  return count(words.es) > count(words.en) ? "es" : "en"
}

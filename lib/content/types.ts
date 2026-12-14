export type Locale = "es" | "en"

/** Título con una parte resaltada: `before` + `highlight` + `after`. */
export type HighlightedText = { before: string; highlight: string; after: string }

type Heading = { eyebrow: string; title: string; description: string }

export type Experience = {
  role: string
  company: string
  client: string
  clientDescription: string
  period: string
  modality: string
  bullets: string[]
  stack: readonly string[]
}

export type Project = {
  slug: string
  name: string
  client: string
  category: string
  period: string
  problem: string
  solution: string
  impact: { value: string; label: string }
  highlights: string[]
  stack?: readonly string[]
  repo?: string
}

export type Education = {
  title: string
  place: string
  period: string
  note?: string
  current?: boolean
  certificate?: string
}

/** Todo el texto visible del sitio. Cada idioma tiene que completarlo entero. */
export type Content = {
  locale: Locale
  meta: { title: string; description: string; ogDescription: string; ogLocale: string }
  role: string
  navItems: { id: string; label: string }[]
  impactStats: { value: string; label: string }[]
  about: { paragraphs: string[]; principles: { title: string; text: string }[] }
  experiences: Experience[]
  recommendation: { date: string; summary: string }
  projects: Project[]
  skillGroups: { category: string; skills: string[] }[]
  education: Education[]
  languages: { name: string; level: string }[]
  suggestedQuestions: string[]
  ui: {
    skipToContent: string
    footer: string
    header: {
      mainNav: string
      mobileNav: string
      openMenu: string
      closeMenu: string
      cv: string
      /** Botón que lleva a la versión en el otro idioma. */
      switchLabel: string
      switchDescription: string
    }
    hero: {
      available: string
      greeting: string
      headline: HighlightedText
      intro: string
      askAi: string
      downloadCv: string
      photoAlt: string
      lastRole: string
    }
    about: { eyebrow: string; title: HighlightedText }
    experience: Heading & {
      forClient: string
      technologies: string
      letter: string
      readLetter: string
    }
    projects: Heading & { problem: string; solution: string; impact: string; viewCode: string }
    stack: Heading
    education: Heading & { languages: string; viewCertificate: string; newTab: string }
    assistant: { eyebrow: string; title: HighlightedText; description: string; features: string[] }
    contact: {
      eyebrow: string
      title: string
      description: string
      emailMe: string
      copyEmail: string
      copied: string
      resume: string
      resumeDetail: string
    }
    chat: {
      name: string
      status: string
      dialogLabel: string
      open: string
      close: string
      launcher: string
      greeting: string
      typing: string
      placeholder: string
      inputLabel: string
      reset: string
      send: string
      disclaimer: string
      /** Mensajes según el código de error de /api/chat; `generic` para cualquier otro. */
      errors: { generic: string; too_fast: string; daily_limit: string; quota: string }
    }
  }
}

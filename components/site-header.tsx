"use client"

import { useEffect, useState } from "react"
import { Download, Languages, Menu, X } from "lucide-react"
import { localePaths } from "@/lib/locales"
import { cn } from "@/lib/utils"
import { useContent } from "@/components/content-provider"
import { profile } from "@/lib/content/shared"

export function SiteHeader() {
  const { locale, navItems, ui } = useContent()
  const t = ui.header
  const [active, setActive] = useState<string>("")
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const sections = ["inicio", ...navItems.map((item) => item.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: "-35% 0px -55% 0px" },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [navItems])

  // El cambio de idioma mantiene la sección que se está leyendo: los ids son los mismos.
  const otherLocale = locale === "es" ? "en" : "es"
  const otherLocaleHref =
    localePaths[otherLocale] + (active && active !== "inicio" ? `#${active}` : "")

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled || menuOpen
          ? "border-b border-border/70 bg-background/85 backdrop-blur-md"
          : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#inicio" aria-label={`${profile.firstName} ${profile.lastName}`} className="flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
          <span className="flex size-9 items-center justify-center rounded-lg border border-primary/40 bg-primary/10 font-display text-sm font-bold text-primary">
            {profile.initials}
          </span>
          <span className="hidden font-display text-sm font-semibold whitespace-nowrap sm:inline lg:hidden xl:inline">
            {profile.firstName} {profile.lastName}
          </span>
        </a>

        <nav aria-label={t.mainNav} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-sm whitespace-nowrap transition-colors",
                    active === item.id
                      ? "bg-surface-2 text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={otherLocaleHref}
            hrefLang={otherLocale}
            lang={otherLocale}
            aria-label={`${t.switchLabel} – ${t.switchDescription}`}
            title={t.switchDescription}
            className="inline-flex items-center gap-2 rounded-full border border-border-strong px-3.5 py-2 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
          >
            <Languages className="size-4" aria-hidden="true" />
            {t.switchLabel}
          </a>
          <a
            href={profile.cv}
            download
            className="hidden items-center gap-2 rounded-full border border-border-strong px-4 py-2 text-sm font-medium transition-colors hover:border-primary hover:text-primary sm:inline-flex"
          >
            <Download className="size-4" />
            {t.cv}
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="rounded-lg p-2 text-foreground transition-colors hover:bg-surface-2 lg:hidden"
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" aria-label={t.mobileNav} className="border-t border-border lg:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-3 sm:px-8">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "block rounded-lg px-3 py-3 text-base transition-colors",
                    active === item.id ? "bg-surface-2 text-foreground" : "text-muted-foreground",
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="mt-2 sm:hidden">
              <a
                href={profile.cv}
                download
                className="flex items-center justify-center gap-2 rounded-lg border border-border-strong px-3 py-3 text-base font-medium"
              >
                <Download className="size-4" />
                {ui.hero.downloadCv}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}

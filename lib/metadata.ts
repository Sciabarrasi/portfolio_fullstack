import type { Metadata, Viewport } from "next"
import type { Content } from "@/lib/content/types"

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000"

export function buildMetadata({ locale, meta }: Content): Metadata {
  const path = locale === "es" ? "/" : "/en"
  return {
    metadataBase: new URL(siteUrl),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: path,
      languages: { es: "/", en: "/en", "x-default": "/" },
    },
    openGraph: {
      title: meta.title,
      description: meta.ogDescription,
      url: path,
      images: ["/profile.jpg"],
      locale: meta.ogLocale,
      type: "website",
    },
  }
}

export const siteViewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#151b23",
}

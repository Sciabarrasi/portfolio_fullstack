import type { Metadata, Viewport } from "next"
import type { Content } from "@/lib/content/types"
import { defaultLocale, localePaths } from "@/lib/locales"

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000"

export function buildMetadata({ locale, meta }: Content): Metadata {
  const path = localePaths[locale]
  return {
    metadataBase: new URL(siteUrl),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: path,
      languages: { ...localePaths, "x-default": localePaths[defaultLocale] },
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

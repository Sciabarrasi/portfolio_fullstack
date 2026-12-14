import { RootShell } from "@/components/root-shell"
import { es } from "@/lib/content/es"
import { buildMetadata, siteViewport } from "@/lib/metadata"

export const metadata = buildMetadata(es)
export const viewport = siteViewport

export default function SpanishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootShell content={es}>{children}</RootShell>
}

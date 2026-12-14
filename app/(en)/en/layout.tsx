import { RootShell } from "@/components/root-shell"
import { en } from "@/lib/content/en"
import { buildMetadata, siteViewport } from "@/lib/metadata"

export const metadata = buildMetadata(en)
export const viewport = siteViewport

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootShell content={en}>{children}</RootShell>
}

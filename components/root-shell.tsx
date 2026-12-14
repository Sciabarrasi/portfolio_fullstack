import { Analytics } from "@vercel/analytics/next"
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google"
import { ChatProvider } from "@/components/chat/chat-provider"
import { ContentProvider } from "@/components/content-provider"
import type { Content } from "@/lib/content/types"
import "@/app/globals.css"

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" })
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage" })

/** <html> y <body> compartidos por los layouts raíz de cada idioma. */
export function RootShell({ content, children }: { content: Content; children: React.ReactNode }) {
  return (
    <html lang={content.locale} className={`${geistSans.variable} ${geistMono.variable} ${bricolage.variable}`}>
      <body className="font-sans">
        <ContentProvider content={content}>
          <ChatProvider>{children}</ChatProvider>
        </ContentProvider>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}

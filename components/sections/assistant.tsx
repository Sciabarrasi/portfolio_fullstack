import { Sparkles } from "lucide-react"
import { ChatWindow } from "@/components/chat/chat-window"
import { Highlighted } from "@/components/highlighted"
import type { Content } from "@/lib/content/types"
import { SectionHeading } from "./section-heading"

export function Assistant({ content }: { content: Content }) {
  const t = content.ui.assistant

  return (
    <section id="asistente" className="py-20 sm:py-24">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <SectionHeading
            eyebrow={t.eyebrow}
            title={<Highlighted text={t.title} />}
            description={t.description}
          />
          <ul className="-mt-4 space-y-2 text-sm text-muted-foreground">
            {t.features.map((feature) => (
              <li key={feature} className="flex items-center gap-2">
                <Sparkles className="size-4 shrink-0 text-primary" /> {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="card flex h-[560px] flex-col overflow-hidden sm:h-[600px]">
          <div className="flex items-center gap-2.5 border-b border-border px-5 py-3.5">
            <span className="flex size-2 rounded-full bg-primary" />
            <p className="text-sm font-medium">{content.ui.chat.name}</p>
          </div>
          <ChatWindow className="flex-1" />
        </div>
      </div>
    </section>
  )
}

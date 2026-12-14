import type { HighlightedText } from "@/lib/content/types"

export function Highlighted({ text }: { text: HighlightedText }) {
  return (
    <>
      {text.before}
      <span className="text-primary">{text.highlight}</span>
      {text.after}
    </>
  )
}

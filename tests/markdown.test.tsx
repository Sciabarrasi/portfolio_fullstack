import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import { Markdown } from "@/components/chat/markdown"

const html = (md: string) => renderToStaticMarkup(<Markdown content={md} />).replace(/ class="[^"]*"/g, "")

describe("Markdown", () => {
  it("renderiza negrita, itálica y código", () => {
    expect(html("**a** *b* `c`")).toContain("<strong>a</strong> <em>b</em> <code>c</code>")
  })

  it("agrupa listas con viñetas y numeradas", () => {
    expect(html("- a\n- b")).toContain("<ul><li>a</li><li>b</li></ul>")
    expect(html("1. a\n2. b")).toContain("<ol><li>a</li><li>b</li></ol>")
  })

  it("separa párrafos y quita los # de los títulos", () => {
    expect(html("## Hola\n\nchau")).toContain("<p>Hola</p><p>chau</p>")
  })

  it("no ejecuta HTML que venga en la respuesta", () => {
    expect(html("<script>alert(1)</script>")).not.toContain("<script>")
  })
})

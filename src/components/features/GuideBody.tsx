import { BulletList } from "@/components/ui"

type GuideBlock =
  | { kind: "heading"; text: string; key: string }
  | { kind: "paragraph"; text: string; key: string }
  | { kind: "list"; items: string[]; key: string }

const SECTION_HEADING_PREFIX = "## "
const TITLE_HEADING_PREFIX = "# "
const LIST_ITEM_PREFIX = "- "

function parseGuideBody(body: string): GuideBlock[] {
  const blocks: GuideBlock[] = []
  body
    .split("\n")
    .map((line) => line.trim())
    .forEach((line, index) => {
      const key = String(index)
      if (line.length === 0 || line.startsWith(TITLE_HEADING_PREFIX)) {
        return
      }
      if (line.startsWith(SECTION_HEADING_PREFIX)) {
        blocks.push({ kind: "heading", text: line.slice(SECTION_HEADING_PREFIX.length), key })
        return
      }
      if (line.startsWith(LIST_ITEM_PREFIX)) {
        const previous = blocks.at(-1)
        const item = line.slice(LIST_ITEM_PREFIX.length)
        if (previous?.kind === "list") {
          previous.items.push(item)
        } else {
          blocks.push({ kind: "list", items: [item], key })
        }
        return
      }
      blocks.push({ kind: "paragraph", text: line, key })
    })
  return blocks
}

export function GuideBody({ body }: { body: string }) {
  return (
    <div className="flex max-w-prose flex-col gap-5">
      {parseGuideBody(body).map((block) => {
        if (block.kind === "heading") {
          return (
            <h2
              key={block.key}
              className="mt-4 flex items-center gap-3 font-display text-lg font-semibold uppercase tracking-heading text-ink first:mt-0"
            >
              <span aria-hidden className="h-4 w-1 bg-neon shadow-neon" />
              {block.text}
            </h2>
          )
        }
        if (block.kind === "list") {
          return <BulletList key={block.key} items={block.items} size="base" />
        }
        return (
          <p key={block.key} className="text-base leading-[1.85] text-ink-dim">
            {block.text}
          </p>
        )
      })}
    </div>
  )
}

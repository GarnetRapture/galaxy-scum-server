import type { LucideIcon } from "lucide-react"
import type { LocalizedText } from "@/shared/types"

export type ScumWikiHubSection = {
  id: string
  title: LocalizedText
  sourceTitle: string
  sourceUrl: string
  icon: LucideIcon
  summary: LocalizedText
  bullets: LocalizedText[]
}

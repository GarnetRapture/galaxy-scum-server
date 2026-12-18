import type { LucideIcon } from "lucide-react"
import { InfoListCard } from "@/components/ui"
import type { KnowledgeSection } from "@/domains/galaxy-server/content/types"
import { useLanguage } from "@/i18n"
import { SourceList } from "./SourceList"

export type KnowledgeCardProps = {
  section: KnowledgeSection
  eyebrow?: string
  icon?: LucideIcon
}

export function KnowledgeCard({ section, eyebrow, icon }: KnowledgeCardProps) {
  const { pick } = useLanguage()

  return (
    <InfoListCard
      icon={icon}
      eyebrow={eyebrow}
      title={pick(section.title)}
      description={pick(section.summary)}
      items={section.points.map((point) => pick(point))}
    >
      <SourceList sourceIds={section.sourceIds} />
    </InfoListCard>
  )
}

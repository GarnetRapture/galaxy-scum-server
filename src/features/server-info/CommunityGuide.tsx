import { Hash, Megaphone, Route, ScrollText } from "lucide-react"
import { ScrollTimeline } from "@/components/motion"
import { Card, CardContent, InfoListCard, Readout, ReadoutList, SectionHeading } from "@/components/ui"
import type { ServerInfoSection } from "@/domains/galaxy-server/server-info/types"
import { useLanguage } from "@/i18n"
import { GALAXY_SERVER } from "@/shared/types/constants"

export function CommunityGuide({ info }: { info: ServerInfoSection }) {
  const { t, pick } = useLanguage()

  return (
    <div className="grid gap-12 lg:grid-cols-2">
      <div className="flex flex-col gap-8">
        <SectionHeading as="h3" eyebrow={t("serverInfo.join.kicker")} title={t("serverInfo.join.title")} icon={Route} />
        <ScrollTimeline
          steps={info.joinProcess.map((step) => ({ id: step.id, title: pick(step.title), description: pick(step.description) }))}
        />
      </div>
      <div className="flex flex-col gap-8">
        <SectionHeading as="h3" eyebrow={t("serverInfo.channels.kicker")} title={t("serverInfo.channels.title")} icon={Hash} />
        <Card>
          <CardContent>
            <ReadoutList>
              {info.discordChannels.map((channel) => (
                <Readout key={channel.id} label={pick(channel.name)} value={pick(channel.purpose)} />
              ))}
            </ReadoutList>
          </CardContent>
        </Card>
        <InfoListCard
          icon={Megaphone}
          eyebrow={t("serverInfo.notice.kicker")}
          title={GALAXY_SERVER.NOTICE_AUTHOR}
          description={t("serverInfo.notice.contact", { method: pick(info.notice.contactMethod) })}
          items={info.notice.responsibilities.map((responsibility) => pick(responsibility))}
        />
        <div className="grid gap-5">
          {info.ruleGroups.map((group) => (
            <InfoListCard key={group.id} icon={ScrollText} title={pick(group.category)} items={group.rules.map((rule) => pick(rule))} />
          ))}
        </div>
      </div>
    </div>
  )
}

import { useQuery } from "@tanstack/react-query"
import { Car, Gauge, History, MapPinned, Shield, ShieldAlert, SlidersHorizontal, Users } from "lucide-react"
import { AnimatedList } from "@/components/motion"
import { KnowledgeCard, RuleCard, SourceList } from "@/components/features"
import {
  Alert,
  AlertDescription,
  CopyField,
  HeaderMedia,
  InfoListCard,
  PageHeader,
  Section,
  SectionHeading,
} from "@/components/ui"
import { versionKnowledge } from "@/data/current-version.data"
import { contentImages, galaxyRules } from "@/data/galaxy-wiki-content.data"
import { PageMeta } from "@/features/layout/PageMeta"
import { PageSkeleton } from "@/features/loading/LoadingSkeleton"
import { CommunityGuide } from "@/features/server-info/CommunityGuide"
import { FarmingZoneGrid } from "@/features/server-info/FarmingZoneGrid"
import { ServerProgramGrid } from "@/features/server-info/ServerProgramGrid"
import { DiscordCta } from "@/features/server-landing/DiscordCta"
import { ServerInfoCard } from "@/features/server-landing/ServerInfoCard"
import { PatchTimeline } from "@/features/version-status/PatchTimeline"
import { ServerSettingsTable } from "@/features/version-status/ServerSettingsTable"
import { useLanguage } from "@/i18n"
import { galaxyServerInfoQuery } from "@/shared/api/galaxy-server"
import { GALAXY_SERVER } from "@/shared/types/constants"

const SERVER_CONTROL_HIGHLIGHT_IDS: readonly string[] = ["server-controls", "wildlife"]

export function ServerInfoPage() {
  const { t, pick } = useLanguage()
  const { data: info, isPending, isError } = useQuery(galaxyServerInfoQuery)
  const [, headerImage] = contentImages
  const controlHighlights = versionKnowledge.highlights.filter((section) => SERVER_CONTROL_HIGHLIGHT_IDS.includes(section.id))
  const summaryTiles = [
    { id: "pve", icon: Shield, title: t("serverInfo.pveTitle"), description: t("serverInfo.pveDesc") },
    { id: "squad", icon: Users, title: t("serverInfo.squadPolicy"), description: t("serverInfo.squadPolicyDesc") },
    { id: "vehicle", icon: Car, title: t("serverInfo.vehicleCare"), description: t("serverInfo.vehicleCareDesc") },
  ]

  return (
    <>
      <PageMeta route="serverInfo" />
      <PageHeader
        eyebrow={t("serverInfo.kicker")}
        title={t("serverInfo.title")}
        description={t("serverInfo.subtitle")}
        media={headerImage === undefined ? undefined : <HeaderMedia src={headerImage.src} alt={pick(headerImage.alt)} />}
      >
        <CopyField
          value={GALAXY_SERVER.SERVER_ADDRESS}
          label={t("common.serverAddress")}
          copyLabel={t("common.copy")}
          copiedLabel={t("common.copied")}
          failedLabel={t("common.copyFailed")}
        />
      </PageHeader>

      <Section>
        <AnimatedList
          className="grid gap-5 md:grid-cols-3"
          items={summaryTiles.map((tile) => ({
            id: tile.id,
            content: <InfoListCard icon={tile.icon} title={tile.title} description={tile.description} />,
          }))}
        />
        <ServerInfoCard />
      </Section>

      <Section>
        <SectionHeading
          eyebrow={t("serverInfo.programs.kicker")}
          title={t("serverInfo.programs.title")}
          description={t("serverInfo.programs.description")}
          icon={Gauge}
        />
        {isPending ? (
          <PageSkeleton />
        ) : isError ? (
          <Alert tone="red">
            <AlertDescription>{t("serverInfo.loadError")}</AlertDescription>
          </Alert>
        ) : (
          <>
            <ServerProgramGrid info={info} />
            <SectionHeading as="h3" eyebrow={t("serverInfo.farming.kicker")} title={t("serverInfo.farming.title")} icon={MapPinned} />
            <FarmingZoneGrid areas={info.farmingAreas} />
            <CommunityGuide info={info} />
            <SourceList sourceIds={info.meta.sourceIds} detailed />
          </>
        )}
      </Section>

      <Section>
        <SectionHeading eyebrow={t("serverInfo.rulesKicker")} title={t("serverInfo.rulesTitle")} icon={ShieldAlert} />
        <AnimatedList
          className="grid gap-4 lg:grid-cols-2"
          items={galaxyRules.map((rule, index) => ({ id: rule.id, content: <RuleCard rule={rule} index={index} /> }))}
        />
      </Section>

      <Section>
        <SectionHeading
          eyebrow={versionKnowledge.version}
          title={t("serverInfo.settingsTitle")}
          description={t("serverInfo.settingsDescription")}
          icon={SlidersHorizontal}
        />
        <ServerSettingsTable />
        <div className="grid gap-5 lg:grid-cols-2">
          {controlHighlights.map((section) => (
            <KnowledgeCard key={section.id} section={section} eyebrow={versionKnowledge.version} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow={t("serverInfo.patchKicker")} title={t("serverInfo.patchTitle")} icon={History} />
        <PatchTimeline />
      </Section>

      <Section className="pt-0">
        <DiscordCta />
      </Section>
    </>
  )
}

export default ServerInfoPage

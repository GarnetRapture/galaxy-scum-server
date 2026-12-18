import { Crosshair, Gauge, MapPinned, PawPrint } from "lucide-react"
import { SourceList } from "@/components/features"
import { AnimatedList } from "@/components/motion"
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
  InfoListCard,
  Readout,
  ReadoutList,
  SectionHeading,
  Tag,
  ZoneCard,
} from "@/components/ui"
import { scumGameOverview } from "@/data/scum-game-info"
import { useLanguage } from "@/i18n"
import { DANGER_LEVELS } from "@/shared/types"

export function GameOverviewPanel() {
  const { t, pick, formatDate, formatNumber } = useLanguage()
  const overview = scumGameOverview

  return (
    <div className="flex flex-col gap-12">
      <Card surface="strong">
        <CardContent className="gap-6 p-8">
          <CardTitle className="text-title">{overview.title}</CardTitle>
          <CardDescription className="text-base">{pick(overview.description)}</CardDescription>
          <ReadoutList className="sm:grid-cols-3 lg:grid-cols-5">
            <Readout label={t("wiki.game.developer")} value={overview.developer} />
            <Readout label={t("wiki.game.publisher")} value={overview.publisher} />
            <Readout label={t("wiki.game.platform")} value={pick(overview.platform)} />
            <Readout label={t("wiki.game.genre")} value={pick(overview.genre)} />
            <Readout label={t("wiki.game.releaseDate")} value={formatDate(overview.releaseDate)} mono />
          </ReadoutList>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-8">
        <SectionHeading as="h3" eyebrow={t("wiki.game.mechanicsKicker")} title={t("wiki.game.mechanicsTitle")} icon={Gauge} />
        <AnimatedList
          className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
          items={overview.coreMechanics.map((mechanic) => ({
            id: mechanic.id,
            content: (
              <InfoListCard eyebrow={t(`wiki.importance.${mechanic.importance}`)} title={pick(mechanic.name)} description={pick(mechanic.description)} />
            ),
          }))}
        />
      </div>

      <div className="flex flex-col gap-8">
        <SectionHeading as="h3" eyebrow={t("wiki.game.locationsKicker")} title={t("wiki.game.locationsTitle")} icon={MapPinned} />
        <AnimatedList
          className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
          items={overview.locations.map((location) => ({
            id: location.id,
            content: (
              <ZoneCard
                name={pick(location.name)}
                tier={pick(location.tier)}
                description={pick(location.description)}
                danger={location.danger}
                dangerLabel={t("common.dangerLevel", { level: formatNumber(location.danger), max: formatNumber(DANGER_LEVELS.length) })}
                facts={[
                  { label: t("wiki.game.resources"), items: location.resources.map((resource) => pick(resource)) },
                  { label: t("wiki.game.threats"), items: location.threats.map((threat) => pick(threat)) },
                ]}
              />
            ),
          }))}
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="grid gap-5">
          {overview.weaponTypes.map((group) => (
            <InfoListCard key={group.id} icon={Crosshair} title={pick(group.category)} items={group.examples.map((example) => pick(example))} />
          ))}
        </div>
        <Card interactive className="h-full">
          <CardContent>
            <p className="flex items-center gap-2 font-mono text-eyebrow uppercase text-neon">
              <PawPrint aria-hidden className="size-4" />
              {t("wiki.game.animalsKicker")}
            </p>
            <CardTitle className="text-lg">{t("wiki.game.animalsTitle", { count: formatNumber(overview.animals.length) })}</CardTitle>
            <div className="flex flex-wrap gap-2">
              {overview.animals.map((animal) => (
                <Tag key={animal.en}>{pick(animal)}</Tag>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <SourceList sourceIds={overview.meta.sourceIds} detailed />
    </div>
  )
}

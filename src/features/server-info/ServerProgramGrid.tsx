import { BookOpen, Car, Package } from "lucide-react"
import { InfoListCard, Readout, ReadoutList } from "@/components/ui"
import type { ServerInfoSection } from "@/domains/galaxy-server/server-info/types"
import { useLanguage } from "@/i18n"

export function ServerProgramGrid({ info }: { info: ServerInfoSection }) {
  const { t, pick } = useLanguage()

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <InfoListCard
        icon={Package}
        title={t("serverInfoCard.welcomePack")}
        description={pick(info.welcomePack.description)}
        items={info.welcomePack.items.map((item) => pick(item))}
      />
      <InfoListCard icon={Car} title={t("serverInfoCard.vehicleRental")} description={pick(info.vehicleRental.description)}>
        <ReadoutList className="sm:grid-cols-1">
          <Readout label={t("serverInfo.programs.process")} value={pick(info.vehicleRental.process)} />
          <Readout label={t("serverInfo.programs.returnPolicy")} value={pick(info.vehicleRental.returnPolicy)} />
        </ReadoutList>
      </InfoListCard>
      <InfoListCard
        icon={BookOpen}
        title={t("serverInfoCard.newbieCare")}
        description={pick(info.newbieCare.description)}
        items={info.newbieCare.topics.map((topic) => pick(topic))}
      >
        <ReadoutList>
          <Readout label={t("serverInfo.programs.duration")} value={pick(info.newbieCare.duration)} />
          <Readout label={t("serverInfo.programs.process")} value={pick(info.newbieCare.process)} />
        </ReadoutList>
      </InfoListCard>
    </div>
  )
}

import { ClipboardList } from "lucide-react"
import { Alert, AlertDescription, AlertTitle, Badge, Card, CardContent, Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui"
import { scumMissionRefreshNotes, scumMissionSource, scumMissionTraderSections } from "@/data/scum-missions.data"
import { useLanguage } from "@/i18n"

export function MissionBoard() {
  const { t, pick, formatNumber } = useLanguage()
  const [firstTrader] = scumMissionTraderSections

  return (
    <section className="flex flex-col gap-6" aria-labelledby="mission-board-title">
      <div className="flex flex-wrap items-center gap-3">
        <h2 id="mission-board-title" className="font-display text-title font-bold uppercase text-ink">
          {t("guides.missionSectionTitle")}
        </h2>
        <Badge tone="neon">{t("guides.traderCount", { count: formatNumber(scumMissionSource.traderCount) })}</Badge>
        <Badge tone="violet">{t("guides.missionLineCount", { count: formatNumber(scumMissionSource.missionLineCount) })}</Badge>
        <Badge tone="muted">{t("guides.extractedAt", { date: scumMissionSource.extractedAt })}</Badge>
      </div>
      <Alert tone="violet">
        <ClipboardList aria-hidden />
        <AlertTitle>{scumMissionSource.fileName}</AlertTitle>
        <AlertDescription>
          <ul className="mt-2 grid gap-1.5">
            {scumMissionRefreshNotes.map((note) => (
              <li key={note.en}>{pick(note)}</li>
            ))}
          </ul>
        </AlertDescription>
      </Alert>
      {firstTrader === undefined ? null : (
        <Tabs defaultValue={firstTrader.id}>
          <TabsList>
            {scumMissionTraderSections.map((section) => (
              <TabsTrigger key={section.id} value={section.id}>
                {section.traderName}
                <span className="font-mono opacity-70">{formatNumber(section.missions.length)}</span>
              </TabsTrigger>
            ))}
          </TabsList>
          {scumMissionTraderSections.map((section) => (
            <TabsContent key={section.id} value={section.id}>
              <Card>
                <CardContent>
                  <ol className="grid gap-2">
                    {section.missions.map((mission, index) => (
                      <li
                        key={`${section.id}-${String(index)}`}
                        className="grid grid-cols-[3rem_1fr] gap-3 border-b border-line pb-2 text-sm leading-relaxed text-ink-dim last:border-0"
                      >
                        <span className="font-mono text-xs text-neon">{String(index + 1).padStart(3, "0")}</span>
                        {pick(mission)}
                      </li>
                    ))}
                  </ol>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      )}
    </section>
  )
}

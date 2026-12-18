import { ChevronRight, Lightbulb, ListChecks } from "lucide-react"
import { SourceList } from "@/components/features"
import { MotionButton } from "@/components/motion"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  BulletList,
  Button,
  Card,
  CardContent,
  CardTitle,
  ChecklistItem,
  InfoListCard,
  Progress,
} from "@/components/ui"
import type { OnboardingStep } from "@/domains/scum/beginner/types"
import { useLanguage } from "@/i18n"
import { objectiveKeyOf } from "@/shared/store/onboarding-progress"

export type OnboardingStepPanelProps = {
  step: OnboardingStep
  position: number
  total: number
  completed: boolean
  isLast: boolean
  checkedObjectiveKeys: readonly string[]
  onObjectiveChange: (objectiveKey: string, checked: boolean) => void
  onComplete: () => void
}

export function OnboardingStepPanel({
  step,
  position,
  total,
  completed,
  isLast,
  checkedObjectiveKeys,
  onObjectiveChange,
  onComplete,
}: OnboardingStepPanelProps) {
  const { t, pick, formatNumber } = useLanguage()

  return (
    <Card surface="strong" frame>
      <CardContent className="gap-8 p-8">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-eyebrow uppercase text-neon">
              {t("beginner.progressCount", { current: formatNumber(position), total: formatNumber(total) })}
            </p>
            <Badge tone="violet">{pick(step.duration)}</Badge>
            {completed ? <Badge tone="green">{t("beginner.completedBadge")}</Badge> : null}
          </div>
          <CardTitle className="text-title">{pick(step.title)}</CardTitle>
          <Progress value={(position / total) * 100} label={t("beginner.progress")} />
        </div>

        <div className="flex flex-col gap-3">
          <p className="flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-label text-ink">
            <ListChecks aria-hidden className="size-4 text-neon" />
            {t("beginner.objectives")}
          </p>
          <div className="grid gap-2">
            {step.objectives.map((objective) => {
              const objectiveKey = objectiveKeyOf(step.id, objective)
              return (
                <ChecklistItem
                  key={objectiveKey}
                  label={pick(objective)}
                  checked={checkedObjectiveKeys.includes(objectiveKey)}
                  onCheckedChange={(checked) => onObjectiveChange(objectiveKey, checked)}
                />
              )
            })}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {step.sections.map((section) => (
            <InfoListCard key={section.heading.en} title={pick(section.heading)} items={section.items.map((item) => pick(item))} />
          ))}
        </div>

        <Alert tone="neon">
          <Lightbulb aria-hidden />
          <AlertTitle>{t("beginner.galaxyTips")}</AlertTitle>
          <AlertDescription>
            <BulletList items={step.tips.map((tip) => pick(tip))} className="mt-2" />
          </AlertDescription>
        </Alert>

        <SourceList sourceIds={step.meta.sourceIds} />

        <MotionButton className="self-start">
          <Button variant="primary" size="lg" onClick={onComplete}>
            {completed && !isLast ? t("beginner.next") : t("beginner.complete")}
            <ChevronRight aria-hidden />
          </Button>
        </MotionButton>
      </CardContent>
    </Card>
  )
}

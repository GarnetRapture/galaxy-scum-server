import { AnimatePresence, motion } from "motion/react"
import { Progress } from "@/components/ui"
import type { OnboardingStep } from "@/domains/scum/beginner/types"
import { useLanguage } from "@/i18n"
import { EASE_CYBER } from "@/shared/motion/tokens"
import { useOnboardingProgressStore } from "@/shared/store/onboarding-progress"
import { toast } from "@/shared/utils/toast"
import { OnboardingStepNav } from "./OnboardingStepNav"
import { OnboardingStepPanel } from "./OnboardingStepPanel"

export function OnboardingWorkspace({ steps }: { steps: readonly OnboardingStep[] }) {
  const { t, pick, formatNumber } = useLanguage()
  const currentStepId = useOnboardingProgressStore((state) => state.currentStepId)
  const completedStepIds = useOnboardingProgressStore((state) => state.completedStepIds)
  const checkedObjectiveKeys = useOnboardingProgressStore((state) => state.checkedObjectiveKeys)
  const selectStep = useOnboardingProgressStore((state) => state.selectStep)
  const completeStep = useOnboardingProgressStore((state) => state.completeStep)
  const setObjectiveChecked = useOnboardingProgressStore((state) => state.setObjectiveChecked)

  const activeIndex = Math.max(
    0,
    steps.findIndex((step) => step.id === currentStepId),
  )
  const activeStep = steps[activeIndex]
  if (activeStep === undefined) {
    return null
  }
  const nextStep = steps[activeIndex + 1]
  const completedCount = steps.filter((step) => completedStepIds.includes(step.id)).length

  const handleComplete = () => {
    completeStep(activeStep.id, nextStep?.id ?? null)
    if (nextStep === undefined) {
      toast.success(t("beginner.toastAllDoneTitle"), t("beginner.toastAllDoneDesc"))
      return
    }
    toast.success(t("beginner.toastStepDoneTitle", { step: pick(activeStep.title) }), t("beginner.toastStepDoneDesc"))
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[20rem_minmax(0,1fr)]">
      <div className="flex flex-col gap-4 lg:sticky lg:top-28">
        <Progress value={(completedCount / steps.length) * 100} label={t("beginner.progress")} />
        <p className="font-mono text-xs uppercase tracking-label text-ink-dim">
          {t("beginner.completedCount", { completed: formatNumber(completedCount), total: formatNumber(steps.length) })}
        </p>
        <OnboardingStepNav steps={steps} activeStepId={activeStep.id} completedStepIds={completedStepIds} onSelect={selectStep} />
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeStep.id}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.45, ease: EASE_CYBER }}
          className="min-w-0"
        >
          <OnboardingStepPanel
            step={activeStep}
            position={activeIndex + 1}
            total={steps.length}
            completed={completedStepIds.includes(activeStep.id)}
            isLast={nextStep === undefined}
            checkedObjectiveKeys={checkedObjectiveKeys}
            onObjectiveChange={setObjectiveChecked}
            onComplete={handleComplete}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

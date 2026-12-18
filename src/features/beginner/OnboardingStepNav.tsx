import { CheckCircle2, Circle, CircleDot } from "lucide-react"
import { motion } from "motion/react"
import type { OnboardingStep } from "@/domains/scum/beginner/types"
import { useLanguage } from "@/i18n"
import { EASE_CYBER } from "@/shared/motion/tokens"
import { cn } from "@/shared/utils/cn"

export type OnboardingStepNavProps = {
  steps: readonly OnboardingStep[]
  activeStepId: string
  completedStepIds: readonly string[]
  onSelect: (stepId: string) => void
}

export function OnboardingStepNav({ steps, activeStepId, completedStepIds, onSelect }: OnboardingStepNavProps) {
  const { t, pick, formatNumber } = useLanguage()

  return (
    <nav aria-label={t("beginner.stepNavLabel")}>
      <ol className="grid gap-2">
        {steps.map((step) => {
          const active = step.id === activeStepId
          const completed = completedStepIds.includes(step.id)
          const Icon = completed ? CheckCircle2 : active ? CircleDot : Circle
          return (
            <li key={step.id}>
              <button
                type="button"
                aria-current={active ? "step" : undefined}
                onClick={() => onSelect(step.id)}
                className={cn(
                  "cy-chamfer cy-chamfer-sm relative flex w-full cursor-pointer items-start gap-3 px-4 py-3 text-left ring-1 ring-inset transition-colors duration-300 ease-cyber",
                  active ? "text-void ring-neon" : "bg-deep/60 text-ink-dim ring-line hover:text-neon",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="onboarding-step-active"
                    aria-hidden
                    className="absolute inset-0 bg-neon"
                    transition={{ duration: 0.4, ease: EASE_CYBER }}
                  />
                ) : null}
                <Icon aria-hidden className={cn("relative mt-0.5 size-5 shrink-0", completed && !active && "text-neon-green")} />
                <span className="relative flex flex-col gap-0.5">
                  <span className="font-mono text-xs uppercase tracking-label opacity-80">
                    {t("beginner.stepLabel", { step: formatNumber(step.step), duration: pick(step.duration) })}
                  </span>
                  <span className="text-sm font-semibold">{pick(step.title)}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

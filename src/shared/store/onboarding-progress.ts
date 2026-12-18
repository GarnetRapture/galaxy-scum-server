import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { OnboardingProgress } from "@/domains/scum/beginner/types"
import type { LocalizedText } from "@/shared/types"

export function objectiveKeyOf(stepId: string, objective: LocalizedText): string {
  return `${stepId}:${objective.en}`
}

export const EMPTY_ONBOARDING_PROGRESS: OnboardingProgress = {
  currentStepId: null,
  completedStepIds: [],
  checkedObjectiveKeys: [],
}

export type OnboardingProgressState = OnboardingProgress & {
  selectStep: (stepId: string) => void
  completeStep: (stepId: string, nextStepId: string | null) => void
  setObjectiveChecked: (objectiveKey: string, checked: boolean) => void
  resetProgress: () => void
}

export const useOnboardingProgressStore = create<OnboardingProgressState>()(
  persist(
    (set) => ({
      ...EMPTY_ONBOARDING_PROGRESS,
      selectStep: (stepId) => set({ currentStepId: stepId }),
      completeStep: (stepId, nextStepId) =>
        set((state) => ({
          completedStepIds: state.completedStepIds.includes(stepId) ? state.completedStepIds : [...state.completedStepIds, stepId],
          currentStepId: nextStepId ?? stepId,
        })),
      setObjectiveChecked: (objectiveKey, checked) =>
        set((state) => ({
          checkedObjectiveKeys: checked
            ? [...new Set([...state.checkedObjectiveKeys, objectiveKey])]
            : state.checkedObjectiveKeys.filter((key) => key !== objectiveKey),
        })),
      resetProgress: () => set(EMPTY_ONBOARDING_PROGRESS),
    }),
    {
      name: "onboarding-progress-store",
    },
  ),
)

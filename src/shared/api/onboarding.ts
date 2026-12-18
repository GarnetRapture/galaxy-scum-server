import { queryOptions } from "@tanstack/react-query"
import { galaxySpecificTips, onboardingSteps } from "@/data/beginner-guide-complete.data"
import type { GalaxySpecificTip, OnboardingStep } from "@/domains/scum/beginner/types"

export type OnboardingContent = {
  steps: OnboardingStep[]
  tips: GalaxySpecificTip[]
}

export function getOnboardingContent(): Promise<OnboardingContent> {
  return Promise.resolve({ steps: onboardingSteps, tips: galaxySpecificTips })
}

export const onboardingContentQuery = queryOptions({
  queryKey: ["onboarding-content"],
  queryFn: getOnboardingContent,
})

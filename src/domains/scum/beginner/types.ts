/**
 * 신규 유저 온보딩 타입 정의
 */

import type { LocalizedText, VerifiableContentMeta } from "@/shared/types"

export type OnboardingStepIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6

export type OnboardingSection = {
  heading: LocalizedText
  items: LocalizedText[]
}

export type OnboardingStep = {
  id: string
  step: OnboardingStepIndex
  title: LocalizedText
  duration: LocalizedText
  objectives: LocalizedText[]
  sections: OnboardingSection[]
  tips: LocalizedText[]
  meta: VerifiableContentMeta
}

export type OnboardingProgress = {
  currentStepId: string | null
  completedStepIds: string[]
  checkedObjectiveKeys: string[]
}

export type GalaxySpecificTip = {
  id: string
  category: LocalizedText
  tips: LocalizedText[]
  meta: VerifiableContentMeta
}

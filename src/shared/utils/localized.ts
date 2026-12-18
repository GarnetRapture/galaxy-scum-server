import type { LocalizedText } from "@/shared/types"

export function localized(ko: string, en: string): LocalizedText {
  return { ko, en }
}

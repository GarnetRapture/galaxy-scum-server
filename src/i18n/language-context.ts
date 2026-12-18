import { createContext } from "react"
import type { LocaleCode, LocalizedText } from "@/shared/types"

export type TranslationVars = Record<string, string | number>

export type LanguageContextValue = {
  language: LocaleCode
  setLanguage: (language: LocaleCode) => void
  t: (key: string, vars?: TranslationVars) => string
  pick: (text: LocalizedText) => string
  formatDate: (isoDate: string) => string
  formatNumber: (value: number) => string
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)

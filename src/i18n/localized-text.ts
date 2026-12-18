import type { LocaleCode, LocalizedText } from "@/shared/types"

export const SUPPORTED_LOCALES: readonly LocaleCode[] = ["ko", "en"]

export const DEFAULT_LOCALE: LocaleCode = "ko"

export const LOCALE_STORAGE_KEY = "language"

export const LOCALE_INTL_TAGS: Record<LocaleCode, string> = {
  ko: "ko-KR",
  en: "en-US",
}

export function isLocaleCode(value: unknown): value is LocaleCode {
  return typeof value === "string" && SUPPORTED_LOCALES.some((locale) => locale === value)
}

export function pickLocalizedText(text: LocalizedText, locale: LocaleCode): string {
  return text[locale]
}

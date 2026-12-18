import { useEffect, useState, type ReactNode } from "react"
import type { LocaleCode } from "@/shared/types"
import ko from "./locales/ko.json"
import en from "./locales/en.json"
import { LanguageContext, type LanguageContextValue, type TranslationVars } from "./language-context"
import {
  DEFAULT_LOCALE,
  LOCALE_INTL_TAGS,
  LOCALE_STORAGE_KEY,
  isLocaleCode,
  pickLocalizedText,
} from "./localized-text"

type TranslationTree = { readonly [key: string]: string | TranslationTree }

const translations: Record<LocaleCode, TranslationTree> = { ko, en }

const TEMPLATE_VARIABLE = /\{\{(\w+)\}\}/g

function readStoredLocale(): LocaleCode {
  const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY)
  return isLocaleCode(stored) ? stored : DEFAULT_LOCALE
}

function resolveTranslation(tree: TranslationTree, key: string): string | undefined {
  let node: string | TranslationTree | undefined = tree
  for (const segment of key.split(".")) {
    if (node === undefined || typeof node === "string") {
      return undefined
    }
    node = node[segment]
  }
  return typeof node === "string" ? node : undefined
}

function interpolate(template: string, vars: TranslationVars | undefined): string {
  if (vars === undefined) {
    return template
  }
  return template.replace(TEMPLATE_VARIABLE, (placeholder: string, name: string) =>
    name in vars ? String(vars[name]) : placeholder,
  )
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<LocaleCode>(readStoredLocale)

  useEffect(() => {
    document.documentElement.lang = language
    window.localStorage.setItem(LOCALE_STORAGE_KEY, language)
  }, [language])

  const intlTag = LOCALE_INTL_TAGS[language]
  const dateFormatter = new Intl.DateTimeFormat(intlTag, { dateStyle: "medium", timeZone: "UTC" })
  const numberFormatter = new Intl.NumberFormat(intlTag)

  const value: LanguageContextValue = {
    language,
    setLanguage,
    t: (key, vars) => interpolate(resolveTranslation(translations[language], key) ?? key, vars),
    pick: (text) => pickLocalizedText(text, language),
    formatDate: (isoDate) => dateFormatter.format(new Date(isoDate)),
    formatNumber: (amount) => numberFormatter.format(amount),
  }

  return <LanguageContext value={value}>{children}</LanguageContext>
}

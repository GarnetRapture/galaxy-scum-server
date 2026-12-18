/**
 * 직접 구현한 i18n 시스템
 */

export { LanguageProvider } from "./LanguageProvider"
export { useLanguage } from "./use-language"
export {
  DEFAULT_LOCALE,
  LOCALE_INTL_TAGS,
  SUPPORTED_LOCALES,
  isLocaleCode,
  pickLocalizedText,
} from "./localized-text"
export type { LanguageContextValue, TranslationVars } from "./language-context"

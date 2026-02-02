export const locales = [
  'en',
  'es',
  'de',
  'pt',
  'fr',
  'ja',
  'zh',
  'it',
  'ko',
  'ar',
  'ru',
  'nl',
] as const

export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'en'

export const localeNames: Record<Locale, string> = {
  en: 'English',
  es: 'Español',
  de: 'Deutsch',
  pt: 'Português',
  fr: 'Français',
  ja: '日本語',
  zh: '中文',
  it: 'Italiano',
  ko: '한국어',
  ar: 'العربية',
  ru: 'Русский',
  nl: 'Nederlands',
}

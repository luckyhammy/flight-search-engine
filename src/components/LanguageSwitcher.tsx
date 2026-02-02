'use client'

import { useLocale } from 'next-intl'
import { usePathname, useRouter } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'
import { Globe } from 'lucide-react'
import { locales, localeNames, type Locale } from '@/i18n/config'

export default function LanguageSwitcher() {
  const t = useTranslations()
  const locale = useLocale() as Locale
  const pathname = usePathname()
  const router = useRouter()

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLocale = e.target.value as Locale
    if (newLocale === locale) return
    router.replace(pathname, { locale: newLocale })
  }

  return (
    <div className="flex items-center gap-2">
      <Globe className="h-5 w-5 text-white/90 shrink-0" aria-hidden />
      <select
        value={locale}
        onChange={handleChange}
        aria-label={t('language')}
        className="h-10 rounded-xl bg-white/20 hover:bg-white/30 border-0 text-white text-sm font-medium px-3 py-2 cursor-pointer outline-none focus:ring-2 focus:ring-white/40 appearance-none bg-no-repeat bg-[length:1rem] bg-[right_0.25rem_center] pr-8"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%23fff' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e\")" }}
      >
        {locales.map((loc) => (
          <option key={loc} value={loc} className="text-slate-800 bg-white">
            {localeNames[loc]}
          </option>
        ))}
      </select>
    </div>
  )
}

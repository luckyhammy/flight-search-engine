import { getLocale, getMessages } from 'next-intl/server'
import { NextIntlClientProvider } from 'next-intl'
import { ThemeProvider } from '@/contexts/ThemeContext'
import HtmlLang from '@/components/HtmlLang'

export default async function LocaleLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const locale = await getLocale()
  const messages = await getMessages()

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <ThemeProvider>
        <HtmlLang />
        {children}
      </ThemeProvider>
    </NextIntlClientProvider>
  )
}

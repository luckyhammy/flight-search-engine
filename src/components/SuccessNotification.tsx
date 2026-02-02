'use client'

import { useEffect } from 'react'
import { CheckCircle2, X } from 'lucide-react'
import { useTranslations } from 'next-intl'

interface SuccessNotificationProps {
  message: string
  onDismiss: () => void
  autoHideMs?: number
}

export default function SuccessNotification({ message, onDismiss, autoHideMs = 5000 }: SuccessNotificationProps) {
  const t = useTranslations('notifications')
  useEffect(() => {
    if (autoHideMs <= 0) return
    const id = setTimeout(onDismiss, autoHideMs)
    return () => clearTimeout(id)
  }, [onDismiss, autoHideMs])

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-4 right-4 z-[100] flex w-full max-w-sm animate-slide-in-right items-start gap-3 rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50 dark:bg-emerald-950/90 px-4 py-3 shadow-lg shadow-emerald-900/20 ring-1 ring-emerald-200/50 dark:ring-emerald-800/50"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 dark:text-emerald-400">
        <CheckCircle2 className="h-5 w-5" aria-hidden />
      </span>
      <div className="min-w-0 flex-1 pt-0.5">
        <p className="text-sm font-semibold text-emerald-800 dark:text-emerald-200">{t('successTitle')}</p>
        <p className="mt-1 text-sm text-emerald-700 dark:text-emerald-300">{message}</p>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        className="shrink-0 rounded-lg p-1.5 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-200/50 dark:hover:bg-emerald-900/50 transition-colors"
        aria-label={t('dismiss')}
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}

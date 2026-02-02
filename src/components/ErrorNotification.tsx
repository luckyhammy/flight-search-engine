'use client'

import { useEffect } from 'react'
import { AlertCircle, X } from 'lucide-react'
import { useTranslations } from 'next-intl'

interface ErrorNotificationProps {
  message: string
  onDismiss: () => void
  autoHideMs?: number
}

export default function ErrorNotification({ message, onDismiss, autoHideMs = 6000 }: ErrorNotificationProps) {
  const t = useTranslations('notifications')
  useEffect(() => {
    if (autoHideMs <= 0) return
    const id = setTimeout(onDismiss, autoHideMs)
    return () => clearTimeout(id)
  }, [onDismiss, autoHideMs])

  return (
    <div
      role="alert"
      className="fixed top-4 right-4 z-[100] flex w-full max-w-sm animate-slide-in-right items-start gap-3 rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/90 px-4 py-3 shadow-lg shadow-red-900/20 ring-1 ring-red-200/50 dark:ring-red-800/50"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/60 text-red-600 dark:text-red-400">
        <AlertCircle className="h-5 w-5" aria-hidden />
      </span>
      <div className="min-w-0 flex-1 pt-0.5">
        <p className="text-sm font-semibold text-red-800 dark:text-red-200">{t('errorTitle')}</p>
        <p className="mt-1 text-sm text-red-700 dark:text-red-300">{message}</p>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        className="shrink-0 rounded-lg p-1.5 text-red-600 dark:text-red-400 hover:bg-red-200/50 dark:hover:bg-red-900/50 transition-colors"
        aria-label={t('dismiss')}
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}

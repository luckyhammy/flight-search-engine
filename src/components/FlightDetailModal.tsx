'use client'

import { useEffect } from 'react'
import {
  X,
  Plane,
  Clock,
  MapPin,
  DollarSign,
  Hash,
  Building2,
  Layers,
} from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Flight } from '@/types'

interface FlightDetailModalProps {
  flight: Flight | null
  onClose: () => void
}

export default function FlightDetailModal({ flight, onClose }: FlightDetailModalProps) {
  const t = useTranslations('modal')
  const tCard = useTranslations('flightCard')
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    if (flight) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleEscape)
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleEscape)
    }
  }, [flight, onClose])

  if (!flight) return null

  const stopsLabel = flight.stops === 0 ? tCard('nonStop') : tCard('stops', { count: flight.stops })

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 dark:bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="flight-modal-title"
    >
      <div
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 shadow-2xl ring-1 ring-slate-200/50 dark:ring-slate-700 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with gradient */}
        <div className="relative overflow-hidden rounded-t-2xl bg-gradient-to-br from-sky-600 via-blue-600 to-indigo-700 dark:from-sky-700 dark:via-blue-800 dark:to-indigo-900 px-6 py-8 text-white">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNiI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 rounded-full p-2 text-white/90 hover:bg-white/20 hover:scale-110 active:scale-95 transition-all duration-200"
            aria-label={t('close')}
          >
            <X className="h-5 w-5" />
          </button>
          <div className="relative flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
              <Plane className="h-6 w-6" />
            </div>
            <div>
              <h2 id="flight-modal-title" className="text-xl font-bold tracking-tight">
                {flight.airline}
              </h2>
              <p className="text-sm text-white/90 font-mono">{flight.flightNumber}</p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6 dark:bg-slate-900">
          {/* Route & times */}
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 p-4 border border-slate-100 dark:border-slate-700">
            <div className="flex items-center justify-between gap-4">
              <div className="text-center min-w-0 flex-1">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">{t('departure')}</p>
                <p className="text-2xl font-bold text-slate-800 dark:text-slate-100 tabular-nums">{flight.departureTime}</p>
                <div className="flex items-center justify-center gap-1 mt-1 text-slate-600 dark:text-slate-400">
                  <MapPin className="h-3.5 w-3.5" />
                  <span className="text-sm">{t('origin')}</span>
                </div>
              </div>
              <div className="flex-1 flex flex-col items-center px-2">
                <div className="h-px w-full max-w-[60px] bg-slate-200 dark:bg-slate-600 my-1" />
                <Plane className="h-5 w-5 text-sky-500 rotate-[-45deg] flex-shrink-0" />
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">{flight.duration}</p>
                <div className="h-px w-full max-w-[60px] bg-slate-200 dark:bg-slate-600 my-1" />
              </div>
              <div className="text-center min-w-0 flex-1">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">{t('arrival')}</p>
                <p className="text-2xl font-bold text-slate-800 dark:text-slate-100 tabular-nums">{flight.arrivalTime}</p>
                <div className="flex items-center justify-center gap-1 mt-1 text-slate-600 dark:text-slate-400">
                  <MapPin className="h-3.5 w-3.5" />
                  <span className="text-sm">{t('destination')}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Stop details — shown when flight has 1+ stops */}
          {flight.stops >= 1 && (
            <div className="rounded-xl bg-amber-50 dark:bg-amber-900/20 p-4 border border-amber-200/80 dark:border-amber-800/50">
              <h4 className="font-semibold text-amber-900 dark:text-amber-200 mb-2 flex items-center gap-2">
                <Layers className="h-4 w-4" />
                {t('stopDetails')}
              </h4>
              <p className="text-sm text-amber-800 dark:text-amber-300/90 mb-3">
                {t(flight.stops === 1 ? 'thisFlightHas' : 'thisFlightHas_plural', {
                  count: flight.stops,
                  times: flight.stops === 1 ? 'once' : String(flight.stops),
                })}
              </p>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center rounded-lg bg-amber-200/60 dark:bg-amber-800/40 px-2.5 py-1 text-xs font-medium text-amber-900 dark:text-amber-200">
                  {t('departure')} {flight.departureTime}
                </span>
                {Array.from({ length: flight.stops }).map((_, i) => (
                  <span key={i} className="inline-flex items-center rounded-lg bg-slate-200 dark:bg-slate-600 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-300">
                    {t('layover')} {i + 1}
                  </span>
                ))}
                <span className="inline-flex items-center rounded-lg bg-amber-200/60 dark:bg-amber-800/40 px-2.5 py-1 text-xs font-medium text-amber-900 dark:text-amber-200">
                  {t('arrival')} {flight.arrivalTime}
                </span>
              </div>
            </div>
          )}

          {/* Details grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-center gap-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 p-3 border border-slate-100 dark:border-slate-700">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300">
                <DollarSign className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{t('price')}</p>
                <p className="text-lg font-bold text-slate-800 dark:text-slate-100">{flight.currency} {flight.price.toFixed(2)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 p-3 border border-slate-100 dark:border-slate-700">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-100 dark:bg-sky-900/40 text-sky-700 dark:text-sky-300">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{t('duration')}</p>
                <p className="text-lg font-semibold text-slate-800 dark:text-slate-100">{flight.duration}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 p-3 border border-slate-100 dark:border-slate-700">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300">
                <Hash className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{t('stops')}</p>
                <p className="text-lg font-semibold text-slate-800 dark:text-slate-100">
                  {stopsLabel}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 p-3 border border-slate-100 dark:border-slate-700">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{t('airline')}</p>
                <p className="text-lg font-semibold text-slate-800 dark:text-slate-100 truncate">{flight.airline}</p>
              </div>
            </div>
          </div>

          {/* Booking CTA */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              className="flex-1 rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 dark:from-sky-500 dark:to-blue-600 py-3.5 px-4 font-semibold text-white shadow-lg shadow-sky-500/25 hover:from-sky-500 hover:to-blue-500 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              {t('selectFlight')}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 dark:border-slate-600 py-3.5 px-4 font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              {t('close')}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

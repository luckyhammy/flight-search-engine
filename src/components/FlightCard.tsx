'use client'

import { Plane, Clock, MapPin } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Flight } from '@/types'

interface FlightCardProps {
  flight: Flight
  onSelect: (flight: Flight) => void
}

export default function FlightCard({ flight, onSelect }: FlightCardProps) {
  const t = useTranslations('flightCard')
  const stopsLabel = flight.stops === 0 ? t('nonStop') : t('stops', { count: flight.stops })
  return (
    <button
      type="button"
      onClick={() => onSelect(flight)}
      className="group w-full text-left rounded-xl border border-slate-200/80 dark:border-slate-600 bg-white dark:bg-slate-800 p-5 shadow-sm hover:shadow-lg hover:shadow-sky-500/10 hover:border-sky-200/80 dark:hover:border-sky-700 hover:bg-slate-50/50 dark:hover:bg-slate-700/50 hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-start gap-4 min-w-0">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
            <Plane className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-0.5" />
          </div>
          <div className="min-w-0">
            <h3 className="font-semibold text-slate-800 dark:text-slate-100 truncate">{flight.airline}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-mono">{flight.flightNumber}</p>
            <div className="flex items-center gap-4 mt-2 text-sm text-slate-600 dark:text-slate-400">
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-sky-500" />
                {flight.departureTime} → {flight.arrivalTime}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-sky-500" />
                {flight.duration}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {stopsLabel}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 sm:shrink-0">
          <div className="text-right">
            <p className="text-2xl font-bold text-sky-600 dark:text-sky-400">
              ${flight.price}
              <span className="text-sm font-normal text-slate-500 dark:text-slate-400 ml-0.5">{flight.currency}</span>
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{t('perPerson')}</p>
          </div>
          <span className="hidden sm:inline text-slate-400 dark:text-slate-500 group-hover:text-sky-500 group-hover:translate-x-1 transition-all duration-300">
            {t('viewDetails')}
          </span>
        </div>
      </div>
    </button>
  )
}

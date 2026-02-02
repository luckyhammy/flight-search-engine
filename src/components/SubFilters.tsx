'use client'

import { ArrowUpDown, Clock, Sun } from 'lucide-react'
import { useTranslations } from 'next-intl'
import type { SubFilterSort, DurationFilter, TimeOfDayFilter } from '@/types'

export interface SubFilterState {
  sort: SubFilterSort
  duration: DurationFilter
  timeOfDay: TimeOfDayFilter
}

const SORT_KEYS: Record<SubFilterSort, string> = {
  price_asc: 'priceLowHigh',
  price_desc: 'priceHighLow',
  duration_asc: 'durationShortest',
  duration_desc: 'durationLongest',
  departure_asc: 'departureEarliest',
  departure_desc: 'departureLatest',
}

const DURATION_KEYS: Record<DurationFilter, string> = {
  all: 'all',
  under2: 'under2h',
  '2to4': 'twoTo4h',
  over4: 'over4h',
}

const TIME_KEYS: Record<TimeOfDayFilter, string> = {
  all: 'all',
  morning: 'morning',
  afternoon: 'afternoon',
  evening: 'evening',
  night: 'night',
}

interface SubFiltersProps {
  state: SubFilterState
  onChange: (state: SubFilterState) => void
}

const SORT_VALUES: SubFilterSort[] = ['price_asc', 'price_desc', 'duration_asc', 'duration_desc', 'departure_asc', 'departure_desc']
const DURATION_VALUES: DurationFilter[] = ['all', 'under2', '2to4', 'over4']
const TIME_VALUES: TimeOfDayFilter[] = ['all', 'morning', 'afternoon', 'evening', 'night']

export default function SubFilters({ state, onChange }: SubFiltersProps) {
  const t = useTranslations('subFilters')
  const update = (patch: Partial<SubFilterState>) => {
    onChange({ ...state, ...patch })
  }

  return (
    <div className="flex flex-wrap items-center gap-4 py-3 px-4 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700">
      <div className="flex items-center gap-2">
        <ArrowUpDown className="h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden />
        <label htmlFor="subfilter-sort" className="text-sm font-medium text-slate-700 dark:text-slate-300 shrink-0">
          {t('sort')}
        </label>
        <select
          id="subfilter-sort"
          value={state.sort}
          onChange={(e) => update({ sort: e.target.value as SubFilterSort })}
          className="rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 text-sm py-1.5 px-2.5 focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500 dark:focus:border-sky-400 outline-none transition-all"
        >
          {SORT_VALUES.map((val) => (
            <option key={val} value={val}>{t(SORT_KEYS[val])}</option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-2">
        <Clock className="h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden />
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300 shrink-0">{t('duration')}</span>
        <div className="flex flex-wrap gap-1.5">
          {DURATION_VALUES.map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => update({ duration: val })}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${
                state.duration === val
                  ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-white shadow-sm'
                  : 'bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 hover:border-sky-400 dark:hover:border-sky-500 hover:text-sky-600 dark:hover:text-sky-400'
              }`}
            >
              {t(DURATION_KEYS[val])}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Sun className="h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden />
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300 shrink-0">{t('time')}</span>
        <div className="flex flex-wrap gap-1.5">
          {TIME_VALUES.map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => update({ timeOfDay: val })}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${
                state.timeOfDay === val
                  ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-white shadow-sm'
                  : 'bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 hover:border-sky-400 dark:hover:border-sky-500 hover:text-sky-600 dark:hover:text-sky-400'
              }`}
            >
              {t(TIME_KEYS[val])}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

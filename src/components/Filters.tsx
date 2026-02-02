'use client'

import { SlidersHorizontal, Check } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Flight, Filters } from '@/types'

function AnimatedCheckbox({
  checked,
  onChange,
  id,
}: { checked: boolean; onChange: (v: boolean) => void; id: string }) {
  return (
    <div className="relative inline-flex h-5 w-5 flex-shrink-0">
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only absolute inset-0 h-full w-full cursor-pointer"
      />
      <span className="pointer-events-none absolute inset-0 rounded border-2 border-slate-300 dark:border-slate-600 transition-all duration-200 peer-checked:border-sky-600 peer-checked:bg-sky-600 peer-focus-visible:ring-2 peer-focus-visible:ring-sky-500/40 peer-focus-visible:ring-offset-2 dark:peer-checked:border-sky-500 dark:peer-checked:bg-sky-500" />
      <span className="pointer-events-none absolute inset-0 flex items-center justify-center scale-0 transition-transform duration-200 peer-checked:scale-100">
        <Check className="h-3 w-3 text-white stroke-[3]" />
      </span>
    </div>
  )
}

interface FiltersProps {
  flights: Flight[]
  filters: Filters
  onFiltersChange: (filters: Filters) => void
}

export default function FiltersComponent({ flights, filters, onFiltersChange }: FiltersProps) {
  const t = useTranslations('filters')
  const allAirlines = Array.from(new Set(flights.map(f => f.airline)))

  const handleStopChange = (stop: number, checked: boolean) => {
    const newStops = checked
      ? [...filters.stops, stop]
      : filters.stops.filter(s => s !== stop)
    onFiltersChange({ ...filters, stops: newStops })
  }

  const handleMinPriceChange = (min: number) => {
    const max = Math.max(min, filters.priceRange[1])
    onFiltersChange({ ...filters, priceRange: [min, max] })
  }

  const handleMaxPriceChange = (max: number) => {
    const min = Math.min(filters.priceRange[0], max)
    onFiltersChange({ ...filters, priceRange: [min, max] })
  }

  const handleAirlineChange = (airline: string, checked: boolean) => {
    const newAirlines = checked
      ? [...filters.airlines, airline]
      : filters.airlines.filter(a => a !== airline)
    onFiltersChange({ ...filters, airlines: newAirlines })
  }

  const minPrice = flights.length > 0 ? Math.min(...flights.map(f => f.price)) : 0
  const maxPrice = flights.length > 0 ? Math.max(...flights.map(f => f.price)) : 1000

  return (
    <div className="rounded-2xl border border-slate-200/80 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 shadow-lg shadow-slate-200/50 dark:shadow-slate-900/50 transition-all duration-300 hover:shadow-xl dark:hover:shadow-slate-900/60">
      <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-5 flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-100 dark:bg-sky-900/40 text-sky-600 dark:text-sky-400 transition-transform duration-200 hover:scale-110">
          <SlidersHorizontal className="h-4 w-4" />
        </span>
        {t('title')}
      </h3>

      <div className="mb-5">
        <h4 className="font-medium text-slate-700 dark:text-slate-300 mb-2 text-sm">{t('stops')}</h4>
        <div className="space-y-1.5">
          {[0, 1, 2].map(stop => (
            <label key={stop} className="flex items-center gap-2 cursor-pointer rounded-lg px-2 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors duration-200">
              <AnimatedCheckbox
                id={`stop-${stop}`}
                checked={filters.stops.includes(stop)}
                onChange={(checked) => handleStopChange(stop, checked)}
              />
              <span className="text-slate-700 dark:text-slate-300 select-none">
                {stop === 0 ? t('nonStop') : stop === 1 ? t('oneStop') : t('twoStops')}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="mb-5">
        <h4 className="font-medium text-slate-700 dark:text-slate-300 mb-2 text-sm">{t('priceRange')}</h4>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">{t('min')}: ${filters.priceRange[0]}</p>
        <input
          type="range"
          min={minPrice}
          max={maxPrice}
          value={filters.priceRange[0]}
          onChange={(e) => handleMinPriceChange(Number(e.target.value))}
          className="w-full h-2 rounded-lg appearance-none bg-slate-200 dark:bg-slate-600 accent-sky-600 transition-opacity duration-200 hover:opacity-90"
        />
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1 mt-2">{t('max')}: ${filters.priceRange[1]}</p>
        <input
          type="range"
          min={minPrice}
          max={maxPrice}
          value={filters.priceRange[1]}
          onChange={(e) => handleMaxPriceChange(Number(e.target.value))}
          className="w-full h-2 rounded-lg appearance-none bg-slate-200 dark:bg-slate-600 accent-sky-600 transition-opacity duration-200 hover:opacity-90"
        />
        <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mt-1">
          <span>${minPrice}</span>
          <span>${maxPrice}</span>
        </div>
      </div>

      <div>
        <h4 className="font-medium text-slate-700 dark:text-slate-300 mb-2 text-sm">{t('airlines')}</h4>
        <div className="max-h-40 overflow-y-auto space-y-1.5">
          {allAirlines.map(airline => (
            <label key={airline} className="flex items-center gap-2 cursor-pointer rounded-lg px-2 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors duration-200">
              <AnimatedCheckbox
                id={`airline-${airline}`}
                checked={filters.airlines.includes(airline)}
                onChange={(checked) => handleAirlineChange(airline, checked)}
              />
              <span className="text-slate-700 dark:text-slate-300 truncate select-none">{airline}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}
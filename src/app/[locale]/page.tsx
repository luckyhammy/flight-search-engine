'use client'

import { useState, useEffect } from 'react'
import { Plane, Sun, Moon } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import { useTranslations } from 'next-intl'
import SearchForm from '@/components/SearchForm'
import FiltersComponent from '@/components/Filters'
import SubFilters, { type SubFilterState } from '@/components/SubFilters'
import PriceGraph from '@/components/PriceGraph'
import FlightCard from '@/components/FlightCard'
import FlightDetailModal from '@/components/FlightDetailModal'
import ErrorNotification from '@/components/ErrorNotification'
import SuccessNotification from '@/components/SuccessNotification'
import LanguageSwitcher from '@/components/LanguageSwitcher'
import { parseDurationMinutes, matchesDurationFilter, matchesTimeOfDayFilter } from '@/lib/flightUtils'
import { SearchData, Flight, Filters } from '@/types'

export default function Home() {
  const t = useTranslations()
  const [flights, setFlights] = useState<Flight[]>([])
  const [hasSearched, setHasSearched] = useState(false)
  const [loading, setLoading] = useState(false)
  const [filters, setFilters] = useState<Filters>({
    stops: [0, 1, 2],
    priceRange: [0, 1000],
    airlines: []
  })
  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [subFilters, setSubFilters] = useState<SubFilterState>({
    sort: 'price_asc',
    duration: 'all',
    timeOfDay: 'all'
  })
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    if (flights.length > 0) {
      const min = Math.min(...flights.map(f => f.price))
      const max = Math.max(...flights.map(f => f.price))
      setFilters(prev => ({ ...prev, priceRange: [min, max] }))
    }
  }, [flights])

  const baseFiltered = flights.filter(f =>
    filters.stops.includes(f.stops) &&
    f.price >= filters.priceRange[0] && f.price <= filters.priceRange[1] &&
    (filters.airlines.length === 0 || filters.airlines.includes(f.airline))
  )

  const subFiltered = baseFiltered.filter(f =>
    matchesDurationFilter(f, subFilters.duration) && matchesTimeOfDayFilter(f, subFilters.timeOfDay)
  )

  const sortCompare = (a: Flight, b: Flight): number => {
    switch (subFilters.sort) {
      case 'price_asc':
        return a.price - b.price
      case 'price_desc':
        return b.price - a.price
      case 'duration_asc':
        return parseDurationMinutes(a.duration) - parseDurationMinutes(b.duration)
      case 'duration_desc':
        return parseDurationMinutes(b.duration) - parseDurationMinutes(a.duration)
      case 'departure_asc':
        return (a.departureTime || '').localeCompare(b.departureTime || '')
      case 'departure_desc':
        return (b.departureTime || '').localeCompare(a.departureTime || '')
      default:
        return 0
    }
  }

  const filteredFlights = [...subFiltered].sort(sortCompare)

  const handleSearch = async (data: SearchData) => {
    setLoading(true)
    setErrorMessage(null)
    setSuccessMessage(null)
    try {
      const params = new URLSearchParams({
        origin: data.origin,
        destination: data.destination,
        departureDate: data.departureDate.toISOString().split('T')[0],
        adults: String(data.passengers),
      })
      if (data.returnDate) params.set('returnDate', data.returnDate.toISOString().split('T')[0])

      const res = await fetch(`/api/flights?${params.toString()}`)
      const json = await res.json().catch(() => ({}))
      if (res.ok) {
        const list = Array.isArray(json) ? json : []
        setFlights(list)
        setSuccessMessage(
          list.length > 0
            ? t('success.foundFlights', { count: list.length })
            : t('success.noFlightsFound')
        )
      } else {
        const reason = json?.error && json?.details
          ? `${json.error}: ${json.details}`
          : json?.error
            ? String(json.error)
            : json?.details
              ? String(json.details)
              : `Request failed (${res.status})`
        setErrorMessage(reason)
        setFlights([])
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Network or unexpected error'
      setErrorMessage(message)
      setFlights([])
    } finally {
      setLoading(false)
      setHasSearched(true)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 transition-colors">
      <div>
      <header className="relative overflow-hidden bg-gradient-to-br from-sky-600 via-blue-700 to-indigo-800 dark:from-sky-800 dark:via-blue-900 dark:to-indigo-950 text-white shadow-xl animate-fade-in">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-80" />
        <div className="relative max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
                <Plane className="h-8 w-8" aria-hidden />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight">{t('header.title')}</h1>
                <p className="text-sky-100 text-sm mt-0.5">{t('header.subtitle')}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <LanguageSwitcher />
              <button
                type="button"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 hover:bg-white/30 hover:scale-110 active:scale-95 transition-all duration-200"
                aria-label={theme === 'dark' ? t('header.themeLight') : t('header.themeDark')}
              >
                {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-8 sm:py-10 px-4 sm:px-6 lg:px-8 animate-slide-up" style={{ animationDelay: '0.1s', animationFillMode: 'backwards' }}>
        <SearchForm onSearch={handleSearch} loading={loading} />
        {hasSearched && !loading && (
          <div className="mt-10">
            {flights.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                <div className="lg:col-span-1 animate-slide-up" style={{ animationDelay: '0.15s', animationFillMode: 'backwards' }}>
                  <FiltersComponent flights={flights} filters={filters} onFiltersChange={setFilters} />
                </div>
                <div className="lg:col-span-3 space-y-8">
                  <div className="animate-slide-up" style={{ animationDelay: '0.2s', animationFillMode: 'backwards' }}>
                    <PriceGraph flights={filteredFlights} />
                  </div>
                  <div className="animate-slide-up" style={{ animationDelay: '0.25s', animationFillMode: 'backwards' }}>
                    <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">
                      {t('results.title')} <span className="text-slate-500 dark:text-slate-400 font-normal">({filteredFlights.length})</span>
                    </h2>
                    <SubFilters state={subFilters} onChange={setSubFilters} />
                    <div className="mt-4">
                    {filteredFlights.length === 0 ? (
                      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-12 text-center transition-all duration-300">
                        <p className="text-slate-600 dark:text-slate-400">{t('results.noFlightsMatch')}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-500 mt-1">{t('results.tryAdjusting')}</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {filteredFlights.map((flight, index) => (
                          <div key={flight.id} className="animate-slide-in-right" style={{ animationDelay: `${0.3 + index * 0.05}s`, animationFillMode: 'backwards' }}>
                            <FlightCard flight={flight} onSelect={setSelectedFlight} />
                          </div>
                        ))}
                      </div>
                    )}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-12 text-center transition-all duration-300">
                <p className="text-slate-600 dark:text-slate-400 text-lg">{t('results.nothingFound')}</p>
                <p className="text-sm text-slate-500 dark:text-slate-500 mt-2">{t('results.tryDifferent')}</p>
              </div>
            )}
          </div>
        )}
      </main>
      </div>

      <FlightDetailModal flight={selectedFlight} onClose={() => setSelectedFlight(null)} />

      {errorMessage && (
        <ErrorNotification
          message={errorMessage}
          onDismiss={() => setErrorMessage(null)}
          autoHideMs={8000}
        />
      )}
      {successMessage && (
        <SuccessNotification
          message={successMessage}
          onDismiss={() => setSuccessMessage(null)}
          autoHideMs={5000}
        />
      )}
    </div>
  )
}

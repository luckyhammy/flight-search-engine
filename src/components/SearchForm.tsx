'use client'

import { useState } from 'react'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { Search, Plane, Calendar, Users } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { SearchData } from '@/types'

interface SearchFormProps {
  onSearch: (data: SearchData) => void
  loading?: boolean
}

export default function SearchForm({ onSearch, loading = false }: SearchFormProps) {
  const t = useTranslations('searchForm')
  const [origin, setOrigin] = useState('')
  const [destination, setDestination] = useState('')
  const [departureDate, setDepartureDate] = useState<Date | null>(new Date())
  const [returnDate, setReturnDate] = useState<Date | null>(null)
  const [passengers, setPassengers] = useState(1)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!origin || !destination || !departureDate) return
    onSearch({
      origin,
      destination,
      departureDate,
      returnDate: returnDate || undefined,
      passengers
    })
  }

  const inputBase = 'w-full min-h-[48px] py-3.5 pl-11 pr-4 border border-slate-200 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 outline-none transition-all duration-200 text-base'
  const inputClass = inputBase
  const datePickerClass = inputBase + ' cursor-pointer'
  const labelClass = 'block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5'
  const iconClass = 'absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 dark:text-slate-500 transition-colors duration-200 pointer-events-none'

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200/80 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 shadow-lg shadow-slate-200/50 dark:shadow-slate-900/50 sm:p-8 transition-all duration-300 hover:shadow-xl dark:hover:shadow-slate-900/60">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
        <div>
          <label className={labelClass}>{t('from')}</label>
          <div className="relative">
            <Plane className={iconClass} />
            <input
              type="text"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              placeholder={t('placeholderOrigin')}
              className={inputClass}
              required
              style={{ minHeight: 48 }}
            />
          </div>
        </div>
        <div>
          <label className={labelClass}>{t('to')}</label>
          <div className="relative">
            <Plane className={iconClass} />
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder={t('placeholderDest')}
              className={inputClass}
              required
              style={{ minHeight: 48 }}
            />
          </div>
        </div>
        <div>
          <label className={labelClass}>{t('departure')}</label>
          <div className="relative min-w-0">
            <Calendar className={iconClass} />
            <DatePicker
              selected={departureDate}
              onChange={(date: Date | null) => setDepartureDate(date)}
              className={datePickerClass}
              dateFormat="yyyy-MM-dd"
              minDate={new Date()}
              required
              popperClassName="datepicker-popper"
              popperPlacement="bottom-start"
              showPopperArrow={false}
            />
          </div>
        </div>
        <div>
          <label className={labelClass}>{t('returnOptional')}</label>
          <div className="relative min-w-0">
            <Calendar className={iconClass} />
            <DatePicker
              selected={returnDate}
              onChange={(date: Date | null) => setReturnDate(date)}
              className={datePickerClass}
              dateFormat="yyyy-MM-dd"
              minDate={departureDate || new Date()}
              isClearable
              popperClassName="datepicker-popper"
              popperPlacement="bottom-start"
              showPopperArrow={false}
            />
          </div>
        </div>
        <div>
          <label className={labelClass}>{t('passengers')}</label>
          <div className="relative">
            <Users className={iconClass} />
            <select
              value={passengers}
              onChange={(e) => setPassengers(Number(e.target.value))}
              className={inputClass}
              style={{ minHeight: 48 }}
            >
              {Array.from({ length: 9 }, (_, i) => i + 1).map(num => (
                <option key={num} value={num}>{num}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="group/btn mt-6 w-full rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 dark:from-sky-500 dark:to-blue-600 py-3.5 px-6 font-semibold text-white shadow-lg shadow-sky-500/25 hover:from-sky-500 hover:to-blue-500 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2 transition-all duration-200"
      >
        <Search className="h-5 w-5 transition-transform duration-200 group-hover/btn:rotate-12" />
        {loading ? t('searching') : t('searchFlights')}
      </button>
    </form>
  )
}
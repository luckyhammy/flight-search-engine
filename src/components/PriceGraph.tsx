'use client'

import { TrendingUp } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useTheme } from '@/contexts/ThemeContext'
import { useTranslations } from 'next-intl'
import { Flight } from '@/types'

interface PriceGraphProps {
  flights: Flight[]
}

export default function PriceGraph({ flights }: PriceGraphProps) {
  const t = useTranslations('graph')
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  const data = flights
    .sort((a, b) => a.price - b.price)
    .map((flight, index) => ({
      index: index + 1,
      price: flight.price,
      airline: flight.airline
    }))
  const gridStroke = isDark ? '#334155' : '#e2e8f0'
  const tickFill = isDark ? '#94a3b8' : '#64748b'
  const tooltipBg = isDark ? '#1e293b' : '#ffffff'
  const tooltipBorder = isDark ? '#475569' : '#e2e8f0'

  return (
    <div className="rounded-2xl border border-slate-200/80 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 shadow-lg shadow-slate-200/50 dark:shadow-slate-900/50 min-h-[320px] sm:p-6 transition-all duration-300 hover:shadow-xl dark:hover:shadow-slate-900/60">
      <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 transition-transform duration-200 hover:scale-110">
          <TrendingUp className="h-4 w-4" />
        </span>
        {t('priceTrends')}
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
          <XAxis dataKey="index" tick={{ fill: tickFill, fontSize: 12 }} label={{ value: t('flightOption'), position: 'insideBottom', offset: -5, fill: tickFill }} />
          <YAxis tick={{ fill: tickFill, fontSize: 12 }} label={{ value: `${t('price')} ($)`, angle: -90, position: 'insideLeft', fill: tickFill }} />
          <Tooltip
            contentStyle={{ borderRadius: '12px', border: `1px solid ${tooltipBorder}`, boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', backgroundColor: tooltipBg, color: isDark ? '#f1f5f9' : '#0f172a' }}
            formatter={(value: number) => [`$${value}`, t('price')]}
            labelFormatter={(label) => `${t('option')} ${label}`}
          />
          <Line type="monotone" dataKey="price" stroke="#0ea5e9" strokeWidth={2} dot={{ fill: '#0ea5e9', strokeWidth: 0 }} activeDot={{ r: 6, fill: '#0284c7' }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
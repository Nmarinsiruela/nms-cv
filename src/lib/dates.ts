import type { YearMonth } from '../data/types'

const monthFormatter = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' })

export function formatYearMonth(value: YearMonth): string {
  const [year, month] = value.split('-').map(Number)
  if (!month) return String(year)
  return monthFormatter.format(new Date(year, month - 1))
}

export function formatPeriod(start?: YearMonth, end?: YearMonth): string {
  if (!start) return end ? formatYearMonth(end) : ''
  return `${formatYearMonth(start)} – ${end ? formatYearMonth(end) : 'Present'}`
}

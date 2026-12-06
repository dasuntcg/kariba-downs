import 'server-only'
import {cacheLife} from 'next/cache'

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

/** Today's month on the farm (Melbourne time). Cached for a day so the page stays static. */
export async function getFarmMonth(): Promise<{month: number; name: string; short: string; year: number}> {
  'use cache'
  cacheLife('days')
  const parts = new Intl.DateTimeFormat('en-AU', {timeZone: 'Australia/Melbourne', year: 'numeric', month: 'numeric'}).formatToParts(new Date())
  const month = Number(parts.find((p) => p.type === 'month')!.value) - 1
  const year = Number(parts.find((p) => p.type === 'year')!.value)
  return {month, name: MONTHS[month], short: MONTHS[month].slice(0, 3), year}
}

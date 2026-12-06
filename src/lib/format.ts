export const aud = (n: number) => n.toLocaleString('en-AU', {style: 'currency', currency: 'AUD', maximumFractionDigits: 0})

/** "2023-07" or "2023-07-14" → "Jul 2023". */
export const monthYear = (d: string) =>
  new Date(`${d.length === 7 ? `${d}-01` : d.slice(0, 10)}T00:00:00`).toLocaleDateString('en-AU', {month: 'short', year: 'numeric'})

/** "2026-12-05" → "5 December 2026". */
export const longDate = (d: string) => new Date(`${d.slice(0, 10)}T00:00:00`).toLocaleDateString('en-AU', {day: 'numeric', month: 'long', year: 'numeric'})

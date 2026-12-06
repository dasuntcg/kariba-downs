/**
 * A Horse's stage. Foal and Yearling follow the Australian thoroughbred rule:
 * every horse turns a year older on 1 August, whatever its foaling date.
 * Racehorse and Broodmare are set by Staff, because they depend on what the
 * horse is doing, not its age.
 */
export type Stage = 'foal' | 'yearling' | 'racehorse' | 'broodmare'
export type Role = 'racehorse' | 'broodmare' | undefined | null

export const STAGE_LABEL: Record<Stage, string> = {
  foal: 'Foal',
  yearling: 'Yearling',
  racehorse: 'Racehorse',
  broodmare: 'Broodmare',
}

/** Number of 1 Augusts that have passed since the foaling date (its official age). */
export function officialAge(foalingDate: string, today: Date = new Date()): number {
  const [y, m, d] = foalingDate.split('-').map(Number)
  const foaled = new Date(Date.UTC(y, m - 1, d))
  // Horses foaled on or after 1 August belong to that season; earlier ones to the previous season.
  const seasonStart = foaled.getUTCMonth() >= 7 ? y : y - 1
  const t = new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()))
  const currentSeason = t.getUTCMonth() >= 7 ? t.getUTCFullYear() : t.getUTCFullYear() - 1
  return Math.max(0, currentSeason - seasonStart)
}

export function horseStage(foalingDate: string | undefined | null, role: Role, today: Date = new Date()): Stage | null {
  if (role) return role
  if (!foalingDate) return null
  const age = officialAge(foalingDate, today)
  if (age === 0) return 'foal'
  if (age === 1) return 'yearling'
  return null
}

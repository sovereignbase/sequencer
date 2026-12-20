/** Scales a measurement with decimal prefixes and up to three significant figures. */
export function formatQuantity(value: number | null, unit: string): string {
  if (value === null) return '—'
  let power = value === 0 ? 0 : Math.floor(Math.log10(Math.abs(value)) / 3)
  power = Math.max(unit === 's' ? -3 : 0, Math.min(5, power))
  let scaled = Number((value / 1000 ** power).toPrecision(3))
  if (Math.abs(scaled) >= 1000 && power < 5) {
    scaled /= 1000
    power++
  }
  return `${scaled} ${['n', 'µ', 'm', '', 'k', 'M', 'G', 'T', 'P'][power + 3]}${unit}`
}

export const formatBytes = (value: number | null): string =>
  formatQuantity(value, 'B')
export const formatSeconds = (value: number | null): string =>
  formatQuantity(value, 's')
export const formatRate = (value: number | null): string =>
  formatQuantity(value, 'Hz')

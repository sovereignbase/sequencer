/** Selects one binary unit for a table from its largest observed byte count. */
export function memoryUnit(values: Iterable<number>) {
  let maximum = 0
  for (const value of values) maximum = Math.max(maximum, value)
  const divisor = maximum >= 1048576 ? 1048576 : maximum >= 1024 ? 1024 : 1
  return {
    label: divisor === 1048576 ? 'MiB' : divisor === 1024 ? 'KiB' : 'B',
    format: (bytes: number | null): string =>
      bytes === null ? '—' : (bytes / divisor).toFixed(2),
  }
}

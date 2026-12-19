/** Creates equivalent homogeneous Footage before entering an API timing interval. */
export function createFootage(
  mode: 'list' | 'text',
  value: number,
  length: number
): number[] | string {
  return mode === 'text'
    ? String.fromCharCode(33 + (value % 60000)).repeat(length)
    : Array<number>(length).fill(value)
}

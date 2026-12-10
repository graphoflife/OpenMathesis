/** Small text helpers shared by `describe.ts` and the locale word files. */

/** No-break space between a number and its unit. */
export const NB = ' '

/** "a, b und c". */
export const join = (items: string[], and: string): string =>
  items.length <= 1 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} ${and} ${items.at(-1)}`

/** "1 Kugel", "3 Kugeln"; French counts 0 and 1 in the singular (`french`). */
export const count = (n: number, one: string, many: string, french = false): string =>
  `${n} ${(french ? n < 2 : n === 1) ? one : many}`

/** " mit a und b" from the parts that are there, or "". */
export const withParts = (parts: string[], word: string, and: string): string => {
  const present = parts.filter(Boolean)
  return present.length ? ` ${word} ${present.join(` ${and} `)}` : ''
}

/** Hundreds, tens and ones of a block group, leaving out empty places ("0" when all are empty). */
export const placeParts = (
  [h, t, o]: [number, number, number],
  names: [[string, string], [string, string], [string, string]],
  and: string,
): string =>
  join(
    [h, t, o].flatMap((n, i) => (n ? [count(n, names[i]![0], names[i]![1])] : [])),
    and,
  ) || '0'

/** One pan of a balance: boxes with the variable and unit weights, or `nothing`. */
export const balanceSide =
  (box: [string, string], weight: [string, string], and: string, nothing: string) =>
  (x: number, u: number, v: string): string =>
    join(
      [x ? `${count(x, ...box)} ${v}` : '', u ? count(u, ...weight) : ''].filter(Boolean),
      and,
    ) || nothing

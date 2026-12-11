/**
 * A typical Swiss school year, for the prior on G (how far into the year the
 * student is) and for suggested exam dates (PLAN.md 8.9). Dates are day
 * numbers (days since 1970-01-01); the arithmetic uses UTC only, so it is the
 * same everywhere.
 *
 * The school year starts on the Monday on or after 11 August (calendar week
 * 33 in most cantons). Holidays vary by canton; this generic calendar leaves
 * out two autumn weeks, two at Christmas, one sports week, two spring weeks
 * and the summer from week 48 on, which leaves 40 teaching weeks. Teachers
 * move the suggested dates anyway.
 */

export const MS_PER_MINUTE = 60_000
export const MS_PER_DAY = 86_400_000

export function dayOf(year: number, month: number, date: number): number {
  return Date.UTC(year, month - 1, date) / MS_PER_DAY
}

export function dateOf(day: number): {
  year: number
  month: number
  date: number
  weekday: number
} {
  const d = new Date(day * MS_PER_DAY)
  // weekday: 0 = Monday … 6 = Sunday
  return {
    year: d.getUTCFullYear(),
    month: d.getUTCMonth() + 1,
    date: d.getUTCDate(),
    weekday: (d.getUTCDay() + 6) % 7,
  }
}

/** First day of the school year that begins in the calendar year `year`. */
export function schoolYearStartIn(year: number): number {
  const day = dayOf(year, 8, 11)
  const { weekday } = dateOf(day)
  return day + ((7 - weekday) % 7)
}

/** First day of the school year that contains `day`. */
export function schoolYearStart(day: number): number {
  const { year } = dateOf(day)
  const start = schoolYearStartIn(year)
  return day >= start ? start : schoolYearStartIn(year - 1)
}

/** Week indices (from the start) without school. */
const HOLIDAY_WEEKS = new Set([7, 8, 19, 20, 26, 34, 35])
const LAST_WEEK = 46

/** Teaching weeks of a school year as week indices from its start. */
export const TEACHING_WEEKS: readonly number[] = Array.from(
  { length: LAST_WEEK + 1 },
  (_, k) => k,
).filter((k) => !HOLIDAY_WEEKS.has(k))

/** Share of the school year's teaching that has passed on `day` (0 at the start, 1 from summer on). */
export function yearFraction(day: number): number {
  const week = Math.floor((day - schoolYearStart(day)) / 7)
  const done = TEACHING_WEEKS.filter((k) => k < week).length
  return Math.min(1, done / TEACHING_WEEKS.length)
}

/** The Wednesday of the teaching week reached at `fraction` of a school year starting on `start`. */
export function dayAtFraction(start: number, fraction: number): number {
  const i = Math.min(
    TEACHING_WEEKS.length - 1,
    Math.max(0, Math.floor(fraction * TEACHING_WEEKS.length)),
  )
  return start + TEACHING_WEEKS[i]! * 7 + 2
}

/** What every `omp` command is: its usage line, and what it does with its arguments. */
import { isLocale, type Locale } from '@openmathesis/core'

export interface Command {
  readonly usage: string
  /** The exit code; a `UsageError` prints the usage line. */
  readonly run: (args: string[]) => number | Promise<number>
}

/** The arguments do not fit the command. */
export class UsageError extends Error {}

/** `--locale de-CH,fr-CH`; without it, or with `all`, the fallback. */
export function localesOf(
  value: string | undefined,
  fallback: readonly Locale[],
): readonly Locale[] {
  if (!value || value === 'all') return fallback
  const list = value.split(',').map((s) => s.trim())
  for (const l of list) if (!isLocale(l)) throw new Error(`unknown locale ${l}`)
  return list as Locale[]
}

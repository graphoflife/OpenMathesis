/**
 * ICU-lite messages for pack catalogs (PLAN.md section 11), implemented by hand
 * because packs may run in a sandbox without `Intl`.
 *
 * Syntax:
 * - `{name}`: an argument.
 * - `{n, plural, =0 {…} one {…} other {…}}`: plural by CLDR category; `#`
 *   inside a branch is the number. Categories used: `one` and `other` (fr:
 *   one for 0 ≤ n < 2; de, it, en, rm: one for exactly 1).
 * - `{g, select, f {…} m {…} other {…}}`: choice by a string value.
 * - `other` is required in plural and select.
 * - Unlike full ICU, apostrophes are plain text (no quoting), and literal
 *   braces cannot be written. Messages never contain `$`: math comes in
 *   through arguments.
 */
import type { Locale } from '@openmathesis/core'

type Node =
  | { readonly k: 'text'; readonly text: string }
  | { readonly k: 'hash' }
  | { readonly k: 'arg'; readonly name: string }
  | {
      readonly k: 'plural' | 'select'
      readonly name: string
      readonly branches: ReadonlyMap<string, readonly Node[]>
    }

export class MessageSyntaxError extends Error {
  readonly at: number
  constructor(message: string, at: number) {
    super(message)
    this.at = at
  }
}

const NAME = /^[A-Za-z_][A-Za-z0-9_]*$/

class MessageParser {
  private pos = 0
  private readonly s: string
  constructor(s: string) {
    this.s = s
  }

  parse(): Node[] {
    const nodes = this.nodes(false)
    if (this.pos < this.s.length) throw new MessageSyntaxError('unexpected }', this.pos)
    return nodes
  }

  private nodes(inPlural: boolean): Node[] {
    const out: Node[] = []
    let text = ''
    const flush = () => {
      if (text) out.push({ k: 'text', text })
      text = ''
    }
    while (this.pos < this.s.length) {
      const c = this.s[this.pos]!
      if (c === '}') break
      if (c === '{') {
        flush()
        out.push(this.placeholder())
      } else if (c === '#' && inPlural) {
        flush()
        out.push({ k: 'hash' })
        this.pos++
      } else {
        text += c
        this.pos++
      }
    }
    flush()
    return out
  }

  private skipSpace() {
    while (this.pos < this.s.length && /\s/.test(this.s[this.pos]!)) this.pos++
  }

  private word(): string {
    this.skipSpace()
    const start = this.pos
    while (this.pos < this.s.length && /[^\s{},]/.test(this.s[this.pos]!)) this.pos++
    return this.s.slice(start, this.pos)
  }

  private expect(c: string) {
    this.skipSpace()
    if (this.s[this.pos] !== c) throw new MessageSyntaxError(`expected ${c}`, this.pos)
    this.pos++
  }

  private placeholder(): Node {
    const start = this.pos
    this.pos++ // {
    const name = this.word()
    if (!NAME.test(name)) throw new MessageSyntaxError(`bad argument name "${name}"`, start)
    this.skipSpace()
    if (this.s[this.pos] === '}') {
      this.pos++
      return { k: 'arg', name }
    }
    this.expect(',')
    const type = this.word()
    if (type !== 'plural' && type !== 'select') {
      throw new MessageSyntaxError(`unknown type "${type}"`, start)
    }
    this.expect(',')
    const branches = new Map<string, Node[]>()
    for (;;) {
      this.skipSpace()
      if (this.s[this.pos] === '}') {
        this.pos++
        break
      }
      const key = this.word()
      if (!key) throw new MessageSyntaxError('expected a branch', this.pos)
      if (branches.has(key)) throw new MessageSyntaxError(`branch "${key}" twice`, this.pos)
      this.expect('{')
      branches.set(key, this.nodes(type === 'plural'))
      this.expect('}')
    }
    if (!branches.has('other')) throw new MessageSyntaxError('missing "other" branch', start)
    return { k: type, name, branches }
  }
}

const cache = new Map<string, readonly Node[]>()

function parseMessage(message: string): readonly Node[] {
  let nodes = cache.get(message)
  if (!nodes) {
    nodes = new MessageParser(message).parse()
    if (cache.size > 5000) cache.clear()
    cache.set(message, nodes)
  }
  return nodes
}

/** CLDR plural category (the subset our five languages need for cardinals). */
export function pluralCategory(locale: Locale, value: number): 'one' | 'other' {
  const n = Math.abs(value)
  if (locale === 'fr-CH') return n < 2 ? 'one' : 'other'
  return n === 1 ? 'one' : 'other'
}

/** How argument values are turned into text, so one formatter serves display and speech. */
export interface MessageFormatter<A> {
  readonly locale: Locale
  /** Text of an argument value. */
  text(value: A): string
  /** Numeric value of a plural argument, or undefined if it is not a number. */
  number(value: A): number | undefined
  /** Selector of a select argument, or undefined if it is not a string. */
  selector(value: A): string | undefined
}

export function formatMessage<A>(
  message: string,
  args: Readonly<Record<string, A>>,
  f: MessageFormatter<A>,
): string {
  return formatNodes(parseMessage(message), args, f, undefined)
}

function formatNodes<A>(
  nodes: readonly Node[],
  args: Readonly<Record<string, A>>,
  f: MessageFormatter<A>,
  hash: A | undefined,
): string {
  let out = ''
  for (const node of nodes) {
    switch (node.k) {
      case 'text':
        out += node.text
        break
      case 'hash':
        out += hash === undefined ? '#' : f.text(hash)
        break
      case 'arg':
        out += f.text(argument(args, node.name))
        break
      case 'plural': {
        const value = argument(args, node.name)
        const n = f.number(value)
        if (n === undefined) throw new Error(`argument "${node.name}" must be a number`)
        const branch =
          node.branches.get(`=${n}`) ??
          node.branches.get(pluralCategory(f.locale, n)) ??
          node.branches.get('other')!
        out += formatNodes(branch, args, f, value)
        break
      }
      case 'select': {
        const key = f.selector(argument(args, node.name))
        if (key === undefined) throw new Error(`argument "${node.name}" must be a string`)
        out += formatNodes(node.branches.get(key) ?? node.branches.get('other')!, args, f, hash)
        break
      }
    }
  }
  return out
}

function argument<A>(args: Readonly<Record<string, A>>, name: string): A {
  if (!Object.hasOwn(args, name)) throw new Error(`missing argument "${name}"`)
  return args[name]!
}

/** Names of the arguments a message uses. */
export function messageArguments(message: string): string[] {
  const names = new Set<string>()
  const walk = (nodes: readonly Node[]) => {
    for (const node of nodes) {
      if (node.k === 'arg') names.add(node.name)
      if (node.k === 'plural' || node.k === 'select') {
        names.add(node.name)
        for (const branch of node.branches.values()) walk(branch)
      }
    }
  }
  walk(parseMessage(message))
  return [...names]
}

/**
 * Problems in a message catalog: a key missing in a locale, syntax errors,
 * dollar signs, ß in Swiss German, empty messages.
 */
export function checkMessages(
  messages: Readonly<Record<Locale, Readonly<Record<string, string>>>>,
  /** The pack's locales (`PackDef.locales`); default: every catalog in `messages`. */
  only?: readonly Locale[],
): string[] {
  const problems: string[] = []
  const locales = (Object.keys(messages) as Locale[]).filter((l) => !only || only.includes(l))
  const keys = new Set(locales.flatMap((l) => Object.keys(messages[l])))
  for (const key of [...keys].sort()) {
    for (const locale of locales) {
      const message = messages[locale][key]
      if (message === undefined) {
        problems.push(`${locale}: message "${key}" is missing`)
        continue
      }
      if (message.trim() === '') problems.push(`${locale}: message "${key}" is empty`)
      if (message.includes('$'))
        problems.push(`${locale}: message "${key}" contains $ (pass math as an argument)`)
      if (locale === 'de-CH' && message.includes('ß'))
        problems.push(`${locale}: message "${key}" contains ß`)
      try {
        parseMessage(message)
      } catch (error) {
        if (!(error instanceof MessageSyntaxError)) throw error
        problems.push(`${locale}: message "${key}": ${error.message} at ${error.at}`)
      }
    }
  }
  return problems
}

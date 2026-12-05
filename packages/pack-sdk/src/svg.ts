/**
 * SVG sanitizing for theme packs (PLAN.md 11: "the validator sanitizes SVG").
 * The input is parsed by a small strict scanner and written out again from
 * the parsed tree, keeping only listed elements and attributes. Nothing the
 * scanner does not understand survives: no scripts, no event handlers, no
 * styles, no external references, no entities beyond the five XML ones.
 * The app also shows every pack image through <img>, where SVG cannot run
 * scripts; sanitizing is the second wall, and keeps the files small and plain.
 */

const ELEMENTS = new Set([
  'svg',
  'g',
  'defs',
  'symbol',
  'use',
  'title',
  'desc',
  'path',
  'circle',
  'ellipse',
  'rect',
  'line',
  'polyline',
  'polygon',
  'text',
  'tspan',
  'linearGradient',
  'radialGradient',
  'stop',
  'clipPath',
  'mask',
  'pattern',
])

/** Elements whose text content is kept. */
const TEXT_ELEMENTS = new Set(['title', 'desc', 'text', 'tspan'])

const ATTRIBUTES = new Set([
  'xmlns',
  'viewBox',
  'width',
  'height',
  'preserveAspectRatio',
  'id',
  'd',
  'cx',
  'cy',
  'r',
  'rx',
  'ry',
  'x',
  'y',
  'x1',
  'y1',
  'x2',
  'y2',
  'dx',
  'dy',
  'fx',
  'fy',
  'points',
  'transform',
  'fill',
  'fill-opacity',
  'fill-rule',
  'stroke',
  'stroke-width',
  'stroke-opacity',
  'stroke-linecap',
  'stroke-linejoin',
  'stroke-dasharray',
  'stroke-dashoffset',
  'stroke-miterlimit',
  'opacity',
  'clip-rule',
  'clip-path',
  'mask',
  'offset',
  'stop-color',
  'stop-opacity',
  'gradientUnits',
  'gradientTransform',
  'spreadMethod',
  'patternUnits',
  'patternTransform',
  'maskUnits',
  'clipPathUnits',
  'font-size',
  'font-weight',
  'text-anchor',
  'dominant-baseline',
  'letter-spacing',
  'href',
  'xlink:href',
  'xmlns:xlink',
])

/** Attributes that may only point inside the file (`#id`). */
const REFERENCE_ATTRIBUTES = new Set(['href', 'xlink:href'])

export interface SanitizedSvg {
  /** The cleaned file; undefined when the input is not a usable SVG. */
  readonly svg?: string
  /** Element and attribute names that were dropped (each once). */
  readonly removed: readonly string[]
  /** Why the input could not be used at all. */
  readonly error?: 'not-svg' | 'malformed' | 'too-deep'
}

interface Node {
  readonly name: string
  readonly attrs: [string, string][]
  readonly children: (Node | string)[]
}

const TAG =
  /^<(\/?)([A-Za-z][\w:.-]*)((?:\s+[A-Za-z_:][\w:.-]*\s*=\s*(?:"[^"<]*"|'[^'<]*'))*)\s*(\/?)>/
const ATTR = /([A-Za-z_:][\w:.-]*)\s*=\s*(?:"([^"<]*)"|'([^'<]*)')/g
const MAX_DEPTH = 32

const XML_ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
}

/** Decodes the five XML entities and numeric references; anything else is dropped. */
function decode(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (_, name: string) => {
    if (name[0] === '#') {
      const code =
        name[1] === 'x' || name[1] === 'X' ? parseInt(name.slice(2), 16) : parseInt(name.slice(1))
      return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : ''
    }
    return XML_ENTITIES[name.toLowerCase()] ?? ''
  })
}

function escape(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/** A value is safe when it cannot reach outside the file or run anything. */
function safeValue(name: string, value: string): boolean {
  const v = value.toLowerCase().replace(/\s+/g, '')
  if (REFERENCE_ATTRIBUTES.has(name)) return /^#[\w.-]+$/.test(value.trim())
  if (/javascript:|data:|expression\(|@import|\\/.test(v)) return false
  // url() only to an element of the same file, as in fill="url(#grad)".
  for (const match of v.matchAll(/url\(([^)]*)\)/g)) {
    if (!/^['"]?#[\w.-]+['"]?$/.test(match[1] ?? '')) return false
  }
  return true
}

function parse(input: string): Node | 'malformed' | 'too-deep' {
  const root: Node = { name: '#root', attrs: [], children: [] }
  const stack: Node[] = [root]
  let i = 0
  while (i < input.length) {
    const lt = input.indexOf('<', i)
    const text = lt < 0 ? input.slice(i) : input.slice(i, lt)
    if (text.trim()) stack[stack.length - 1]!.children.push(decode(text))
    if (lt < 0) break
    const rest = input.slice(lt)
    if (rest.startsWith('<!--')) {
      const end = input.indexOf('-->', lt + 4)
      if (end < 0) return 'malformed'
      i = end + 3
      continue
    }
    if (rest.startsWith('<?') || rest.startsWith('<!')) {
      // Declarations, doctypes and CDATA are dropped; a doctype with an
      // internal subset ([...]) is refused rather than half understood.
      if (/^<!DOCTYPE[^>]*\[/i.test(rest)) return 'malformed'
      const end = rest.startsWith('<![CDATA[')
        ? input.indexOf(']]>', lt) + 2
        : input.indexOf('>', lt)
      if (end < lt) return 'malformed'
      i = end + 1
      continue
    }
    const match = TAG.exec(rest)
    if (!match) return 'malformed'
    const [whole, closing, name, attrText, selfClosing] = match
    i = lt + whole.length
    if (closing) {
      const top = stack.pop()
      if (!top || top.name !== name || stack.length === 0) return 'malformed'
      continue
    }
    const attrs: [string, string][] = []
    for (const a of (attrText ?? '').matchAll(ATTR)) {
      attrs.push([a[1]!, decode(a[2] ?? a[3] ?? '')])
    }
    const node: Node = { name: name!, attrs, children: [] }
    stack[stack.length - 1]!.children.push(node)
    if (!selfClosing) {
      stack.push(node)
      if (stack.length > MAX_DEPTH) return 'too-deep'
    }
  }
  if (stack.length !== 1) return 'malformed'
  return root
}

function write(node: Node, removed: Set<string>, inText: boolean): string {
  if (!ELEMENTS.has(node.name)) {
    removed.add(`<${node.name}>`)
    return ''
  }
  const attrs = node.attrs
    .filter(([name, value]) => {
      const ok = ATTRIBUTES.has(name) && safeValue(name, value)
      if (!ok) removed.add(name)
      return ok
    })
    .map(([name, value]) => ` ${name}="${escape(value)}"`)
    .join('')
  const keepsText = inText || TEXT_ELEMENTS.has(node.name)
  const inner = node.children
    .map((child) =>
      typeof child === 'string'
        ? keepsText
          ? escape(child)
          : ''
        : write(child, removed, keepsText),
    )
    .join('')
  return inner ? `<${node.name}${attrs}>${inner}</${node.name}>` : `<${node.name}${attrs}/>`
}

/** Cleans an SVG file; see the module comment. */
export function sanitizeSvg(input: string): SanitizedSvg {
  const parsed = parse(input.charCodeAt(0) === 0xfeff ? input.slice(1) : input)
  if (parsed === 'malformed' || parsed === 'too-deep') return { removed: [], error: parsed }
  const elements = parsed.children.filter((c): c is Node => typeof c !== 'string')
  const svg = elements[0]
  if (elements.length !== 1 || svg?.name !== 'svg') return { removed: [], error: 'not-svg' }
  const removed = new Set<string>()
  // The root always declares the SVG namespace, so <img> shows it.
  const attrs = svg.attrs.filter(([n]) => n !== 'xmlns')
  const root: Node = {
    name: 'svg',
    attrs: [['xmlns', 'http://www.w3.org/2000/svg'], ...attrs],
    children: svg.children,
  }
  const out = write(root, removed, false)
  removed.delete('xmlns')
  return { svg: out, removed: [...removed].sort() }
}

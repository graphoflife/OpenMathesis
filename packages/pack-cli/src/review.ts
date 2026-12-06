/**
 * `omp review-sheet`: one HTML document per language for a native reviewer
 * (PLAN.md section 11, gate G4). For every topic and skill it shows a sample
 * problem per level with its answer, hints, steps and the feedback on typical
 * mistakes, then the lessons, the summary and the "Wozu?" cards, each next to
 * a comparison language. An appendix lists every message of the pack (and of
 * the app, when given) so nothing is left unread. The document is
 * self-contained: math is MathML from KaTeX, no fonts or scripts are loaded.
 */
import katex from 'katex'
import { answerValueOf, localize, type Locale } from '@openmathesis/core'
import {
  describeScene,
  generateInstance,
  generatorIndex,
  packToolkit,
  parseRich,
  problemOf,
  type AnyGenerator,
  type ExampleRef,
  type LessonCard,
  type LevelDef,
  type PackDef,
  type Prompt,
  type Step,
  type SummaryBlock,
  type Toolkit,
  type UseCard,
} from '@openmathesis/pack-sdk'
import { valueText } from './sample.ts'

export interface ReviewOptions {
  /** The language under review. */
  readonly locale: Locale
  /** The language shown next to it (default de-CH, or en when reviewing de-CH). */
  readonly compare?: Locale
  /** Seed of the sample problems (one per level). */
  readonly seed?: string
  /** App catalogs (key → message) of the two languages, for the appendix. */
  readonly ui?: {
    readonly locale: Record<string, string>
    readonly compare: Record<string, string>
  }
}

const escape = (s: string): string =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function math(latex: string): string {
  return katex.renderToString(latex, { output: 'mathml', throwOnError: false })
}

/** Rich text ("Berechne $\frac{1}{4}$.") as HTML with MathML. */
function rich(text: string): string {
  try {
    return parseRich(text)
      .map((p) =>
        p.kind === 'math'
          ? math(p.latex)
          : p.lang
            ? `<i lang="${escape(p.lang)}">${escape(p.text)}</i>`
            : escape(p.text),
      )
      .join('')
  } catch {
    return escape(text)
  }
}

const said = (s: { readonly text: string; readonly spoken: string }): string =>
  `${rich(s.text)}${s.spoken !== s.text ? `<div class="spoken">🔈 ${escape(s.spoken)}</div>` : ''}`

const scene = (description: string): string => `<div class="scene">▣ ${escape(description)}</div>`

function stepsHtml(steps: readonly Step[], t: Toolkit): string {
  if (!steps.length) return ''
  return `<ol class="steps">${steps
    .map(
      (s) =>
        `<li>${said(s)}${s.math ? `<div>${math(s.math)}</div>` : ''}${
          s.scene ? scene(describeScene(s.scene, t.locale)) : ''
        }${s.sub ? `<div class="sub">▸ ${escape(s.sub.skill)}</div>` : ''}</li>`,
    )
    .join('')}</ol>`
}

function promptHtml(prompt: Prompt, t: Toolkit): string {
  const parts = [said(prompt)]
  for (const sc of prompt.scenes ?? []) parts.push(scene(describeScene(sc, t.locale)))
  const input = prompt.input
  const pictured = (label: string, picture?: string) =>
    `${rich(label)}${picture ? ` <span class="picture">[${escape(picture)}]</span>` : ''}`
  if (input.kind === 'choice') {
    parts.push(
      `<ol class="options">${input.options.map((o, i) => `<li>${pictured(o, input.pictures?.[i])}</li>`).join('')}</ol>`,
    )
  }
  if (input.kind === 'sort' || input.kind === 'order') {
    const list = (items: typeof input.items) =>
      items.map((item) => `<li>${pictured(item.label, item.picture)}</li>`).join('')
    parts.push(`<ul class="options">${list(input.items)}</ul>`)
    if (input.kind === 'sort') parts.push(`<p>→</p><ul class="options">${list(input.groups)}</ul>`)
  }
  if (input.kind === 'tiles') {
    parts.push(
      `<ul class="options" lang="${escape(input.lang)}">${input.tiles.map((w) => `<li>${escape(w)}</li>`).join('')}</ul>`,
    )
  }
  return parts.join('')
}

/** One sample problem of a generator in one language. */
function problemCell(gen: AnyGenerator, level: number, seed: string, t: Toolkit): string {
  const instance = generateInstance(gen, level, seed)
  const problem = problemOf(gen, instance, t)
  const parts = [promptHtml(problem.prompt, t)]
  const answer = answerValueOf(problem.answer)
  const answerText =
    answer.kind === 'choice' && problem.prompt.input.kind === 'choice'
      ? rich(problem.prompt.input.options[answer.index] ?? '')
      : escape(
          valueText(
            answer,
            t.locale,
            answer.kind === 'sort' || answer.kind === 'order' ? problem.prompt.input : undefined,
          ),
        )
  parts.push(`<div class="answer">✓ ${answerText}</div>`)
  const hints = gen.hints?.(instance.data, t) ?? []
  if (hints.length)
    parts.push(`<ul class="hints">${hints.map((h) => `<li>💡 ${said(h)}</li>`).join('')}</ul>`)
  parts.push(stepsHtml(gen.explain(instance.data, t), t))
  const feedback = problem.bugs
    .map((bug) => ({ bug, said: gen.feedback?.(bug.tag, instance.data, t) }))
    .filter((f) => f.said)
  if (feedback.length) {
    parts.push(
      `<ul class="feedback">${feedback
        .map(
          (f) =>
            `<li><span class="tag">${escape(valueText(f.bug.answer, t.locale))}</span> ${said(f.said!)}</li>`,
        )
        .join('')}</ul>`,
    )
  }
  return parts.join('')
}

function exampleHtml(ref: ExampleRef, generators: ReadonlyMap<string, AnyGenerator>, t: Toolkit) {
  const gen = generators.get(ref.generator)
  if (!gen) return escape(ref.generator)
  const data = ref.data ?? generateInstance(gen, ref.level, ref.seed).data
  const problem = problemOf(gen, { generator: gen.id, data, level: ref.level, seed: ref.seed }, t)
  return `${promptHtml(problem.prompt, t)}${stepsHtml(gen.explain(data, t), t)}`
}

function cardHtml(
  card: LessonCard,
  generators: ReadonlyMap<string, AnyGenerator>,
  t: Toolkit,
): string {
  switch (card.kind) {
    case 'explain':
      return `${said(card.said)}${card.scene ? scene(describeScene(card.scene, t.locale)) : ''}`
    case 'example':
      return exampleHtml(card, generators, t)
    case 'practice':
      return `${said(card.said)}<div class="sub">▸ ${escape(card.generator)}</div>`
  }
}

function blockHtml(
  block: SummaryBlock,
  generators: ReadonlyMap<string, AnyGenerator>,
  t: Toolkit,
): string {
  switch (block.kind) {
    case 'heading':
      return `<strong>${rich(block.said.text)}</strong>`
    case 'text':
      return said(block.said)
    case 'rule':
      return `${said(block.said)}${block.math ? `<div>${math(block.math)}</div>` : ''}`
    case 'picture':
      return `${scene(describeScene(block.scene, t.locale))}${block.said ? said(block.said) : ''}`
    case 'example':
      return exampleHtml(block, generators, t)
    case 'words':
      return `<dl>${block.items
        .map((i) => `<dt>${rich(i.word.text)}</dt><dd>${rich(i.meaning.text)}</dd>`)
        .join('')}</dl>`
  }
}

function useHtml(card: UseCard, t: Toolkit): string {
  const parts = [`<strong>${rich(card.who.text)}</strong>`, said(card.said)]
  if (card.scene) parts.push(scene(describeScene(card.scene, t.locale)))
  if (card.model) {
    const m = card.model
    parts.push(
      `<div class="model">↔ ${rich(m.label.text)} (${m.min}–${m.max})<ul>${m.lines
        .map(
          (l) =>
            `<li>${rich(l.label.text)}: <code>${escape(l.expr)}</code> ${escape(l.unit ?? '')}</li>`,
        )
        .join('')}</ul></div>`,
    )
  }
  return parts.join('')
}

/** A row: what it is, the language under review, the comparison language, room for notes. */
const row = (label: string, a: string, b: string): string =>
  `<tr><th>${label}</th><td>${a}</td><td class="compare">${b}</td><td class="notes"></td></tr>`

function catalogRows(a: Record<string, string>, b: Record<string, string>): string {
  return Object.keys(a)
    .sort()
    .map((key) => row(`<code>${escape(key)}</code>`, escape(a[key]!), escape(b[key] ?? '')))
    .join('')
}

const INTRO = `
<p><strong>Deutsch.</strong> Lies jede Zeile in der linken Spalte. Ist der Satz richtig, natürlich und für die
Klasse verständlich? Stimmen Zahlen, Masseinheiten und Satzzeichen? Notiere Korrekturen in der rechten Spalte.
Die mittlere Spalte zeigt dieselbe Stelle in der Vergleichssprache. 🔈 ist der vorgelesene Text, ▣ die
Beschreibung eines Bildes, ✓ die richtige Antwort, 💡 ein Hinweis, ▸ ein Teilschritt mit eigener Erklärung.
Im Anhang stehen alle Texte als Vorlagen: {n} ist ein Platzhalter für eine Zahl oder einen Term.</p>
<p><strong>English.</strong> Read each line in the left column. Is the sentence correct, natural and clear for
the school year? Are numbers, units and punctuation right? Write corrections in the right column. The middle
column shows the same place in the comparison language. 🔈 is the read-aloud text, ▣ describes a picture,
✓ is the answer, 💡 a hint, ▸ a sub-step with its own explanation. The appendix lists every text as a
template: {n} stands for a number or a term.</p>`

const STYLE = `
body { font: 15px/1.45 system-ui, sans-serif; margin: 2rem; color: #000; background: #fff; }
h1 { font-size: 1.6rem; } h2 { margin-top: 2.5rem; border-bottom: 2px solid #000; }
h3 { margin-top: 1.5rem; } h4 { margin: 1rem 0 .3rem; font-family: monospace; font-weight: normal; }
table { border-collapse: collapse; width: 100%; table-layout: fixed; margin-bottom: .5rem; }
th, td { border: 1px solid #999; padding: .4rem .5rem; vertical-align: top; text-align: left; }
th { width: 9rem; font-weight: normal; font-size: .85rem; }
td.compare { color: #444; } td.notes { width: 12rem; }
.spoken, .scene, .sub, .tag { font-size: .85rem; color: #444; }
.answer { margin-top: .3rem; font-weight: bold; }
ol, ul, dl { margin: .3rem 0; padding-left: 1.3rem; } dd { margin-left: 1rem; }
.hints, .feedback { list-style: none; padding-left: 0; } .feedback li { margin-top: .2rem; }
.tag { border: 1px solid #999; padding: 0 .25rem; }
nav ol { columns: 2; }
@media print { body { margin: 0; } h2 { break-before: page; } tr { break-inside: avoid; } }
`

/** The review sheet of a pack in one language, as a complete HTML document. */
export function reviewSheet(pack: PackDef, options: ReviewOptions): string {
  const locale = options.locale
  const compare = options.compare ?? (locale === 'de-CH' ? 'en' : 'de-CH')
  const seed = options.seed ?? 'review'
  const tA = packToolkit(pack, locale)
  const tB = packToolkit(pack, compare)
  const generators = generatorIndex(pack)
  const name = (n: Parameters<typeof localize>[0]) => escape(localize(n, locale))
  const nameB = (n: Parameters<typeof localize>[0]) => escape(localize(n, compare))
  const out: string[] = []

  out.push(
    `<!doctype html><html lang="${locale}"><head><meta charset="utf-8">`,
    `<meta name="viewport" content="width=device-width, initial-scale=1">`,
    `<title>${escape(localize(pack.names, locale))} · ${locale}</title><style>${STYLE}</style></head><body>`,
    `<h1>${escape(localize(pack.names, locale))}: ${locale} ↔ ${compare}</h1>`,
    `<p>Pack <code>${escape(pack.id)}</code> ${escape(pack.version)}</p>`,
    INTRO,
    `<nav><ol>${pack.topics.map((t) => `<li><a href="#${escape(t.id)}">${name(t.names)}</a></li>`).join('')}<li><a href="#messages">Messages</a></li></ol></nav>`,
  )

  const topics = [...pack.topics].sort((a, b) => a.years[0] - b.years[0] || a.years[1] - b.years[1])
  for (const topic of topics) {
    out.push(
      `<h2 id="${escape(topic.id)}">${name(topic.names)} <small>(${nameB(topic.names)} · ${topic.years[0]}–${topic.years[1]})</small></h2>`,
    )
    for (const skillId of topic.skills) {
      const skill = pack.skills.find((s) => s.id === skillId)
      if (!skill) continue
      out.push(`<h3>${name(skill.names)} <small>(${nameB(skill.names)})</small></h3>`)
      for (const gen of pack.generators.filter((g) => g.skill === skillId)) {
        out.push(`<h4>${escape(gen.id)}</h4><table>`)
        ;(gen.levels as readonly LevelDef[]).forEach((level, i) => {
          const label = `${name(level.names)}${level.extended ? ' *' : ''}`
          out.push(row(label, problemCell(gen, i, seed, tA), problemCell(gen, i, seed, tB)))
        })
        out.push('</table>')
      }
      for (const lesson of pack.lessons.filter((l) => l.skill === skillId)) {
        const cardsA = lesson.cards(tA)
        const cardsB = lesson.cards(tB)
        out.push(`<h4>${escape(lesson.id)}: ${name(lesson.names)}</h4><table>`)
        cardsA.forEach((card, i) =>
          out.push(
            row(
              card.kind,
              cardHtml(card, generators, tA),
              cardsB[i] ? cardHtml(cardsB[i], generators, tB) : '',
            ),
          ),
        )
        out.push('</table>')
      }
    }
    const summary = pack.summaries?.find((s) => s.topic === topic.id)
    if (summary) {
      const a = summary.blocks(tA)
      const b = summary.blocks(tB)
      out.push(`<h3>Summary</h3><table>`)
      a.forEach((block, i) =>
        out.push(
          row(
            block.kind,
            blockHtml(block, generators, tA),
            b[i] ? blockHtml(b[i], generators, tB) : '',
          ),
        ),
      )
      out.push('</table>')
    }
    const uses = (pack.uses ?? []).filter((u) => u.topic === topic.id)
    if (uses.length) {
      out.push(`<h3>Wozu?</h3><table>`)
      for (const use of uses) {
        out.push(
          row(
            `${escape(use.perspective)} · ${escape(use.field)} · ${use.years[0]}–${use.years[1]}`,
            useHtml(use.card(tA), tA),
            useHtml(use.card(tB), tB),
          ),
        )
      }
      out.push('</table>')
    }
  }

  out.push(
    `<h2 id="messages">Messages</h2><table>`,
    catalogRows(pack.messages[locale], pack.messages[compare]),
    '</table>',
  )
  if (options.ui) {
    out.push(
      `<h2 id="ui">App</h2><table>`,
      catalogRows(options.ui.locale, options.ui.compare),
      '</table>',
    )
  }
  out.push('</body></html>')
  return out.join('\n')
}

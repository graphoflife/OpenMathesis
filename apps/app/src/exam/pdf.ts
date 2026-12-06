/**
 * The exam as a PDF (PLAN.md 10.2), written in the browser and handed to the
 * file port: A4, vector text in Andika, formulas and figures as vector paths.
 * Layout: per variant a header (title, name, class, date, points), the
 * problems with their answer space and squared paper for the working, then
 * the solution key; a footer with the pack version, the seed and the page.
 * A problem is never split across pages.
 */
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { jsPDF } from 'jspdf'
import 'svg2pdf.js'
import { escapeRich, parseRich, type Rich, type Scene } from '@openmathesis/pack-sdk'
import type { AnswerSpace, DocProblem, DocSolution, DocVariant, ExamDoc } from '@openmathesis/exam'
import { SceneView } from '@openmathesis/widgets'
import { examFonts } from './font.ts'
import { mathBox, type MathBox } from './math.ts'

export interface PdfLabels {
  readonly name: string
  readonly className: string
  readonly date: string
  readonly points: string
  /** "(2 P.)" for a problem's points. */
  readonly problemPoints: (points: number) => string
  /** "Serie A". */
  readonly variant: (label: string) => string
  /** "Lösungen – Serie A" or "Lösungen". */
  readonly solutions: (label: string | undefined) => string
  /** "Seite 2 von 5". */
  readonly page: (page: number, total: number) => string
  /** The left part of the footer: app, pack version and seed. */
  readonly footer: string
}

const PAGE_W = 210
const PAGE_H = 297
const MARGIN = 18
const BOTTOM = PAGE_H - 16
const CONTENT_W = PAGE_W - 2 * MARGIN
/** Indent of a problem's body after its number. */
const INDENT = 9
/** mm per point. */
const PT = 25.4 / 72
const BODY_PT = 11.5
const FONT = 'Andika'
/** Highest figure, mm. */
const FIGURE_MAX_H = 42
/** Squared paper: 5 mm. */
const SQUARE = 5

interface Palette {
  ink: string
  muted: string
  rule: string
  grid: string
  fill: string
}

function palette(): Palette {
  const css = getComputedStyle(document.documentElement)
  const v = (name: string) => css.getPropertyValue(name).trim()
  return {
    ink: v('--print-ink'),
    muted: v('--print-muted'),
    rule: v('--print-rule'),
    grid: v('--print-grid'),
    fill: v('--print-fill'),
  }
}

type Run =
  | { kind: 'text'; x: number; text: string }
  | { kind: 'math'; x: number; box: MathBox; scale: number }

interface Line {
  runs: Run[]
  width: number
  ascent: number
  descent: number
}

/** Something to draw at a given top, with its height known beforehand. */
interface Block {
  height: number
  draw: (top: number) => Promise<void>
}

class Writer {
  readonly pdf: jsPDF
  readonly colors = palette()
  /** Hidden host for SVG elements: svg2pdf needs them in the document. */
  private readonly host: HTMLElement
  private y = MARGIN

  constructor(pdf: jsPDF) {
    this.pdf = pdf
    this.host = document.createElement('div')
    this.host.setAttribute('data-print', '')
    this.host.setAttribute('aria-hidden', 'true')
    Object.assign(this.host.style, {
      position: 'fixed',
      left: '-10000px',
      top: '0',
      width: '1000px',
      visibility: 'hidden',
    })
    document.body.append(this.host)
  }

  dispose() {
    this.host.remove()
  }

  // Text and math ------------------------------------------------------------

  font(size: number, bold = false) {
    this.pdf.setFont(FONT, bold ? 'bold' : 'normal')
    this.pdf.setFontSize(size)
  }

  /** Lays out rich text into lines of at most `width` mm. */
  layout(rich: Rich, width: number, size = BODY_PT, bold = false): Line[] {
    this.font(size, bold)
    const em = size * PT
    const space = this.pdf.getTextWidth(' ')
    const lines: Line[] = []
    let line: Line = { runs: [], width: 0, ascent: em * 0.8, descent: em * 0.25 }
    const place = (
      w: number,
      run: (x: number) => Run,
      ascent: number,
      descent: number,
      gap: boolean,
    ) => {
      const lead = gap && line.runs.length ? space : 0
      if (line.runs.length && line.width + lead + w > width) {
        lines.push(line)
        line = { runs: [], width: 0, ascent: em * 0.8, descent: em * 0.25 }
      }
      const x = line.width + (line.runs.length ? lead : 0)
      line.runs.push(run(x))
      line.width = x + w
      line.ascent = Math.max(line.ascent, ascent)
      line.descent = Math.max(line.descent, descent)
    }
    let parts: ReturnType<typeof parseRich>
    try {
      parts = parseRich(rich)
    } catch {
      parts = [{ kind: 'text', text: rich }]
    }
    // A space separates two parts; none glues them ("3.", "(x").
    let spaced = false
    for (const part of parts) {
      if (part.kind === 'math') {
        const box = mathBox(part.latex)
        const run = (x: number): Run => ({ kind: 'math', x, box, scale: em })
        place(box.width * em, run, box.ascent * em, box.depth * em, spaced)
        spaced = false
        continue
      }
      for (const token of part.text.split(/( +)/)) {
        if (!token) continue
        if (token.startsWith(' ')) {
          spaced = true
          continue
        }
        const run = (x: number): Run => ({ kind: 'text', x, text: token })
        place(this.pdf.getTextWidth(token), run, em * 0.8, em * 0.25, spaced)
        spaced = false
      }
    }
    if (line.runs.length) lines.push(line)
    return lines
  }

  /** Lines as a block: `lineGap` mm between lines. */
  richBlock(
    rich: Rich,
    width: number,
    x: number,
    size = BODY_PT,
    bold = false,
    color = this.colors.ink,
  ): Block {
    const lines = this.layout(rich, width, size, bold)
    const gap = size * PT * 0.35
    const height = lines.reduce((h, l) => h + l.ascent + l.descent + gap, 0)
    return {
      height,
      draw: async (top) => {
        let y = top
        for (const l of lines) {
          y += l.ascent
          await this.drawLine(l, x, y, size, bold, color)
          y += l.descent + gap
        }
      },
    }
  }

  async drawLine(
    line: Line,
    x: number,
    baseline: number,
    size: number,
    bold: boolean,
    color: string,
  ) {
    for (const run of line.runs) {
      if (run.kind === 'text') {
        this.font(size, bold)
        this.pdf.setTextColor(color)
        this.pdf.text(run.text, x + run.x, baseline)
      } else {
        const { box, scale } = run
        await this.svg(
          box.svg,
          x + run.x,
          baseline - box.ascent * scale,
          box.width * scale,
          (box.ascent + box.depth) * scale,
          color,
        )
      }
    }
  }

  /** Display math on its own line, a little larger. */
  mathBlock(latex: string, x: number, size = BODY_PT * 1.25): Block {
    const box = mathBox(latex, true)
    const em = size * PT
    const scale = Math.min(1, (CONTENT_W - INDENT) / (box.width * em))
    return {
      height: (box.ascent + box.depth) * em * scale + 2,
      draw: (top) =>
        this.svg(
          box.svg,
          x,
          top + 1,
          box.width * em * scale,
          (box.ascent + box.depth) * em * scale,
          this.colors.ink,
        ),
    }
  }

  /** Draws SVG markup into the PDF at x, y with the given size (mm). */
  async svg(markup: string, x: number, y: number, width: number, height: number, color: string) {
    const el = new DOMParser().parseFromString(markup, 'image/svg+xml').documentElement
    const svg = document.importNode(el, true) as unknown as SVGSVGElement
    svg.setAttribute('color', color)
    for (const node of [svg, ...svg.querySelectorAll('*')]) {
      for (const attr of ['fill', 'stroke']) {
        if (node.getAttribute(attr) === 'currentColor') node.setAttribute(attr, color)
      }
    }
    this.host.append(svg)
    try {
      await this.pdf.svg(svg, { x, y, width, height })
    } finally {
      svg.remove()
    }
  }

  /** A figure: the app's scene renderer in print colours, at most `maxWidth` mm wide. */
  sceneBlock(scene: Scene, locale: ExamDoc['locale'], x: number, maxWidth: number): Block {
    // Pictures are files of the app, not drawings: paper shows the labels instead (exam.md).
    if (scene.type === 'picture') return { height: 0, draw: () => Promise.resolve() }
    this.host.innerHTML = renderToStaticMarkup(createElement(SceneView, { scene, locale }))
    const svg = this.host.querySelector('svg')
    if (!svg) return { height: 0, draw: () => Promise.resolve() }
    // Resolve the theme tokens to colours: the PDF knows no CSS variables.
    for (const node of [svg, ...svg.querySelectorAll('*')]) {
      if (node.closest('defs') && node.tagName !== 'pattern' && !node.closest('pattern')) continue
      const style = getComputedStyle(node)
      if (node.getAttribute('style')?.includes('var(') || node.hasAttribute('style')) {
        node.setAttribute('fill', style.fill)
        node.setAttribute('stroke', style.stroke)
        if (style.strokeWidth)
          node.setAttribute('stroke-width', style.strokeWidth.replace('px', ''))
        node.removeAttribute('style')
      }
      if (node.tagName === 'text') node.setAttribute('font-family', FONT)
    }
    const viewBox = (svg.getAttribute('viewBox') ?? '0 0 100 50').split(' ').map(Number)
    const [, , vw = 100, vh = 50] = viewBox
    const px = Number(svg.getAttribute('width')) || vw
    // At most a sixth of the page high: the figure helps, the answer needs the room.
    const width = Math.min(maxWidth, px * 0.2646 * 0.9, (FIGURE_MAX_H * vw) / vh)
    const height = (width * vh) / vw
    const markup = svg.outerHTML
    this.host.innerHTML = ''
    return {
      height: height + 3,
      draw: (top) => this.svg(markup, x, top + 1.5, width, height, this.colors.ink),
    }
  }

  // Pages --------------------------------------------------------------------

  /** Places blocks as one unit: on this page if they fit, else at the top of the next. */
  async place(blocks: readonly Block[], after = 0) {
    const height = blocks.reduce((h, b) => h + b.height, 0)
    if (this.y + height > BOTTOM && this.y > MARGIN + 1) this.newPage()
    for (const b of blocks) {
      await b.draw(this.y)
      this.y += b.height
    }
    this.y += after
  }

  newPage() {
    this.pdf.addPage('a4', 'portrait')
    this.y = MARGIN
  }

  get top() {
    return this.y
  }

  gap(mm: number) {
    this.y += mm
  }
}

// The pieces of an exam -------------------------------------------------------

function headerBlocks(w: Writer, doc: ExamDoc, variant: DocVariant, labels: PdfLabels): Block[] {
  const { pdf, colors } = w
  return [
    {
      height: 11,
      draw: async (top) => {
        w.font(18, true)
        pdf.setTextColor(colors.ink)
        pdf.text(doc.title, MARGIN, top + 7, { maxWidth: CONTENT_W - 30 })
        if (doc.labelled) {
          w.font(12, true)
          pdf.text(labels.variant(variant.label), PAGE_W - MARGIN, top + 7, { align: 'right' })
        }
        return Promise.resolve()
      },
    },
    {
      height: 16,
      draw: (top) => {
        w.font(10.5)
        pdf.setTextColor(colors.muted)
        pdf.setDrawColor(colors.rule)
        pdf.setLineWidth(0.25)
        const field = (label: string, x: number, width: number, y: number) => {
          pdf.text(label, x, y)
          const start = x + pdf.getTextWidth(label) + 2
          pdf.line(start, y + 1, x + width, y + 1)
        }
        field(labels.name, MARGIN, 92, top + 6)
        field(labels.className, MARGIN + 98, 34, top + 6)
        field(labels.date, MARGIN + 138, CONTENT_W - 138, top + 6)
        if (doc.worksheet) return Promise.resolve()
        const total = `/ ${doc.points}`
        w.font(10.5)
        const totalWidth = pdf.getTextWidth(total)
        pdf.text(total, PAGE_W - MARGIN, top + 13.5, { align: 'right' })
        const label = labels.points
        const labelX = PAGE_W - MARGIN - totalWidth - 22 - pdf.getTextWidth(label)
        pdf.text(label, labelX, top + 13.5)
        pdf.line(
          PAGE_W - MARGIN - totalWidth - 20,
          top + 14.5,
          PAGE_W - MARGIN - totalWidth - 2,
          top + 14.5,
        )
        return Promise.resolve()
      },
    },
    {
      height: 6,
      draw: (top) => {
        pdf.setDrawColor(colors.ink)
        pdf.setLineWidth(0.5)
        pdf.line(MARGIN, top + 1, PAGE_W - MARGIN, top + 1)
        return Promise.resolve()
      },
    },
  ]
}

/** Number and points beside the first block of a problem. */
function numbered(w: Writer, n: number, points: string | undefined, first: Block): Block {
  return {
    height: first.height,
    draw: async (top) => {
      w.font(BODY_PT, true)
      w.pdf.setTextColor(w.colors.ink)
      w.pdf.text(`${n}.`, MARGIN, top + BODY_PT * PT * 0.8)
      if (points) {
        w.font(9.5)
        w.pdf.setTextColor(w.colors.muted)
        w.pdf.text(points, PAGE_W - MARGIN, top + BODY_PT * PT * 0.8, { align: 'right' })
      }
      await first.draw(top)
    },
  }
}

function boxAt(w: Writer, x: number, y: number, width: number, height: number) {
  w.pdf.setDrawColor(w.colors.rule)
  w.pdf.setLineWidth(0.35)
  w.pdf.roundedRect(x, y, width, height, 1.2, 1.2, 'S')
}

function answerBlock(w: Writer, space: AnswerSpace): Block {
  const x = MARGIN + INDENT
  const inline = (rich: Rich | undefined) => (rich ? w.layout(rich, 60)[0] : undefined)
  // Units are plain text; laid out like the labels so the exam font is used.
  const unitLine = (text: string | undefined) => (text ? inline(escapeRich(text)) : undefined)
  switch (space.kind) {
    case 'box':
    case 'quotientRemainder': {
      const before = space.kind === 'box' ? inline(space.before) : undefined
      const after = space.kind === 'box' ? inline(space.after) : undefined
      const unit = space.kind === 'box' ? space.unit : undefined
      const unitText = unitLine(unit?.text)
      return {
        height: 13,
        draw: async (top) => {
          let at = x
          const baseline = top + 8
          if (before) {
            await w.drawLine(before, at, baseline, BODY_PT, false, w.colors.ink)
            at += before.width + 2
          }
          if (unitText && unit?.before) {
            await w.drawLine(unitText, at, baseline, BODY_PT, false, w.colors.ink)
            at += unitText.width + 2
          }
          boxAt(w, at, top + 2, 34, 9)
          at += 36
          if (space.kind === 'quotientRemainder') {
            w.font(BODY_PT, true)
            w.pdf.text('R', at, baseline)
            boxAt(w, at + 6, top + 2, 20, 9)
          }
          if (unitText && !unit?.before) {
            await w.drawLine(unitText, at, baseline, BODY_PT, false, w.colors.ink)
            at += unitText.width + 2
          }
          if (after) await w.drawLine(after, at, baseline, BODY_PT, false, w.colors.ink)
        },
      }
    }
    case 'compound': {
      const units = space.units.map((u) => unitLine(u))
      return {
        height: 13,
        draw: async (top) => {
          let at = x
          const baseline = top + 8
          for (const unit of units) {
            boxAt(w, at, top + 2, 20, 9)
            at += 22
            if (unit) {
              await w.drawLine(unit, at, baseline, BODY_PT, false, w.colors.ink)
              at += unit.width + 4
            }
          }
        },
      }
    }
    case 'point':
      return {
        height: 13,
        draw: (top) => {
          const baseline = top + 8
          w.font(BODY_PT, true)
          w.pdf.setTextColor(w.colors.ink)
          w.pdf.text('(', x, baseline)
          boxAt(w, x + 4, top + 2, 20, 9)
          w.pdf.text('|', x + 26.5, baseline)
          boxAt(w, x + 30, top + 2, 20, 9)
          w.pdf.text(')', x + 52, baseline)
          return Promise.resolve()
        },
      }
    case 'fraction': {
      const before = inline(space.before)
      const unit = unitLine(space.unit?.text)
      return {
        height: 23,
        draw: async (top) => {
          let at = x
          if (before) {
            await w.drawLine(before, at, top + 12.5, BODY_PT, false, w.colors.ink)
            at += before.width + 2
          }
          if (unit && space.unit?.before) {
            await w.drawLine(unit, at, top + 12.5, BODY_PT, false, w.colors.ink)
            at += unit.width + 2
          }
          if (space.mixed) {
            boxAt(w, at, top + 7, 12, 9)
            at += 14
          }
          boxAt(w, at, top + 1.5, 16, 8.5)
          w.pdf.setDrawColor(w.colors.ink)
          w.pdf.setLineWidth(0.5)
          w.pdf.line(at - 1, top + 11.5, at + 17, top + 11.5)
          boxAt(w, at, top + 13, 16, 8.5)
          if (unit && !space.unit?.before) {
            await w.drawLine(unit, at + 19, top + 12.5, BODY_PT, false, w.colors.ink)
          }
        },
      }
    }
    case 'lines': {
      const before = inline(space.before)
      // Word tiles to build the sentence from, above the line: "Ik · woon · in · Utrecht".
      const words = space.words?.length
        ? w.richBlock(space.words.map(escapeRich).join('  ·  '), CONTENT_W - INDENT, x)
        : undefined
      const above = words ? words.height + 2 : 0
      return {
        height: space.rows * 10 + 2 + above,
        draw: async (start) => {
          if (words) await words.draw(start)
          const top = start + above
          w.pdf.setDrawColor(w.colors.rule)
          w.pdf.setLineWidth(0.3)
          for (let r = 0; r < space.rows; r++) {
            const y = top + 9 + r * 10
            let start = x
            if (r === 0 && before) {
              await w.drawLine(before, x, y - 1, BODY_PT, false, w.colors.ink)
              start += before.width + 2
            }
            w.pdf.line(start, y, PAGE_W - MARGIN, y)
          }
        },
      }
    }
    case 'choice': {
      const options = space.options.map((o, i) => ({
        letter: String.fromCharCode(65 + i),
        block: w.richBlock(o, CONTENT_W - INDENT - 14, x + 12),
      }))
      const height = options.reduce((h, o) => h + Math.max(o.block.height, 7) + 1.5, 1)
      return {
        height,
        draw: async (top) => {
          let y = top + 1
          for (const o of options) {
            w.pdf.setDrawColor(w.colors.rule)
            w.pdf.setLineWidth(0.35)
            w.pdf.circle(x + 2.2, y + 2.6, 2.2, 'S')
            w.font(10, true)
            w.pdf.setTextColor(w.colors.muted)
            w.pdf.text(o.letter, x + 6, y + 3.8)
            await o.block.draw(y)
            y += Math.max(o.block.height, 7) + 1.5
          }
        },
      }
    }
    case 'sort':
    case 'order': {
      // Sort: the groups lettered A, B, C, then a box per item for its group's letter.
      // Order: a box per item for its place. Pictures are not printed; the labels are.
      const groups =
        space.kind === 'sort'
          ? space.groups.map((g, i) => ({
              letter: String.fromCharCode(65 + i),
              block: w.richBlock(g, CONTENT_W - INDENT - 14, x + 8),
            }))
          : []
      const items = space.items.map((item) => w.richBlock(item, CONTENT_W - INDENT - 16, x + 13))
      const row = (h: number) => Math.max(h, 9) + 1.5
      const height =
        groups.reduce((h, g) => h + row(g.block.height), 1) +
        (groups.length ? 2 : 0) +
        items.reduce((h, b) => h + row(b.height), 0)
      return {
        height,
        draw: async (top) => {
          let y = top + 1
          for (const g of groups) {
            w.font(BODY_PT, true)
            w.pdf.setTextColor(w.colors.ink)
            w.pdf.text(`${g.letter}:`, x, y + 5)
            await g.block.draw(y)
            y += row(g.block.height)
          }
          if (groups.length) y += 2
          for (const item of items) {
            boxAt(w, x, y, 9, 8)
            await item.draw(y)
            y += row(item.height)
          }
        },
      }
    }
  }
}

function gridBlock(w: Writer, rows: number): Block {
  const x = MARGIN + INDENT
  const width = Math.floor((CONTENT_W - INDENT) / SQUARE) * SQUARE
  return {
    height: rows * SQUARE + 3,
    draw: (top) => {
      w.pdf.setDrawColor(w.colors.grid)
      w.pdf.setLineWidth(0.15)
      const y0 = top + 1.5
      for (let r = 0; r <= rows; r++) w.pdf.line(x, y0 + r * SQUARE, x + width, y0 + r * SQUARE)
      for (let c = 0; c <= width / SQUARE; c++) {
        w.pdf.line(x + c * SQUARE, y0, x + c * SQUARE, y0 + rows * SQUARE)
      }
      return Promise.resolve()
    },
  }
}

function problemBlocks(w: Writer, doc: ExamDoc, p: DocProblem, labels: PdfLabels): Block[] {
  const x = MARGIN + INDENT
  const width = CONTENT_W - INDENT - 16
  const blocks: Block[] = []
  if (p.lead) blocks.push(w.richBlock(p.lead, width, x))
  if (p.math) blocks.push(w.mathBlock(p.math, x))
  for (const scene of p.scenes)
    blocks.push(w.sceneBlock(scene, doc.locale, x, Math.min(120, width)))
  blocks.push(answerBlock(w, p.space))
  if (p.working) blocks.push(gridBlock(w, p.working))
  const [first, ...rest] = blocks
  return [
    numbered(w, p.n, doc.worksheet ? undefined : labels.problemPoints(p.points), first!),
    ...rest,
  ]
}

function solutionBlocks(w: Writer, s: DocSolution, labels: PdfLabels): Block[] {
  const x = MARGIN + INDENT
  const width = CONTENT_W - INDENT - 16
  const blocks: Block[] = [
    numbered(
      w,
      s.n,
      labels.problemPoints(s.points),
      w.richBlock(s.answer, width, x, BODY_PT, true),
    ),
  ]
  for (const step of s.steps) {
    blocks.push(w.richBlock(step.text, width - 4, x + 4, 9.5, false, w.colors.muted))
    if (step.math) blocks.push(w.mathBlock(step.math, x + 4, 10.5))
  }
  return blocks
}

/** Writes the exam; resolves to the PDF bytes. */
export async function examPdf(doc: ExamDoc, labels: PdfLabels): Promise<ArrayBuffer> {
  const fonts = await examFonts()
  const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait', compress: true })
  pdf.addFileToVFS('Andika-Regular.ttf', fonts.regular)
  pdf.addFileToVFS('Andika-Bold.ttf', fonts.bold)
  pdf.addFont('Andika-Regular.ttf', FONT, 'normal')
  pdf.addFont('Andika-Bold.ttf', FONT, 'bold')
  pdf.setProperties({ title: doc.title, creator: 'OpenMathesis' })
  pdf.setLanguage(doc.locale)
  const w = new Writer(pdf)
  try {
    let first = true
    for (const variant of doc.variants) {
      if (!first) w.newPage()
      first = false
      await w.place(headerBlocks(w, doc, variant, labels), 4)
      for (const p of variant.problems) await w.place(problemBlocks(w, doc, p, labels), 5)
    }
    for (const variant of doc.variants) {
      w.newPage()
      await w.place(
        [
          w.richBlock(
            labels.solutions(doc.labelled ? variant.label : undefined),
            CONTENT_W,
            MARGIN,
            16,
            true,
          ),
        ],
        4,
      )
      for (const s of variant.solutions) await w.place(solutionBlocks(w, s, labels), 3)
    }
    const total = pdf.getNumberOfPages()
    for (let i = 1; i <= total; i++) {
      pdf.setPage(i)
      w.font(8.5)
      pdf.setTextColor(w.colors.muted)
      pdf.text(labels.footer, MARGIN, PAGE_H - 9)
      pdf.text(labels.page(i, total), PAGE_W - MARGIN, PAGE_H - 9, { align: 'right' })
    }
  } finally {
    w.dispose()
  }
  return pdf.output('arraybuffer')
}

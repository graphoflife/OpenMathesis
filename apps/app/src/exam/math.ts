/**
 * Math for the PDF: MathJax (Apache-2.0) turns LaTeX into SVG paths, so
 * formulas are vector graphics with their own font and need no font in the
 * PDF. On screen the app uses KaTeX; MathJax is loaded only with the exam
 * writer. Sizes come from the viewBox, in em (1000 units).
 */
import { mathjax } from 'mathjax-full/js/mathjax.js'
import { TeX } from 'mathjax-full/js/input/tex.js'
import { SVG } from 'mathjax-full/js/output/svg.js'
import { liteAdaptor } from 'mathjax-full/js/adaptors/liteAdaptor.js'
import type { LiteElement } from 'mathjax-full/js/adaptors/lite/Element.js'
import { RegisterHTMLHandler } from 'mathjax-full/js/handlers/html.js'
import { AllPackages } from 'mathjax-full/js/input/tex/AllPackages.js'

export interface MathBox {
  /** Standalone SVG markup. */
  readonly svg: string
  /** Width, height above the baseline and depth below it, in em. */
  readonly width: number
  readonly ascent: number
  readonly depth: number
}

const adaptor = liteAdaptor()
RegisterHTMLHandler(adaptor)
const doc = mathjax.document('', {
  InputJax: new TeX({ packages: AllPackages.filter((p) => p !== 'bussproofs') }),
  OutputJax: new SVG({ fontCache: 'none' }),
})

/** KaTeX commands the packs use that MathJax spells differently. */
function forMathJax(latex: string): string {
  return latex.replace(/\\Box\b/g, '\\square')
}

const cache = new Map<string, MathBox>()

export function mathBox(latex: string, display = false): MathBox {
  const key = `${display ? 'D' : 'T'}${latex}`
  const hit = cache.get(key)
  if (hit) return hit
  const node = doc.convert(forMathJax(latex), { display }) as LiteElement
  const svgNode = adaptor.firstChild(node) as LiteElement
  const markup = adaptor.outerHTML(svgNode)
  const box = /viewBox="([-\d.]+) ([-\d.]+) ([-\d.]+) ([-\d.]+)"/.exec(markup)
  const [minY, width, height] = box ? [Number(box[2]), Number(box[3]), Number(box[4])] : [0, 0, 0]
  const result: MathBox = {
    svg: markup,
    width: width / 1000,
    ascent: -minY / 1000,
    depth: (height + minY) / 1000,
  }
  cache.set(key, result)
  return result
}

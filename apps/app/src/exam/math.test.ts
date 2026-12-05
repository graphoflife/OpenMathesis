import { describe, expect, it } from 'vitest'
import { LOCALES } from '@openmathesis/core'
import { composeExam, examDocument, packCatalog } from '@openmathesis/exam'
import { mathPack } from '@openmathesis/pack-math-ch'
import { packToolkit, parseRich } from '@openmathesis/pack-sdk'
import { mathBox } from './math.ts'

const catalog = packCatalog([mathPack])

/** Every formula of an exam over all topics, three difficulties, in every language. */
function formulas(): Set<string> {
  const latex = new Set<string>()
  const add = (rich: string) => {
    for (const part of parseRich(rich)) if (part.kind === 'math') latex.add(part.latex)
  }
  const entries = mathPack.topics.flatMap((topic) =>
    (['easy', 'medium', 'hard'] as const).map((difficulty) => ({
      id: topic.id,
      difficulty,
      count: 3,
      points: 1,
    })),
  )
  const exam = composeExam({ title: '', seed: 42, variants: 2, entries }, catalog)
  for (const locale of LOCALES) {
    const doc = examDocument(exam, catalog, packToolkit(mathPack, locale), { steps: true })
    for (const v of doc.variants) {
      for (const p of v.problems) {
        add(p.lead)
        if (p.math) latex.add(p.math)
        if (p.space.kind === 'choice') p.space.options.forEach(add)
      }
      for (const s of v.solutions) {
        add(s.answer)
        for (const step of s.steps) {
          add(step.text)
          if (step.math) latex.add(step.math)
        }
      }
    }
  }
  return latex
}

describe('mathBox', () => {
  it('typesets every formula of the math pack without an error', () => {
    const all = formulas()
    expect(all.size).toBeGreaterThan(500)
    const failed = [...all].filter((latex) => {
      const box = mathBox(latex)
      return box.svg.includes('data-mjx-error') || box.svg.includes('merror') || box.width <= 0
    })
    expect(failed).toEqual([])
  }, 120_000)

  it('measures a fraction taller than a number', () => {
    const frac = mathBox('\\frac{1}{4}')
    const one = mathBox('4')
    expect(frac.ascent + frac.depth).toBeGreaterThan(one.ascent + one.depth)
    expect(one.width).toBeGreaterThan(0)
  })
})

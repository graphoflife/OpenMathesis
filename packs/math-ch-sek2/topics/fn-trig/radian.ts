/**
 * fn.trig.radian.basic (theory.md section 7): (1) a special angle from degrees into radians as a
 * multiple of π (term); (2) back into degrees (number); (3) any angle with the calculator, either
 * way (number, rounded); (4) the arc length b = r·α with α in radians or in degrees; (5) which is
 * right: the angle equal to a given one, or the calculator mode behind a shown value (choice).
 */
import { E, PI, R, rat, type Expr } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  type BugDef,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { dec, expr, farBugs, numBug, piTerm, radOf, RAD, rotate, rotatedIndex } from './trig.ts'
import { degLatex, degSaid, dot, join, numLatex } from './words.ts'

const K = 'fn.trig.radian'

export type RadianData =
  | { readonly form: 'to-rad'; readonly deg: number }
  | { readonly form: 'to-deg'; readonly deg: number }
  | { readonly form: 'calc-rad'; readonly deg: number }
  | { readonly form: 'calc-deg'; readonly rad: number }
  | {
      readonly form: 'arc'
      readonly r: number
      readonly deg: number
      readonly given: 'deg' | 'rad'
    }
  | { readonly form: 'equal'; readonly deg: number }
  | {
      readonly form: 'mode'
      readonly fn: 'sin' | 'cos'
      readonly arg: number
      readonly shows: 'deg' | 'rad'
    }

type Form = RadianData['form']

interface RadianLevel extends LevelDef {
  readonly forms: readonly Form[]
}

const LEVELS: readonly RadianLevel[] = [
  {
    b: -1.2,
    forms: ['to-rad'],
    names: localized(
      'Spezielle Winkel ins Bogenmass',
      'Angles particuliers en radians',
      'Angoli particolari in radianti',
      'Special angles into radians',
      'Anguls spezials en radiants',
    ),
  },
  {
    b: -0.5,
    forms: ['to-deg'],
    names: localized(
      'Spezielle Winkel in Grad',
      'Angles particuliers en degrés',
      'Angoli particolari in gradi',
      'Special angles into degrees',
      'Anguls spezials en grads',
    ),
  },
  {
    b: 0.1,
    forms: ['calc-rad', 'calc-deg'],
    names: localized(
      'Beliebige Winkel mit dem Rechner',
      'Angles quelconques avec la calculatrice',
      'Angoli qualsiasi con la calcolatrice',
      'Any angle with a calculator',
      'Anguls qualsevoglia cun la maschina da quintar',
    ),
  },
  {
    b: 0.7,
    forms: ['arc'],
    names: localized(
      'Die Bogenlänge',
      'La longueur d’arc',
      'La lunghezza dell’arco',
      'Arc length',
      'La lunghezza da l’arc',
    ),
  },
  {
    b: 1.3,
    forms: ['equal', 'mode'],
    names: localized(
      'Grad oder Bogenmass?',
      'Degrés ou radians ?',
      'Gradi o radianti?',
      'Degrees or radians?',
      'Grads u radiants?',
    ),
  },
]

/** Special angles (theory.md section 1). */
/** Multiples of 15° up to a full turn: the table of section 1 and its halves (π/12). */
export const SPECIAL: readonly number[] = Array.from({ length: 24 }, (_, i) => 15 * (i + 1))
const ARC_SPECIAL = [30, 45, 60, 90, 120, 135, 150, 180, 240, 270, 300] as const
const MODE_ARGS = [30, 45, 60, 90, 120, 150] as const

const has = (list: readonly number[], v: number) => list.includes(v)

// Numbers ----------------------------------------------------------------------------------

const RAD_PLACES = 4
const RAD_TOLERANCE = rat(1, 10000)
const LEN_TOLERANCE = rat(1, 100)

const arcLength = (r: number, deg: number) => r * deg * RAD
const modeValue = (d: { fn: 'sin' | 'cos'; arg: number; shows: 'deg' | 'rad' }) => {
  const a = d.shows === 'deg' ? d.arg * RAD : d.arg
  return dec(d.fn === 'sin' ? Math.sin(a) : Math.cos(a), 3)
}

/** The four options of an "equal angle" item: right, π = 360°, the inverted factor, α·π. */
function equalOptions(deg: number): { readonly e: Expr; readonly tag?: string }[] {
  return [
    { e: radOf(deg) },
    { e: piTerm(rat(deg, 360)), tag: `${K}.pi-is-full-turn` },
    { e: E.num(dec((deg * 180) / Math.PI, 2)), tag: `${K}.factor-inverted` },
    { e: E.mul(E.num(deg), PI) },
  ]
}
const equalRot = (deg: number) => Math.round(deg / 15) % 4

// Words ------------------------------------------------------------------------------------

/** α · π/180 as LaTeX. */
const toRadLatex = (t: Toolkit, deg: number) => `${numLatex(t, deg)} ${dot(t)} \\frac{\\pi}{180}`

function feedbackKey(tag: string) {
  return `${K}.feedback.${tag.slice(K.length + 1)}`
}

export const fnTrigRadianGenerator = defineGenerator({
  id: 'fn.trig.radian.basic',
  skill: 'fn.trig.radian',
  levels: LEVELS,
  generate(level, rng): RadianData {
    const form = rng.pick(level.forms)
    switch (form) {
      case 'to-rad':
      case 'to-deg':
        return { form, deg: rng.pick(SPECIAL) }
      case 'calc-rad': {
        let deg = rng.int(5, 355)
        if (deg % 15 === 0) deg += rng.pick([-2, 2])
        return { form, deg }
      }
      case 'calc-deg':
        return { form, rad: rng.int(5, 60) / 10 }
      case 'arc': {
        const given = rng.pick(['deg', 'rad'] as const)
        const deg = given === 'rad' ? rng.pick(ARC_SPECIAL) : 5 * rng.int(2, 70)
        return { form, r: rng.int(2, 20), deg, given }
      }
      case 'equal':
        return { form, deg: rng.pick(SPECIAL.filter((d) => d !== 360)) }
      case 'mode':
        return {
          form,
          fn: rng.pick(['sin', 'cos'] as const),
          arg: rng.pick(MODE_ARGS),
          shows: rng.pick(['deg', 'rad'] as const),
        }
    }
  },
  check(d, level) {
    const out: string[] = []
    if (!level.forms.includes(d.form)) out.push('item form not in the level')
    switch (d.form) {
      case 'to-rad':
      case 'to-deg':
        if (!has(SPECIAL, d.deg)) out.push('a special angle')
        break
      case 'calc-rad':
        if (d.deg < 3 || d.deg > 357 || d.deg % 15 === 0) out.push('5°–355°, not a special angle')
        break
      case 'calc-deg':
        if (d.rad < 0.5 || d.rad > 6) out.push('0.5–6 rad')
        break
      case 'arc':
        if (d.r < 2 || d.r > 20) out.push('r 2–20')
        if (d.given === 'rad' && !has(ARC_SPECIAL, d.deg)) out.push('a special angle in radians')
        if (d.given === 'deg' && (d.deg % 5 !== 0 || d.deg < 10 || d.deg > 350))
          out.push('10°–350° in steps of 5°')
        break
      case 'equal':
        if (!has(SPECIAL, d.deg) || d.deg === 360) out.push('a special angle below 360°')
        break
      case 'mode':
        if (!has(MODE_ARGS, d.arg)) out.push('a special argument')
        break
    }
    return out
  },
  answer(d) {
    switch (d.form) {
      case 'to-rad':
        return { kind: 'expression', value: radOf(d.deg) }
      case 'to-deg':
        return { kind: 'number', value: rat(d.deg) }
      case 'calc-rad':
        return {
          kind: 'number',
          value: dec(d.deg * RAD, RAD_PLACES),
          tolerance: RAD_TOLERANCE,
        }
      case 'calc-deg':
        return { kind: 'number', value: dec(d.rad / RAD, 2), tolerance: LEN_TOLERANCE }
      case 'arc':
        return { kind: 'number', value: dec(arcLength(d.r, d.deg), 2), tolerance: LEN_TOLERANCE }
      case 'equal':
        return { kind: 'choice', count: 4, correct: rotatedIndex(0, equalRot(d.deg), 4) }
      case 'mode':
        return { kind: 'choice', count: 3, correct: d.shows === 'deg' ? 0 : 1 }
    }
  },
  bugs(d): BugDef[] {
    switch (d.form) {
      case 'to-rad':
        return distinctBugs(expr(radOf(d.deg)), [
          { tag: `${K}.pi-is-full-turn`, answer: expr(piTerm(rat(d.deg, 360))) },
        ])
      case 'to-deg':
        return distinctBugs({ kind: 'number', value: rat(d.deg) }, [
          { tag: `${K}.pi-is-full-turn`, answer: { kind: 'number', value: rat(2 * d.deg) } },
        ])
      case 'calc-rad':
        return farBugs(dec(d.deg * RAD, RAD_PLACES), 1e-4, [
          numBug(`${K}.factor-inverted`, d.deg / RAD, 2),
        ])
      case 'calc-deg':
        return farBugs(dec(d.rad / RAD, 2), 0.01, [numBug(`${K}.factor-inverted`, d.rad * RAD, 4)])
      case 'arc':
        return d.given === 'deg'
          ? farBugs(dec(arcLength(d.r, d.deg), 2), 0.01, [
              numBug(`${K}.arc-degrees`, d.r * d.deg, 2),
              numBug(`${K}.arc-no-two`, (d.deg / 360) * Math.PI * d.r, 2),
            ])
          : []
      case 'equal': {
        const rot = equalRot(d.deg)
        return equalOptions(d.deg).flatMap((o, k): BugDef[] =>
          o.tag ? [{ tag: o.tag, answer: { kind: 'choice', index: rotatedIndex(k, rot, 4) } }] : [],
        )
      }
      case 'mode':
        return []
    }
  },
  render(d, t) {
    switch (d.form) {
      case 'to-rad':
        return {
          ...t.say(`${K}.prompt.to-rad`, { deg: degSaid(t, d.deg) }),
          input: { kind: 'expression', variables: [], before: '$\\alpha =$' },
        }
      case 'to-deg':
        return {
          ...t.say(`${K}.prompt.to-deg`, { a: radOf(d.deg) }),
          input: { kind: 'number', keypad: 'digits', before: '$\\alpha =$', unit: { text: '°' } },
        }
      case 'calc-rad':
        return {
          ...join(
            t.say(`${K}.prompt.calc-rad`, { deg: degSaid(t, d.deg) }),
            t.say('fn.trig.calculator'),
            t.say(`${K}.round4`),
          ),
          input: { kind: 'number', keypad: 'decimal', before: '$\\alpha \\approx$' },
        }
      case 'calc-deg':
        return {
          ...join(
            t.say(`${K}.prompt.calc-deg`, { a: rat(Math.round(d.rad * 10), 10) }),
            t.say('fn.trig.calculator'),
            t.say(`${K}.round2`),
          ),
          input: {
            kind: 'number',
            keypad: 'decimal',
            before: '$\\alpha \\approx$',
            unit: { text: '°' },
          },
        }
      case 'arc':
        return {
          ...join(
            t.say(`${K}.prompt.arc`, {
              r: d.r,
              a: d.given === 'rad' ? t.say(`${K}.math`, { m: radOf(d.deg) }) : degSaid(t, d.deg),
            }),
            t.say('fn.trig.calculator'),
            t.say(`${K}.round2`),
          ),
          input: {
            kind: 'number',
            keypad: 'decimal',
            before: '$b \\approx$',
            unit: { text: 'cm' },
          },
        }
      case 'equal': {
        const opts = rotate(equalOptions(d.deg), equalRot(d.deg))
        return {
          ...t.say(`${K}.prompt.equal`, { deg: degSaid(t, d.deg) }),
          input: { kind: 'choice', options: opts.map((o) => t.math(o.e)) },
        }
      }
      case 'mode':
        return {
          ...t.say(`${K}.prompt.mode`, {
            key: E.fn(d.fn, E.num(d.arg)),
            v: modeValue(d),
          }),
          input: {
            kind: 'choice',
            options: [t.msg(`${K}.mode.deg`), t.msg(`${K}.mode.rad`), t.msg(`${K}.mode.any`)],
          },
        }
    }
  },
  explain(d, t): Step[] {
    switch (d.form) {
      case 'to-rad':
      case 'equal':
        return [
          t.say(`${K}.step.half-turn`),
          {
            ...t.say(`${K}.step.to-rad`),
            math: `${degLatex(t, d.deg)} = ${toRadLatex(t, d.deg)} = ${t.latex(radOf(d.deg))}`,
          },
        ]
      case 'to-deg': {
        const q = rat(d.deg, 180)
        const top = q.n === 1 ? '180^\\circ' : `${q.n} ${dot(t)} 180^\\circ`
        const middle = q.d === 1 ? top : `\\frac{${top}}{${q.d}}`
        return [
          t.say(`${K}.step.half-turn`),
          {
            ...t.say(`${K}.step.replace-pi`),
            math: `${t.latex(radOf(d.deg))} = ${middle} = ${degLatex(t, d.deg)}`,
          },
        ]
      }
      case 'calc-rad':
        return [
          t.say(`${K}.step.half-turn`),
          t.say(`${K}.step.check-size`, { v: dec(d.deg / 57.3, 1) }),
          {
            ...t.say(`${K}.step.to-rad`),
            math: `\\alpha = ${toRadLatex(t, d.deg)} \\approx ${numLatex(t, dec(d.deg * RAD, RAD_PLACES))}`,
          },
        ]
      case 'calc-deg': {
        const a = rat(Math.round(d.rad * 10), 10)
        return [
          t.say(`${K}.step.half-turn`),
          {
            ...t.say(`${K}.step.to-deg`),
            math: `\\alpha = ${numLatex(t, a)} ${dot(t)} \\frac{180^\\circ}{\\pi} \\approx ${degLatex(t, dec(d.rad / RAD, 2))}`,
          },
        ]
      }
      case 'arc': {
        const b = dec(arcLength(d.r, d.deg), 2)
        if (d.given === 'rad') {
          const exact = piTerm(R.mul(rat(d.r), rat(d.deg, 180)))
          return [
            t.say(`${K}.step.arc-formula`),
            {
              ...t.say(`${K}.step.arc-rad`),
              math: `b = ${d.r} ${dot(t)} ${t.latex(radOf(d.deg))} = ${t.latex(exact)} \\approx ${numLatex(t, b)}`,
            },
            t.say(`${K}.step.arc-result`, { b }),
          ]
        }
        const alpha = dec(d.deg * RAD, 4)
        return [
          t.say(`${K}.step.arc-formula`),
          {
            ...t.say(`${K}.step.arc-convert`),
            math: `\\alpha = ${toRadLatex(t, d.deg)} \\approx ${numLatex(t, alpha)}`,
          },
          {
            ...t.say(`${K}.step.arc-rad`),
            math: `b = ${d.r} ${dot(t)} ${toRadLatex(t, d.deg)} \\approx ${numLatex(t, b)}`,
          },
          t.say(`${K}.step.arc-result`, { b }),
        ]
      }
      case 'mode': {
        const deg = dec(d.fn === 'sin' ? Math.sin(d.arg * RAD) : Math.cos(d.arg * RAD), 3)
        const rad = dec(d.fn === 'sin' ? Math.sin(d.arg) : Math.cos(d.arg), 3)
        return [
          t.say(`${K}.step.mode-deg`, { key: E.fn(d.fn, E.num(d.arg)), v: deg }),
          t.say(`${K}.step.mode-rad`, { key: E.fn(d.fn, E.num(d.arg)), v: rad }),
          t.say(`${K}.step.mode-result`, { mode: d.shows }),
        ]
      }
    }
  },
  hints(d, t): Said[] {
    switch (d.form) {
      case 'to-rad':
      case 'equal':
        return [t.say(`${K}.hint.half-turn`), t.say(`${K}.hint.to-rad`)]
      case 'to-deg':
        return [t.say(`${K}.hint.half-turn`), t.say(`${K}.hint.replace-pi`)]
      case 'calc-rad':
        return [t.say(`${K}.hint.half-turn`), t.say(`${K}.hint.to-rad`)]
      case 'calc-deg':
        return [t.say(`${K}.hint.half-turn`), t.say(`${K}.hint.to-deg`)]
      case 'arc':
        return [t.say(`${K}.hint.arc`), t.say(`${K}.hint.arc-rad`)]
      case 'mode':
        return [t.say(`${K}.hint.mode`), t.say(`${K}.hint.mode-check`)]
    }
  },
  feedback: (tag, _d, t) => t.say(feedbackKey(tag)),
})

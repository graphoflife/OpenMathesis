/**
 * Lessons of seq.series (theory.md section 8). seq.sum, the key skill, has two: way B (Gauss's
 * pairing) and way C (shift and subtract). Arithmetic and geometric sequences take way A (fence
 * posts); the infinite series continues way C.
 */
import { E, rat } from '@openmathesis/core'
import { defineLesson, localized, type TableScene } from '@openmathesis/pack-sdk'
import { A, S, fx, m, nx, plusList, say } from './shared.ts'

const COLUMNS = [1, 2, 3, 4, 5]

/** 7, 11, 15, … with d = 4 as a table n ↦ a_n. */
export const ARITH_TABLE: TableScene = {
  type: 'table',
  firstColumnHeader: true,
  rows: [
    ['n', ...COLUMNS],
    ['aₙ', ...COLUMNS.map((k) => 7 + 4 * (k - 1))],
  ],
}

/** 3, 6, 12, … with q = 2 as a table n ↦ a_n. */
export const GEOM_TABLE: TableScene = {
  type: 'table',
  firstColumnHeader: true,
  rows: [
    ['n', ...COLUMNS],
    ['aₙ', ...COLUMNS.map((k) => 3 * 2 ** (k - 1))],
  ],
}

/** 1/2 + 1/4 + … partial sums. */
const HALVES: TableScene = {
  type: 'table',
  firstColumnHeader: true,
  rows: [
    ['n', 1, 2, 3, 4, 5],
    ['sₙ', '1/2', '3/4', '7/8', '15/16', '31/32'],
  ],
}

export const lessons = [
  defineLesson({
    id: 'seq.arith.fence-posts',
    skill: 'seq.arith',
    names: localized(
      'Zaunpfähle zählen',
      'Compter les piquets',
      'Contare i pali',
      'Counting fence posts',
      'Dumbrar pals',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: say(t, 'seq.arith.lesson.same-step', { d: m(t, E.eq(E.v('d'), E.num(4))) }),
        scene: ARITH_TABLE,
      },
      {
        kind: 'explain',
        said: say(t, 'seq.arith.lesson.fence', {
          eq: m(t, E.eq(A(20), E.add(E.num(7), E.mul(E.num(19), E.num(4))))),
          v: 83,
        }),
      },
      { kind: 'example', generator: 'seq.arith.basic', level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'seq.arith.basic',
        level: 1,
        said: say(t, 'seq.arith.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'seq.geom.fence-posts',
    skill: 'seq.geom',
    names: localized(
      'Immer mal q',
      'Toujours fois q',
      'Sempre per q',
      'Times q every time',
      'Adina giada q',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: say(t, 'seq.geom.lesson.same-factor', { q: m(t, E.eq(E.v('q'), E.num(2))) }),
        scene: GEOM_TABLE,
      },
      {
        kind: 'explain',
        said: say(t, 'seq.geom.lesson.fence', {
          eq: m(t, E.eq(A(8), E.mul(E.num(3), E.pow(E.num(2), 7)))),
          v: 384,
        }),
      },
      { kind: 'example', generator: 'seq.geom.basic', level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'seq.geom.basic',
        level: 0,
        said: say(t, 'seq.geom.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'seq.sum.gauss',
    skill: 'seq.sum',
    names: localized(
      'Der Trick von Gauss',
      'L’astuce de Gauss',
      'Il trucco di Gauss',
      'Gauss’s trick',
      'Il truc da Gauss',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: say(t, 'seq.sum.lesson.gauss', {
          forward: plusList(t, [rat(1), rat(2), rat(3)], rat(100)),
          backward: plusList(t, [rat(100), rat(99), rat(98)], rat(1)),
        }),
      },
      {
        kind: 'explain',
        said: say(t, 'seq.sum.lesson.gauss-rule', {
          eq: m(t, E.eq(S('n'), E.divide(E.mul(E.v('n'), E.group(E.add(A(1), A('n')))), E.num(2)))),
        }),
      },
      { kind: 'example', generator: 'seq.sum.basic', level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'seq.sum.basic',
        level: 0,
        said: say(t, 'seq.sum.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'seq.sum.shift',
    skill: 'seq.sum',
    names: localized(
      'Verschieben und abziehen',
      'Décaler et soustraire',
      'Spostare e sottrarre',
      'Shift and subtract',
      'Spustar e prender davent',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: say(t, 'seq.sum.lesson.shift', {
          s: plusList(t, [rat(1), rat(2), rat(4)], rat(512)),
          s2: plusList(t, [rat(2), rat(4), rat(8)], rat(1024)),
        }),
      },
      {
        kind: 'explain',
        said: say(t, 'seq.sum.lesson.shift-rule', {
          eq: m(
            t,
            E.eq(
              S('n'),
              E.mul(
                A(1),
                E.frac(E.add(E.pow(E.v('q'), E.v('n')), E.num(-1)), E.add(E.v('q'), E.num(-1))),
              ),
            ),
          ),
        }),
      },
      { kind: 'example', generator: 'seq.sum.basic', level: 3, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'seq.sum.basic',
        level: 3,
        said: say(t, 'seq.sum.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'seq.geom.infinite.limit',
    skill: 'seq.geom.infinite',
    names: localized(
      'Unendlich viele Summanden',
      'Une infinité de termes',
      'Infiniti addendi',
      'Infinitely many terms',
      'Infinitamain blers summands',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: say(t, 'seq.geom.infinite.lesson.halves', {
          sum: plusList(t, [rat(1, 2), rat(1, 4), rat(1, 8)]),
        }),
        scene: HALVES,
      },
      {
        kind: 'explain',
        said: say(t, 'seq.geom.infinite.lesson.rule', {
          eq: m(t, E.eq(E.v('s'), E.frac(A(1), E.add(E.num(1), E.neg(E.v('q')))))),
          ex: m(t, E.eq(E.v('s'), E.frac(nx(rat(1, 2)), E.add(E.num(1), E.neg(fx(rat(1, 2))))))),
        }),
      },
      {
        kind: 'explain',
        said: say(t, 'seq.geom.infinite.lesson.diverge', {
          sum: plusList(t, [rat(1), rat(2), rat(4)]),
        }),
      },
      { kind: 'example', generator: 'seq.geom.infinite.basic', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'seq.geom.infinite.basic',
        level: 0,
        said: say(t, 'seq.geom.infinite.lesson.practice'),
      },
    ],
  }),
]

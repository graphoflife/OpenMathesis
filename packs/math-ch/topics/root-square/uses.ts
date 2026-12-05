/**
 * "Wozu?" cards of root.square (theory.md section 11). Core cannot evaluate a
 * root, so the sliders run the other way: choose the side (or the time) and
 * see the area (or the height); the root is the side that gives the wanted
 * area. The photographer row (f-numbers) is left out: it needs √2 as a factor
 * of rounded numbers, which this topic does not teach.
 */
import { E, rat } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'
import { mExpr, mJoin, mNum, mRoot, rootOf, said } from './generators.ts'

const TOPIC = 'root.square'

export const uses = [
  defineUse({
    id: 'root.square.bed',
    topic: TOPIC,
    years: [8, 9],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('root.square.use.bed.who'),
      said: t.say('root.square.use.bed.said', {
        a: 16,
        r: 4,
        calc: said(mJoin(t, 'eq', rootOf(t, rat(16)), mNum(t, 4))),
      }),
      scene: {
        type: 'area-model',
        rows: ['4 m'],
        cols: ['4 m'],
        rowSizes: [1],
        colSizes: [1],
        cells: [['16 m²']],
      },
      model: {
        variable: 's',
        label: t.say('root.square.use.side'),
        min: 1,
        max: 10,
        step: 0.5,
        start: 4,
        lines: [{ label: t.say('root.square.use.area'), expr: 's^2', unit: 'm²' }],
      },
    }),
  }),
  defineUse({
    id: 'root.square.tiles',
    topic: TOPIC,
    years: [8, 9],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say('root.square.use.tiles.who'),
      said: t.say('root.square.use.tiles.said', {
        a: rat(625, 100),
        n: 10,
        calc: said(mJoin(t, 'eq', rootOf(t, rat(625, 100)), mNum(t, rat(5, 2)))),
      }),
      model: {
        variable: 's',
        label: t.say('root.square.use.side'),
        min: 1,
        max: 5,
        step: 0.25,
        start: 2.5,
        lines: [
          { label: t.say('root.square.use.area'), expr: 's^2', unit: 'm²' },
          { label: t.say('root.square.use.tiles.line'), expr: '4*s' },
        ],
      },
    }),
  }),
  defineUse({
    id: 'root.square.right-angle',
    topic: TOPIC,
    years: [8, 9],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say('root.square.use.mason.who'),
      said: t.say('root.square.use.mason.said', {
        calc: said(
          mJoin(
            t,
            'eq',
            mRoot(t, mExpr(t, E.add(E.pow(E.num(3), 2), E.pow(E.num(4), 2))), 'sum'),
            rootOf(t, rat(25)),
            mNum(t, 5),
          ),
        ),
      }),
      model: {
        variable: 'k',
        label: t.say('root.square.use.mason.slider'),
        min: 1,
        max: 4,
        step: 1,
        start: 1,
        lines: [
          { label: t.say('root.square.use.mason.first'), expr: '3*k', unit: 'm' },
          { label: t.say('root.square.use.mason.second'), expr: '4*k', unit: 'm' },
          { label: t.say('root.square.use.mason.diagonal'), expr: '5*k', unit: 'm' },
        ],
      },
    }),
  }),
  defineUse({
    id: 'root.square.paper',
    topic: TOPIC,
    years: [8, 9],
    perspective: 'trade',
    field: 'design',
    card: (t) => ({
      who: t.say('root.square.use.paper.who'),
      said: t.say('root.square.use.paper.said', {
        r: rat(1414, 1000),
        approx: said(mJoin(t, 'approx', rootOf(t, rat(2)), mNum(t, rat(1414, 1000)))),
      }),
      scene: {
        type: 'area-model',
        rows: ['297 mm'],
        cols: ['210 mm', '210 mm'],
        rowSizes: [297],
        colSizes: [210, 210],
        cells: [['A4', 'A4']],
      },
    }),
  }),
  defineUse({
    id: 'root.square.fall',
    topic: TOPIC,
    years: [9, 9],
    perspective: 'study',
    field: 'science',
    card: (t) => ({
      who: t.say('root.square.use.fall.who'),
      said: t.say('root.square.use.fall.said', {
        h: E.mul(E.num(5), E.pow(E.v('t'), 2)),
        calc: said(
          mJoin(
            t,
            'eq',
            mRoot(t, mExpr(t, E.divide(E.num(45), E.num(5)))),
            rootOf(t, rat(9)),
            mNum(t, 3),
          ),
        ),
      }),
      model: {
        variable: 't',
        label: t.say('root.square.use.fall.slider'),
        min: 0,
        max: 5,
        step: 0.5,
        start: 3,
        lines: [{ label: t.say('root.square.use.fall.line'), expr: '5*t^2', unit: 'm' }],
      },
    }),
  }),
]

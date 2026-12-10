/**
 * "Wozu?" cards for systems of equations (theory.md section 11). The feed
 * mixture is left out (marked (check)); the prices of the coffee blend are
 * examples. The circuit card names the use without numbers.
 */
import { E } from '@openmathesis/core'
import { defineUse, moneyArgs } from '@openmathesis/pack-sdk'
import { X, Y, stdEq } from './system.ts'

export const uses = [
  defineUse({
    id: 'eq.systems.concert',
    topic: 'eq.systems',
    years: [9, 9],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: t.say('eq.system.use.concert.who'),
      said: t.say('eq.system.use.concert.said', {
        ...moneyArgs(t, [800, 1800, 56000]),
        one: stdEq({ a: 1, b: 1, c: 45 }),
        two: stdEq({ a: 18, b: 8, c: 560 }),
      }),
      model: {
        variable: 'a',
        label: t.say('eq.system.use.concert.adults'),
        min: 0,
        max: 45,
        step: 1,
        start: 20,
        lines: [
          { label: t.say('eq.system.use.concert.children'), expr: '45 - a' },
          {
            label: t.say('eq.system.use.concert.cash'),
            expr: '18 * a + 8 * (45 - a)',
            unit: t.unit('fr').text,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'eq.systems.coffee-blend',
    topic: 'eq.systems',
    years: [9, 9],
    perspective: 'trade',
    field: 'retail',
    card: (t) => ({
      who: t.say('eq.system.use.coffee.who'),
      said: t.say('eq.system.use.coffee.said', {
        ...moneyArgs(t, [2400, 2800, 3600]),
        one: stdEq({ a: 1, b: 1, c: 12 }),
        two: stdEq({ a: 24, b: 36, c: 336 }),
      }),
      model: {
        variable: 'k',
        label: t.say('eq.system.use.coffee.cheap'),
        min: 0,
        max: 12,
        step: 0.5,
        start: 8,
        lines: [
          { label: t.say('eq.system.use.coffee.dear'), expr: '12 - k', unit: 'kg' },
          {
            label: t.say('eq.system.use.coffee.price'),
            expr: '(24 * k + 36 * (12 - k)) / 12',
            unit: t.msg('eq.system.use.francs-per-kg'),
            digits: 2,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'eq.systems.solution-mix',
    topic: 'eq.systems',
    years: [9, 9],
    perspective: 'trade',
    field: 'science',
    card: (t) => ({
      who: t.say('eq.system.use.lab.who'),
      said: t.say('eq.system.use.lab.said', {
        one: stdEq({ a: 1, b: 1, c: 400 }),
        two: E.eq(E.add(E.mul(E.num(5, 100), X), E.mul(E.num(25, 100), Y)), E.num(40)),
      }),
      model: {
        variable: 'v',
        label: t.say('eq.system.use.lab.weak'),
        min: 0,
        max: 400,
        step: 10,
        start: 300,
        lines: [
          { label: t.say('eq.system.use.lab.strong'), expr: '400 - v', unit: 'ml' },
          {
            label: t.say('eq.system.use.lab.strength'),
            expr: '(5 * v + 25 * (400 - v)) / 400',
            unit: '%',
            digits: 1,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'eq.systems.circuit',
    topic: 'eq.systems',
    years: [9, 9],
    perspective: 'study',
    field: 'technical',
    card: (t) => ({
      who: t.say('eq.system.use.circuit.who'),
      said: t.say('eq.system.use.circuit.said'),
    }),
  }),
]

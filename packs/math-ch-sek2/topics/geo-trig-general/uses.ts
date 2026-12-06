/** "Wozu?" cards of geo.trig-general (theory.md section 11). */
import { defineUse, type Toolkit } from '@openmathesis/pack-sdk'
import { sideSWS, triangleScene } from './geo.ts'

const U = 'geo.trig-general.use'
const km = (t: Toolkit, x: number) => `${t.num(x)} km`
const m = (t: Toolkit, x: number) => `${t.num(x)} m`

export const uses = [
  defineUse({
    id: 'geo.trig-general.hikers',
    topic: 'geo.trig-general',
    years: [10, 13],
    perspective: 'everyday',
    field: 'sport',
    card: (t) => ({
      who: t.say(`${U}.hikers.who`),
      said: t.say(`${U}.hikers`),
      scene: triangleScene(3.2, 4.5, sideSWS(3.2, 4.5, 48), false, {
        a: km(t, 3.2),
        b: km(t, 4.5),
        c: `≈ ${km(t, 3.35)}`,
        gamma: '48°',
      }),
    }),
  }),
  defineUse({
    id: 'geo.trig-general.garden',
    topic: 'geo.trig-general',
    years: [11, 13],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say(`${U}.garden.who`),
      said: t.say(`${U}.garden`),
      scene: triangleScene(24, 31, sideSWS(24, 31, 72), false, {
        a: m(t, 24),
        b: m(t, 31),
        c: null,
        gamma: '72°',
      }),
    }),
  }),
  defineUse({
    id: 'geo.trig-general.survey',
    topic: 'geo.trig-general',
    years: [10, 13],
    perspective: 'trade',
    field: 'technical',
    card: (t) => ({
      who: t.say(`${U}.survey.who`),
      said: t.say(`${U}.survey`),
      scene: triangleScene(60.36, 64.64, 50, false, {
        a: `≈ ${m(t, 60.4)}`,
        b: null,
        c: m(t, 50),
        alpha: '62°',
        beta: '71°',
      }),
    }),
  }),
  defineUse({
    id: 'geo.trig-general.brace',
    topic: 'geo.trig-general',
    years: [11, 13],
    perspective: 'trade',
    field: 'wood-metal',
    card: (t) => ({
      who: t.say(`${U}.brace.who`),
      said: t.say(`${U}.brace`),
      scene: triangleScene(1.2, 0.8, sideSWS(1.2, 0.8, 110), false, {
        a: m(t, 1.2),
        b: m(t, 0.8),
        c: `≈ ${m(t, 1.65)}`,
        gamma: '110°',
      }),
    }),
  }),
  defineUse({
    id: 'geo.trig-general.sailing',
    topic: 'geo.trig-general',
    years: [11, 13],
    perspective: 'study',
    field: 'travel',
    card: (t) => ({
      who: t.say(`${U}.sailing.who`),
      said: t.say(`${U}.sailing`),
      scene: triangleScene(2, 1.5, sideSWS(2, 1.5, 145), false, {
        a: km(t, 2),
        b: km(t, 1.5),
        c: `≈ ${km(t, 3.34)}`,
        gamma: '145°',
      }),
    }),
  }),
]

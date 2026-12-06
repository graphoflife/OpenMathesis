/**
 * Lessons of geo.trig-general (theory.md section 8): the circle makes it general (A) for the unit
 * circle; cut into right triangles (B) for the sine rule, with the circle of the ambiguous case as a
 * second variant; Pythagoras with a correction (C) and the cut along the height (B) for the cosine
 * rule; base times height for the area.
 */
import { defineLesson, localized, type FigureScene, type Toolkit } from '@openmathesis/pack-sdk'
import { KG, sideSWS, triangleScene, unitCircleScene } from './geo.ts'

const K = `${KG}.lesson`

/** Lesson names in the five locales. */
const names = (de: string, fr: string, it: string, en: string, rm: string) =>
  localized(de, fr, it, en, rm)

/** P at 40° with its coordinates cos φ and sin φ. */
export const UNIT_CIRCLE: FigureScene = unitCircleScene([{ phi: 40, label: 'P' }], {
  arc: 'φ',
  drops: true,
})

/** P at 140° and its mirror image Q at 40°: equal sines, opposite cosines. */
export const MIRROR: FigureScene = unitCircleScene(
  [
    { phi: 140, label: 'P' },
    { phi: 40, label: 'Q' },
  ],
  { arc: '140°' },
)

/** A triangle with the height from C: h = b · sin α = a · sin β. */
export const SINE_HEIGHT: FigureScene = triangleScene(
  7,
  9,
  10,
  false,
  { alpha: 'α', beta: 'β' },
  { height: 'C' },
)

/** The height from B splits b into a · cos γ and the rest. */
export const COSINE_HEIGHT: FigureScene = triangleScene(
  8,
  10,
  sideSWS(8, 10, 55),
  false,
  { gamma: 'γ' },
  { height: 'B' },
)

/** The height from A onto a is b · sin γ. */
export const AREA_HEIGHT: FigureScene = triangleScene(
  8,
  5,
  sideSWS(8, 5, 50),
  false,
  { gamma: 'γ' },
  { height: 'A' },
)

/** Sides 8 and 5 at 60° and at 120°: the third side is 7 and about 11.36. */
const CLOSED: FigureScene = triangleScene(8, 5, 7, false, { a: '8', b: '5', c: '7', gamma: '60°' })
const opened = (t: Toolkit): FigureScene =>
  triangleScene(8, 5, sideSWS(8, 5, 120), false, {
    a: '8',
    b: '5',
    c: `≈ ${t.num(11.36)}`,
    gamma: '120°',
  })

/**
 * The ambiguous case: b = 10, α = 40°, a = 7. The circle of radius a around C cuts the ray from A
 * twice, at B₁ and B₂.
 */
export const AMBIGUOUS: FigureScene = {
  type: 'figure',
  items: [
    { kind: 'segment', from: [0, 0], to: [13, 0] },
    { kind: 'segment', from: [0, 0], to: [7.66, 6.43], label: 'b' },
    { kind: 'circle', center: [7.66, 6.43], r: 7, tone: 'b' },
    { kind: 'segment', from: [7.66, 6.43], to: [4.89, 0], label: 'a', tone: 'a' },
    { kind: 'segment', from: [7.66, 6.43], to: [10.43, 0], label: 'a', tone: 'a' },
    { kind: 'angle', vertex: [0, 0], from: [3, 0], to: [7.66, 6.43], label: 'α' },
    { kind: 'point', at: [0, 0], label: 'A' },
    { kind: 'point', at: [7.66, 6.43], label: 'C' },
    { kind: 'point', at: [4.89, 0], label: 'B₁' },
    { kind: 'point', at: [10.43, 0], label: 'B₂' },
  ],
}

export const lessons = [
  defineLesson({
    id: 'trig.unit-circle.circle',
    skill: 'trig.unit-circle',
    names: names(
      'Der Kreis macht es allgemein',
      'Le cercle généralise',
      'Il cerchio generalizza',
      'The circle makes it general',
      'Il circul generalisescha',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${K}.uc.point`), scene: UNIT_CIRCLE },
      { kind: 'explain', said: t.say(`${K}.uc.beyond`), scene: MIRROR },
      { kind: 'example', generator: 'trig.unit-circle.basic', level: 1, seed: 'lesson' },
      { kind: 'explain', said: t.say(`${K}.uc.signs`) },
      { kind: 'example', generator: 'trig.unit-circle.basic', level: 3, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'trig.unit-circle.basic',
        level: 0,
        said: t.say(`${K}.practice`),
      },
    ],
  }),
  defineLesson({
    id: 'trig.sine-rule.height',
    skill: 'trig.sine-rule',
    names: names(
      'Die Höhe gibt den Sinussatz',
      'La hauteur donne le théorème du sinus',
      'L’altezza dà il teorema dei seni',
      'The height gives the sine rule',
      'L’autezza dat la sentenza dal sinus',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${K}.sine.height`), scene: SINE_HEIGHT },
      { kind: 'explain', said: t.say(`${K}.sine.pairs`) },
      { kind: 'example', generator: 'trig.sine-rule.basic', level: 0, seed: 'lesson' },
      { kind: 'example', generator: 'trig.sine-rule.basic', level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'trig.sine-rule.basic',
        level: 0,
        said: t.say(`${K}.practice`),
      },
    ],
  }),
  defineLesson({
    id: 'trig.sine-rule.ambiguous',
    skill: 'trig.sine-rule',
    names: names(
      'Ein Sinus, zwei Winkel',
      'Un sinus, deux angles',
      'Un seno, due angoli',
      'One sine, two angles',
      'In sinus, dus anguls',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${K}.sine.two-angles`), scene: MIRROR },
      { kind: 'explain', said: t.say(`${K}.sine.circle`), scene: AMBIGUOUS },
      { kind: 'explain', said: t.say(`${K}.sine.test`) },
      { kind: 'example', generator: 'trig.sine-rule.basic', level: 4, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'trig.sine-rule.basic',
        level: 3,
        said: t.say(`${K}.practice`),
      },
    ],
  }),
  defineLesson({
    id: 'trig.cosine-rule.correction',
    skill: 'trig.cosine-rule',
    names: names(
      'Pythagoras mit Korrektur',
      'Pythagore avec une correction',
      'Pitagora con una correzione',
      'Pythagoras with a correction',
      'Pitagoras cun correctura',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${K}.cos.closed`), scene: CLOSED },
      { kind: 'explain', said: t.say(`${K}.cos.opened`), scene: opened(t) },
      { kind: 'explain', said: t.say(`${K}.cos.rule`) },
      { kind: 'example', generator: 'trig.cosine-rule.basic', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'trig.cosine-rule.basic',
        level: 0,
        said: t.say(`${K}.practice`),
      },
    ],
  }),
  defineLesson({
    id: 'trig.cosine-rule.height',
    skill: 'trig.cosine-rule',
    names: names(
      'Zwei rechtwinklige Dreiecke',
      'Deux triangles rectangles',
      'Due triangoli rettangoli',
      'Two right triangles',
      'Dus triangels cun angul dretg',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${K}.cos.split`), scene: COSINE_HEIGHT },
      { kind: 'explain', said: t.say(`${K}.cos.derive`) },
      { kind: 'explain', said: t.say(`${K}.cos.angle`) },
      { kind: 'example', generator: 'trig.cosine-rule.basic', level: 2, seed: 'lesson' },
      { kind: 'explain', said: t.say(`${K}.cos.which`) },
      {
        kind: 'practice',
        generator: 'trig.cosine-rule.basic',
        level: 2,
        said: t.say(`${K}.practice`),
      },
    ],
  }),
  defineLesson({
    id: 'trig.area.height',
    skill: 'trig.area',
    names: names(
      'Grundseite mal Höhe, mit Sinus',
      'Base fois hauteur, avec le sinus',
      'Base per altezza, con il seno',
      'Base times height, with sine',
      'Basa giada autezza, cun sinus',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${K}.area.height`), scene: AREA_HEIGHT },
      { kind: 'example', generator: 'trig.area.basic', level: 0, seed: 'lesson' },
      { kind: 'explain', said: t.say(`${K}.area.obtuse`) },
      { kind: 'practice', generator: 'trig.area.basic', level: 0, said: t.say(`${K}.practice`) },
    ],
  }),
]

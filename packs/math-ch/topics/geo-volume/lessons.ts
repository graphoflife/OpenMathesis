/**
 * Lessons of geo.volume (theory.md section 8): layers for the cuboid (key skill) and the litre cube
 * as its second variant, wrapping for the surface, half a cuboid for the prism, the unrolled can for
 * the cylinder.
 */
import { defineLesson, localized, type CubesScene } from '@openmathesis/pack-sdk'
import { NBSP } from '../../src/lib.ts'
import type { CuboidVolumeData, CylinderData, PrismData } from './generators.ts'

/** A box of 4 × 3 cubes per layer, 2 layers (lesson and summary). */
export const LAYERS: CubesScene = {
  type: 'cubes',
  heights: [
    [2, 2, 2, 2],
    [2, 2, 2, 2],
    [2, 2, 2, 2],
  ],
}

export const lessons = [
  defineLesson({
    id: 'geo.cuboid.volume.layers',
    skill: 'geo.cuboid.volume',
    names: localized(
      'Volumen: Schicht um Schicht',
      `Volume${NBSP}: couche par couche`,
      'Volume: strato per strato',
      'Volume: layer by layer',
      'Volumen: stresa per stresa',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('geo.cuboid.volume.lesson.layers'), scene: LAYERS },
      { kind: 'example', generator: 'geo.cuboid.volume.basic', level: 0, seed: 'lesson' },
      {
        kind: 'explain',
        said: t.say('geo.cuboid.volume.lesson.formula'),
        scene: { type: 'solid', kind: 'cuboid', labels: { a: 'a', b: 'b', c: 'c' } },
      },
      {
        kind: 'example',
        generator: 'geo.cuboid.volume.basic',
        level: 1,
        seed: 'lesson',
        data: { form: 'volume', a: 5, b: 4, c: 6 } satisfies CuboidVolumeData,
      },
      {
        kind: 'practice',
        generator: 'geo.cuboid.volume.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.cuboid.volume.litre',
    skill: 'geo.cuboid.volume',
    names: localized(
      'Ein Liter ist ein Würfel',
      'Un litre est un cube',
      'Un litro è un cubo',
      'A litre is a cube',
      'In liter è in cub',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('geo.cuboid.volume.lesson.litre'),
        scene: { type: 'solid', kind: 'cube', labels: { a: '10 cm' } },
      },
      { kind: 'explain', said: t.say('geo.cuboid.volume.lesson.litre-box') },
      {
        kind: 'example',
        generator: 'geo.cuboid.volume.basic',
        level: 3,
        seed: 'lesson',
        data: { form: 'litres', a: 6, b: 3, c: 4 } satisfies CuboidVolumeData,
      },
      {
        kind: 'practice',
        generator: 'geo.cuboid.volume.basic',
        level: 3,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.cuboid.surface.wrap',
    skill: 'geo.cuboid.surface',
    names: localized(
      'Oberfläche: das Geschenkpapier',
      `Aire totale${NBSP}: le papier cadeau`,
      'Superficie: la carta da regalo',
      'Surface area: the wrapping paper',
      'Surfatscha: il palpiri da regal',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('geo.cuboid.surface.lesson.wrap'),
        scene: { type: 'solid', kind: 'cuboid', net: true, labels: { a: 'a', b: 'b', c: 'c' } },
      },
      { kind: 'example', generator: 'geo.cuboid.surface.basic', level: 0, seed: 'lesson' },
      { kind: 'explain', said: t.say('geo.cuboid.surface.lesson.open') },
      {
        kind: 'practice',
        generator: 'geo.cuboid.surface.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.prism.volume.layers',
    skill: 'geo.prism.volume',
    names: localized(
      'Prisma: Grundfläche mal Höhe',
      `Prisme${NBSP}: base fois hauteur`,
      'Prisma: base per altezza',
      'Prism: base times height',
      'Prisma: basa giada autezza',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('geo.prism.volume.lesson.layers'),
        scene: { type: 'solid', kind: 'prism-triangle', labels: { a: 'g', h: 'h', c: 'l' } },
      },
      {
        kind: 'example',
        generator: 'geo.prism.volume.basic',
        level: 0,
        seed: 'lesson',
        data: { form: 'right', g: 3, hg: 4, l: 10 } satisfies PrismData,
      },
      { kind: 'explain', said: t.say('geo.prism.volume.lesson.height') },
      {
        kind: 'practice',
        generator: 'geo.prism.volume.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.cylinder.unroll',
    skill: 'geo.cylinder',
    names: localized(
      'Zylinder: stapeln und abrollen',
      `Cylindre${NBSP}: empiler et dérouler`,
      'Cilindro: impilare e srotolare',
      'Cylinder: stack and unroll',
      'Cilinder: empilar e derullar',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('geo.cylinder.lesson.volume'),
        scene: { type: 'solid', kind: 'cylinder', labels: { r: 'r', h: 'h' } },
      },
      {
        kind: 'example',
        generator: 'geo.cylinder.basic',
        level: 0,
        seed: 'lesson',
        data: { form: 'vol-r', r: 3, h: 10 } satisfies CylinderData,
      },
      { kind: 'explain', said: t.say('geo.cylinder.lesson.unroll') },
      {
        kind: 'example',
        generator: 'geo.cylinder.basic',
        level: 2,
        seed: 'lesson',
        data: { form: 'mantle', r: 3, h: 10 } satisfies CylinderData,
      },
      {
        kind: 'practice',
        generator: 'geo.cylinder.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]

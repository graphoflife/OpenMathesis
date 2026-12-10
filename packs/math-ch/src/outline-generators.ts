/**
 * The outline of every generator (levels, answer format), so the app starts without loading them.
 * And the skills with a lesson, shown before their first item.
 * Written by `pnpm outline`; do not edit. test/outline.test.ts checks it against the generators.
 */
import type { GeneratorOutline } from '@openmathesis/pack-sdk'

export const GENERATOR_OUTLINE: readonly GeneratorOutline[] = [
  {
    id: 'geo.shapes.name.basic',
    skill: 'geo.shapes.name',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 4,
    facts: false,
  },
  {
    id: 'geo.shapes.count.basic',
    skill: 'geo.shapes.count',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'geo.shapes.properties.basic',
    skill: 'geo.shapes.properties',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'geo.symmetry.axis.basic',
    skill: 'geo.symmetry.axis',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 2,
    facts: false,
  },
  {
    id: 'geo.symmetry.mirror.basic',
    skill: 'geo.symmetry.mirror',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 4,
    facts: false,
  },
  {
    id: 'geo.solids.name.basic',
    skill: 'geo.solids.name',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 4,
    facts: false,
  },
  {
    id: 'geo.cubes.count.basic',
    skill: 'geo.cubes.count',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'geo.solids.count.basic',
    skill: 'geo.solids.count',
    levels: [
      {
        b: -1.1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'geo.nets.basic',
    skill: 'geo.nets',
    levels: [
      {
        b: -0.9,
        extended: false,
      },
      {
        b: -0.2,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
      {
        b: 1.6,
        extended: true,
      },
    ],
    format: 'choice',
    choices: 2,
    facts: false,
  },
  {
    id: 'geo.perimeter.grid.basic',
    skill: 'geo.perimeter.grid',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'geo.area.grid.basic',
    skill: 'geo.area.grid',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'geo.rect.perimeter.basic',
    skill: 'geo.rect.perimeter',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'geo.rect.area.basic',
    skill: 'geo.rect.area',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'geo.area.composite.basic',
    skill: 'geo.area.composite',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'geo.triangle.area.basic',
    skill: 'geo.triangle.area',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
      {
        b: 1.5,
        extended: true,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'geo.angle.types.basic',
    skill: 'geo.angle.types',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 3,
    facts: false,
  },
  {
    id: 'geo.angle.measure.basic',
    skill: 'geo.angle.measure',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: -0.1,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
      {
        b: 1.8,
        extended: true,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'geo.angle.lines.basic',
    skill: 'geo.angle.lines',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'geo.angle.triangle.basic',
    skill: 'geo.angle.triangle',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'geo.angle.polygon.basic',
    skill: 'geo.angle.polygon',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'geo.coord.read1.basic',
    skill: 'geo.coord.read1',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.2,
        extended: true,
      },
    ],
    format: 'point',
    facts: false,
  },
  {
    id: 'geo.coord.read4.basic',
    skill: 'geo.coord.read4',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'point',
    facts: false,
  },
  {
    id: 'geo.coord.shapes.basic',
    skill: 'geo.coord.shapes',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'point',
    facts: false,
  },
  {
    id: 'geo.cuboid.volume.basic',
    skill: 'geo.cuboid.volume',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.4,
        extended: true,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'geo.cuboid.surface.basic',
    skill: 'geo.cuboid.surface',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
      {
        b: 1.5,
        extended: true,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'geo.prism.volume.basic',
    skill: 'geo.prism.volume',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.1,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.3,
        extended: true,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'geo.cylinder.basic',
    skill: 'geo.cylinder',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
      {
        b: 1.5,
        extended: true,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'geo.circle.circumference.basic',
    skill: 'geo.circle.circumference',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: true,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'geo.circle.area.basic',
    skill: 'geo.circle.area',
    levels: [
      {
        b: -1.1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: true,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'geo.pyth.hyp.basic',
    skill: 'geo.pyth.hyp',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'geo.pyth.leg.basic',
    skill: 'geo.pyth.leg',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'geo.pyth.apply.basic',
    skill: 'geo.pyth.apply',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
      {
        b: 1.8,
        extended: true,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'geo.enlarge.basic',
    skill: 'geo.enlarge',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'geo.similar.basic',
    skill: 'geo.similar',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
      {
        b: 1.5,
        extended: true,
      },
    ],
    format: 'choice',
    choices: 2,
    facts: false,
  },
  {
    id: 'qty.money.count20.basic',
    skill: 'qty.money.count20',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'qty.money.count100.basic',
    skill: 'qty.money.count100',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'qty.money.change.basic',
    skill: 'qty.money.change',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'qty.money.convert.basic',
    skill: 'qty.money.convert',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'qty.clock.hours.basic',
    skill: 'qty.clock.hours',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'qty.clock.minutes.basic',
    skill: 'qty.clock.minutes',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 3,
    facts: false,
  },
  {
    id: 'qty.time.duration.basic',
    skill: 'qty.time.duration',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'qty.time.units.basic',
    skill: 'qty.time.units',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'qty.length.measure.basic',
    skill: 'qty.length.measure',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'qty.length.units.basic',
    skill: 'qty.length.units',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'qty.length.km.basic',
    skill: 'qty.length.km',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'qty.length.decimal.basic',
    skill: 'qty.length.decimal',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'qty.mass.units.basic',
    skill: 'qty.mass.units',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'qty.capacity.units.basic',
    skill: 'qty.capacity.units',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'qty.mass.tonnes.basic',
    skill: 'qty.mass.tonnes',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1.3,
        extended: true,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'qty.units.decimal.basic',
    skill: 'qty.units.decimal',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'qty.area.units.basic',
    skill: 'qty.area.units',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'qty.volume.units.basic',
    skill: 'qty.volume.units',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'qty.area.ha.basic',
    skill: 'qty.area.ha',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'qty.prop.table.basic',
    skill: 'qty.prop.table',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'qty.prop.rule3.basic',
    skill: 'qty.prop.rule3',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'qty.scale.basic',
    skill: 'qty.scale',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
      {
        b: 1.5,
        extended: true,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'qty.prop.inverse.basic',
    skill: 'qty.prop.inverse',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 3,
    facts: false,
  },
  {
    id: 'qty.speed.calc.basic',
    skill: 'qty.speed.calc',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'qty.speed.convert.basic',
    skill: 'qty.speed.convert',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
      {
        b: 1.5,
        extended: true,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'fn.table.basic',
    skill: 'fn.table',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'fn.graph.read.basic',
    skill: 'fn.graph.read',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'fn.slope.basic',
    skill: 'fn.slope',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'fn.equation.basic',
    skill: 'fn.equation',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
      {
        b: 1.5,
        extended: true,
      },
    ],
    format: 'expression',
    facts: false,
  },
  {
    id: 'data.tally.basic',
    skill: 'data.tally',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'data.bar.read.basic',
    skill: 'data.bar.read',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'data.table.read.basic',
    skill: 'data.table.read',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'data.line.read.basic',
    skill: 'data.line.read',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'data.mean.basic',
    skill: 'data.mean',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: true,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'data.median.basic',
    skill: 'data.median',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'prob.likely.basic',
    skill: 'prob.likely',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 3,
    facts: false,
  },
  {
    id: 'prob.count.basic',
    skill: 'prob.count',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'prob.laplace.basic',
    skill: 'prob.laplace',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'fraction',
    facts: false,
  },
  {
    id: 'prob.tree.basic',
    skill: 'prob.tree',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'fraction',
    facts: false,
  },
  {
    id: 'dec.place-value.basic',
    skill: 'dec.place-value',
    levels: [
      {
        b: -1.1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'dec.compare.basic',
    skill: 'dec.compare',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.2,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 3,
    facts: false,
  },
  {
    id: 'dec.addsub.basic',
    skill: 'dec.addsub',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'dec.pow10.basic',
    skill: 'dec.pow10',
    levels: [
      {
        b: -1.1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'dec.mul.whole.basic',
    skill: 'dec.mul.whole',
    levels: [
      {
        b: -1.1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'dec.div.whole.basic',
    skill: 'dec.div.whole',
    levels: [
      {
        b: -1.1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'dec.mul.basic',
    skill: 'dec.mul',
    levels: [
      {
        b: -1.1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'dec.div.basic',
    skill: 'dec.div',
    levels: [
      {
        b: -1.1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 0.9,
        extended: true,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'eq.try.basic',
    skill: 'eq.try',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'eq.onestep.basic',
    skill: 'eq.onestep',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'eq.linear.basic',
    skill: 'eq.linear',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.2,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
      {
        b: 1.5,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'eq.brackets.basic',
    skill: 'eq.brackets',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.2,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'eq.word.basic',
    skill: 'eq.word',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'eq.fractions.basic',
    skill: 'eq.fractions',
    levels: [
      {
        b: -0.8,
        extended: false,
      },
      {
        b: -0.1,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'eq.quadratic.pure.basic',
    skill: 'eq.quadratic.pure',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.2,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'eq.quadratic.factored.basic',
    skill: 'eq.quadratic.factored',
    levels: [
      {
        b: -0.9,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 4,
    facts: false,
  },
  {
    id: 'eq.system.basic',
    skill: 'eq.system',
    levels: [
      {
        b: -1.1,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 4,
    facts: false,
  },
  {
    id: 'frac.add.like.basic',
    skill: 'frac.add.like',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
    ],
    format: 'fraction',
    facts: false,
  },
  {
    id: 'frac.sub.like.basic',
    skill: 'frac.sub.like',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 1,
        extended: true,
      },
    ],
    format: 'fraction',
    facts: false,
  },
  {
    id: 'frac.add.unlike.basic',
    skill: 'frac.add.unlike',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'fraction',
    facts: false,
  },
  {
    id: 'frac.sub.unlike.basic',
    skill: 'frac.sub.unlike',
    levels: [
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 1.3,
        extended: true,
      },
    ],
    format: 'fraction',
    facts: false,
  },
  {
    id: 'frac.addsub.mixed.basic',
    skill: 'frac.addsub.mixed',
    levels: [
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.4,
        extended: true,
      },
    ],
    format: 'fraction',
    facts: false,
  },
  {
    id: 'frac.parts.basic',
    skill: 'frac.parts',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
    ],
    format: 'fraction',
    facts: false,
  },
  {
    id: 'frac.of-quantity.basic',
    skill: 'frac.of-quantity',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
      {
        b: 1.5,
        extended: true,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'frac.number-line.basic',
    skill: 'frac.number-line',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1.2,
        extended: true,
      },
    ],
    format: 'fraction',
    facts: false,
  },
  {
    id: 'frac.mixed.basic',
    skill: 'frac.mixed',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
    ],
    format: 'fraction',
    facts: false,
  },
  {
    id: 'frac.to-dec.basic',
    skill: 'frac.to-dec',
    levels: [
      {
        b: -1.1,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'dec.to-frac.basic',
    skill: 'dec.to-frac',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
    ],
    format: 'fraction',
    facts: false,
  },
  {
    id: 'pct.idea.basic',
    skill: 'pct.idea',
    levels: [
      {
        b: -0.9,
        extended: false,
      },
      {
        b: -0.2,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1.2,
        extended: true,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'frac.expand.basic',
    skill: 'frac.expand',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'frac.reduce.basic',
    skill: 'frac.reduce',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.2,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'fraction',
    facts: false,
  },
  {
    id: 'frac.compare.basic',
    skill: 'frac.compare',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.1,
        extended: true,
      },
    ],
    format: 'choice',
    choices: 2,
    facts: false,
  },
  {
    id: 'frac.mul.whole.basic',
    skill: 'frac.mul.whole',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'frac.div.whole.basic',
    skill: 'frac.div.whole',
    levels: [
      {
        b: -1.1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'frac.mul.basic',
    skill: 'frac.mul',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
      {
        b: 1.5,
        extended: true,
      },
    ],
    format: 'fraction',
    facts: false,
  },
  {
    id: 'frac.div.basic',
    skill: 'frac.div',
    levels: [
      {
        b: -0.9,
        extended: false,
      },
      {
        b: -0.2,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'int.order.basic',
    skill: 'int.order',
    levels: [
      {
        b: -1.1,
        extended: false,
      },
      {
        b: -0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 3,
    facts: false,
  },
  {
    id: 'int.addsub.basic',
    skill: 'int.addsub',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'int.muldiv.basic',
    skill: 'int.muldiv',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'int.mixed.basic',
    skill: 'int.mixed',
    levels: [
      {
        b: -0.9,
        extended: false,
      },
      {
        b: -0.2,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1.2,
        extended: true,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'rat.ops.basic',
    skill: 'rat.ops',
    levels: [
      {
        b: -0.8,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'expression',
    facts: false,
  },
  {
    id: 'num.addsub100.tens.basic',
    skill: 'num.addsub100.tens',
    levels: [
      {
        b: -1.4,
        extended: false,
      },
      {
        b: -0.7,
        extended: false,
      },
      {
        b: -0.1,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.add100.nocross.basic',
    skill: 'num.add100.nocross',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.sub100.nocross.basic',
    skill: 'num.sub100.nocross',
    levels: [
      {
        b: -0.9,
        extended: false,
      },
      {
        b: -0.2,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.add100.cross.basic',
    skill: 'num.add100.cross',
    levels: [
      {
        b: -0.8,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.sub100.cross.basic',
    skill: 'num.sub100.cross',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.2,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.missing100.basic',
    skill: 'num.missing100',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.addsub1000.mental.basic',
    skill: 'num.addsub1000.mental',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.add1000.semi.basic',
    skill: 'num.add1000.semi',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.sub1000.semi.basic',
    skill: 'num.sub1000.semi',
    levels: [
      {
        b: -0.8,
        extended: false,
      },
      {
        b: -0.1,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.addsub10.basic',
    skill: 'num.addsub10',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: true,
  },
  {
    id: 'num.bonds10.basic',
    skill: 'num.bonds10',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
    ],
    format: 'number',
    facts: true,
  },
  {
    id: 'num.doubles20.basic',
    skill: 'num.doubles20',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
    ],
    format: 'number',
    facts: true,
  },
  {
    id: 'num.add20.nocross.basic',
    skill: 'num.add20.nocross',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.2,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
    ],
    format: 'number',
    facts: true,
  },
  {
    id: 'num.sub20.nocross.basic',
    skill: 'num.sub20.nocross',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.2,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
    ],
    format: 'number',
    facts: true,
  },
  {
    id: 'num.halves20.basic',
    skill: 'num.halves20',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.2,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
    ],
    format: 'number',
    facts: true,
  },
  {
    id: 'num.add20.cross.basic',
    skill: 'num.add20.cross',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
    ],
    format: 'number',
    facts: true,
  },
  {
    id: 'num.sub20.cross.basic',
    skill: 'num.sub20.cross',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
    ],
    format: 'number',
    facts: true,
  },
  {
    id: 'num.missing20.basic',
    skill: 'num.missing20',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.div.place.basic',
    skill: 'num.div.place',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.div1.semi.basic',
    skill: 'num.div1.semi',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.7,
        extended: false,
      },
      {
        b: -0.1,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.div1.remainder.basic',
    skill: 'num.div1.remainder',
    levels: [
      {
        b: -0.8,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
    ],
    format: 'quotientRemainder',
    facts: false,
  },
  {
    id: 'num.place1e6.basic',
    skill: 'num.place1e6',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.order1e6.basic',
    skill: 'num.order1e6',
    levels: [
      {
        b: -1.1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.addsub.large.basic',
    skill: 'num.addsub.large',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.place1e9.basic',
    skill: 'num.place1e9',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.2,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.mul.place.basic',
    skill: 'num.mul.place',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.mul1.semi.basic',
    skill: 'num.mul1.semi',
    levels: [
      {
        b: -0.9,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.mul2.semi.basic',
    skill: 'num.mul2.semi',
    levels: [
      {
        b: -0.8,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.multiples.basic',
    skill: 'num.multiples',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.divisors.basic',
    skill: 'num.divisors',
    levels: [
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.4,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.divisibility.basic',
    skill: 'num.divisibility',
    levels: [
      {
        b: -0.8,
        extended: false,
      },
      {
        b: -0.2,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 4,
    facts: false,
  },
  {
    id: 'num.primes.basic',
    skill: 'num.primes',
    levels: [
      {
        b: -0.7,
        extended: false,
      },
      {
        b: -0.1,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 2,
    facts: false,
  },
  {
    id: 'num.gcd.basic',
    skill: 'num.gcd',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.5,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.lcm.basic',
    skill: 'num.lcm',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.5,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.prime-factors.basic',
    skill: 'num.prime-factors',
    levels: [
      {
        b: -0.8,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.4,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.place100.basic',
    skill: 'num.place100',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.order100.basic',
    skill: 'num.order100',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.compare100.basic',
    skill: 'num.compare100',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.1,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 3,
    facts: false,
  },
  {
    id: 'num.place1000.basic',
    skill: 'num.place1000',
    levels: [
      {
        b: -0.8,
        extended: false,
      },
      {
        b: -0.1,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.order1000.basic',
    skill: 'num.order1000',
    levels: [
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.count20.basic',
    skill: 'num.count20',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.order20.basic',
    skill: 'num.order20',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.compare20.basic',
    skill: 'num.compare20',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 3,
    facts: false,
  },
  {
    id: 'num.ops.order.basic',
    skill: 'num.ops.order',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.ops.brackets.basic',
    skill: 'num.ops.brackets',
    levels: [
      {
        b: -0.8,
        extended: false,
      },
      {
        b: -0.1,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.ops.laws.basic',
    skill: 'num.ops.laws',
    levels: [
      {
        b: -0.9,
        extended: false,
      },
      {
        b: -0.2,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.walls.basic',
    skill: 'num.walls',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1.2,
        extended: true,
      },
      {
        b: 1.6,
        extended: true,
      },
      {
        b: 2,
        extended: true,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.sequence.basic',
    skill: 'num.sequence',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
      {
        b: 1.6,
        extended: true,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.triangles.basic',
    skill: 'num.triangles',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1.2,
        extended: true,
      },
      {
        b: 1.8,
        extended: true,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.operative.basic',
    skill: 'num.operative',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.round.basic',
    skill: 'num.round',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.round.large.basic',
    skill: 'num.round.large',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1.2,
        extended: true,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.estimate.basic',
    skill: 'num.estimate',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'dec.round.basic',
    skill: 'dec.round',
    levels: [
      {
        b: -1.1,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
      {
        b: 1.4,
        extended: true,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.mul.idea.basic',
    skill: 'num.mul.idea',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.mul.core.basic',
    skill: 'num.mul.core',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
    ],
    format: 'number',
    facts: true,
  },
  {
    id: 'num.mul.facts.basic',
    skill: 'num.mul.facts',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
    ],
    format: 'number',
    facts: true,
  },
  {
    id: 'num.div.idea.basic',
    skill: 'num.div.idea',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.div.facts.basic',
    skill: 'num.div.facts',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
    ],
    format: 'number',
    facts: true,
  },
  {
    id: 'num.mul.tens.basic',
    skill: 'num.mul.tens',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.add.written.basic',
    skill: 'num.add.written',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.sub.written.basic',
    skill: 'num.sub.written',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
      {
        b: 1.5,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.mul.written.basic',
    skill: 'num.mul.written',
    levels: [
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'num.div.written.basic',
    skill: 'num.div.written',
    levels: [
      {
        b: -0.6,
        extended: false,
      },
      {
        b: -0.1,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
    ],
    format: 'quotientRemainder',
    facts: false,
  },
  {
    id: 'num.div2.basic',
    skill: 'num.div2',
    levels: [
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'quotientRemainder',
    facts: false,
  },
  {
    id: 'pct.of.basic',
    skill: 'pct.of',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'pct.rate.basic',
    skill: 'pct.rate',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'pct.base.basic',
    skill: 'pct.base',
    levels: [
      {
        b: -0.8,
        extended: false,
      },
      {
        b: -0.1,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'pct.change.basic',
    skill: 'pct.change',
    levels: [
      {
        b: -0.9,
        extended: false,
      },
      {
        b: -0.2,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
      {
        b: 1.6,
        extended: true,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'pct.interest.basic',
    skill: 'pct.interest',
    levels: [
      {
        b: -0.8,
        extended: false,
      },
      {
        b: -0.2,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
      {
        b: 1.6,
        extended: true,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'pow.eval.basic',
    skill: 'pow.eval',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
      {
        b: 1.4,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'pow.ten.basic',
    skill: 'pow.ten',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'pow.sci.basic',
    skill: 'pow.sci',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'pow.laws.basic',
    skill: 'pow.laws',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'pow.negative.basic',
    skill: 'pow.negative',
    levels: [
      {
        b: -0.9,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'root.square.basic',
    skill: 'root.square',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'root.estimate.basic',
    skill: 'root.estimate',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 4,
    facts: false,
  },
  {
    id: 'term.expand.basic',
    skill: 'term.expand',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: true,
      },
      {
        b: 1.3,
        extended: true,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'term.factor.basic',
    skill: 'term.factor',
    levels: [
      {
        b: -0.9,
        extended: false,
      },
      {
        b: -0.2,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'expression',
    facts: false,
  },
  {
    id: 'term.binomial.basic',
    skill: 'term.binomial',
    levels: [
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'term.binomial-formulas.basic',
    skill: 'term.binomial-formulas',
    levels: [
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'expression',
    facts: false,
  },
  {
    id: 'term.factor.binomial.basic',
    skill: 'term.factor.binomial',
    levels: [
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'expression',
    facts: false,
  },
  {
    id: 'term.write.basic',
    skill: 'term.write',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: true,
      },
    ],
    format: 'expression',
    facts: false,
  },
  {
    id: 'term.evaluate.basic',
    skill: 'term.evaluate',
    levels: [
      {
        b: -1.1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'term.collect.basic',
    skill: 'term.collect',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
      {
        b: 1.6,
        extended: false,
      },
    ],
    format: 'expression',
    facts: false,
  },
  {
    id: 'term.mul.basic',
    skill: 'term.mul',
    levels: [
      {
        b: -1.1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
      {
        b: 1.4,
        extended: false,
      },
    ],
    format: 'expression',
    facts: false,
  },
]

export const LESSON_SKILLS: readonly string[] = [
  'geo.shapes.name',
  'geo.shapes.count',
  'geo.shapes.properties',
  'geo.symmetry.axis',
  'geo.symmetry.mirror',
  'geo.solids.name',
  'geo.cubes.count',
  'geo.solids.count',
  'geo.nets',
  'geo.perimeter.grid',
  'geo.area.grid',
  'geo.rect.perimeter',
  'geo.rect.area',
  'geo.area.composite',
  'geo.triangle.area',
  'geo.angle.types',
  'geo.angle.measure',
  'geo.angle.lines',
  'geo.angle.triangle',
  'geo.angle.polygon',
  'geo.coord.read1',
  'geo.coord.read4',
  'geo.coord.shapes',
  'geo.cuboid.volume',
  'geo.cuboid.surface',
  'geo.prism.volume',
  'geo.cylinder',
  'geo.circle.circumference',
  'geo.circle.area',
  'geo.pyth.hyp',
  'geo.pyth.leg',
  'geo.pyth.apply',
  'geo.enlarge',
  'geo.similar',
  'qty.money.count20',
  'qty.money.count100',
  'qty.money.change',
  'qty.money.convert',
  'qty.clock.hours',
  'qty.clock.minutes',
  'qty.time.duration',
  'qty.time.units',
  'qty.length.measure',
  'qty.length.units',
  'qty.length.km',
  'qty.length.decimal',
  'qty.mass.units',
  'qty.capacity.units',
  'qty.mass.tonnes',
  'qty.units.decimal',
  'qty.area.units',
  'qty.volume.units',
  'qty.area.ha',
  'qty.prop.table',
  'qty.prop.rule3',
  'qty.scale',
  'qty.prop.inverse',
  'qty.speed.calc',
  'qty.speed.convert',
  'fn.table',
  'fn.graph.read',
  'fn.slope',
  'fn.equation',
  'data.tally',
  'data.bar.read',
  'data.table.read',
  'data.line.read',
  'data.mean',
  'data.median',
  'prob.likely',
  'prob.count',
  'prob.laplace',
  'prob.tree',
  'dec.place-value',
  'dec.compare',
  'dec.addsub',
  'dec.pow10',
  'dec.mul.whole',
  'dec.div.whole',
  'dec.mul',
  'dec.div',
  'eq.try',
  'eq.onestep',
  'eq.linear',
  'eq.brackets',
  'eq.word',
  'eq.fractions',
  'eq.quadratic.pure',
  'eq.quadratic.factored',
  'eq.system',
  'frac.add.like',
  'frac.sub.like',
  'frac.add.unlike',
  'frac.sub.unlike',
  'frac.addsub.mixed',
  'frac.parts',
  'frac.of-quantity',
  'frac.number-line',
  'frac.mixed',
  'frac.to-dec',
  'dec.to-frac',
  'pct.idea',
  'frac.expand',
  'frac.reduce',
  'frac.compare',
  'frac.mul.whole',
  'frac.div.whole',
  'frac.mul',
  'frac.div',
  'int.order',
  'int.addsub',
  'int.muldiv',
  'int.mixed',
  'rat.ops',
  'num.addsub100.tens',
  'num.add100.nocross',
  'num.sub100.nocross',
  'num.add100.cross',
  'num.sub100.cross',
  'num.missing100',
  'num.addsub1000.mental',
  'num.add1000.semi',
  'num.sub1000.semi',
  'num.addsub10',
  'num.bonds10',
  'num.doubles20',
  'num.add20.nocross',
  'num.sub20.nocross',
  'num.halves20',
  'num.add20.cross',
  'num.sub20.cross',
  'num.missing20',
  'num.div.place',
  'num.div1.semi',
  'num.div1.remainder',
  'num.place1e6',
  'num.order1e6',
  'num.addsub.large',
  'num.place1e9',
  'num.mul.place',
  'num.mul1.semi',
  'num.mul2.semi',
  'num.lcm',
  'num.gcd',
  'num.multiples',
  'num.divisors',
  'num.divisibility',
  'num.primes',
  'num.prime-factors',
  'num.place100',
  'num.order100',
  'num.compare100',
  'num.place1000',
  'num.order1000',
  'num.count20',
  'num.order20',
  'num.compare20',
  'num.ops.order',
  'num.ops.brackets',
  'num.ops.laws',
  'num.walls',
  'num.sequence',
  'num.triangles',
  'num.operative',
  'num.round',
  'num.round.large',
  'num.estimate',
  'dec.round',
  'num.mul.idea',
  'num.mul.core',
  'num.mul.facts',
  'num.div.idea',
  'num.div.facts',
  'num.mul.tens',
  'num.add.written',
  'num.sub.written',
  'num.mul.written',
  'num.div.written',
  'num.div2',
  'pct.of',
  'pct.rate',
  'pct.base',
  'pct.change',
  'pct.interest',
  'pow.eval',
  'pow.ten',
  'pow.sci',
  'pow.laws',
  'pow.negative',
  'root.square',
  'root.estimate',
  'term.expand',
  'term.factor',
  'term.binomial',
  'term.binomial-formulas',
  'term.factor.binomial',
  'term.write',
  'term.evaluate',
  'term.collect',
  'term.mul',
]

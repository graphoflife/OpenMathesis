/** The scene catalog: every kind of scene with its checks and descriptions. */
import type { Scene, SceneType } from '../types.ts'
import { twentyFrame } from './twenty-frame.ts'
import { numberLine } from './number-line.ts'
import { placeValueTable } from './place-value-table.ts'
import { baseTenBlocks } from './base-ten-blocks.ts'
import { fractionBars } from './fraction-bars.ts'
import { balanceScale } from './balance-scale.ts'
import { numberWall } from './number-wall.ts'
import { arithmeticTriangle } from './arithmetic-triangle.ts'
import { hundredChart } from './hundred-chart.ts'
import { dotField } from './dot-field.ts'
import { areaModel } from './area-model.ts'
import { equalGroups } from './equal-groups.ts'
import { tree } from './tree.ts'
import { columnCalc } from './column-calc.ts'
import { doubleLine } from './double-line.ts'
import { fractionShape } from './fraction-shape.ts'
import { picture } from './picture.ts'
import { clock } from './clock.ts'
import { money } from './money.ts'
import { ruler } from './ruler.ts'
import { figure } from './figure.ts'
import { solid } from './solid.ts'
import { cubes } from './cubes.ts'
import { plane } from './plane.ts'
import { chart } from './chart.ts'
import { table } from './table.ts'
import { chance } from './chance.ts'
import type { SceneKind } from './kind.ts'

export const KINDS: { readonly [T in SceneType]: SceneKind<Extract<Scene, { type: T }>> } = {
  'twenty-frame': twentyFrame,
  'number-line': numberLine,
  'place-value-table': placeValueTable,
  'base-ten-blocks': baseTenBlocks,
  'fraction-bars': fractionBars,
  'balance-scale': balanceScale,
  'number-wall': numberWall,
  'arithmetic-triangle': arithmeticTriangle,
  'hundred-chart': hundredChart,
  'dot-field': dotField,
  'area-model': areaModel,
  'equal-groups': equalGroups,
  tree,
  'column-calc': columnCalc,
  'double-line': doubleLine,
  'fraction-shape': fractionShape,
  picture,
  clock,
  money,
  ruler,
  figure,
  solid,
  cubes,
  plane,
  chart,
  table,
  chance,
}

/** Every scene type, in catalog order. */
export const SCENE_TYPES = Object.keys(KINDS) as readonly SceneType[]

/** The kind of a scene; undefined for a type outside the catalog (untrusted JSON). */
export function kindOf(scene: Scene): SceneKind<Scene> | undefined {
  return Object.hasOwn(KINDS, scene.type) ? (KINDS[scene.type] as SceneKind<Scene>) : undefined
}

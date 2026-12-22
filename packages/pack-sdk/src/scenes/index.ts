/**
 * Scenes (PLAN.md 7.5; catalog: docs/authoring/scene-catalog.md): the data shapes (`types.ts`),
 * what each kind checks and says (`kinds/`), and the words per locale (`words/`).
 */
export * from './types.ts'
export * from './fraction-label.ts'
export { SCENE_TYPES } from './kinds/index.ts'
export { checkScene, describeScene } from './describe.ts'

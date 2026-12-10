/**
 * Scenes (PLAN.md 7.5; catalog: docs/authoring/scene-catalog.md): the data shapes (`types.ts`),
 * their checks (`check.ts`) and their text alternatives (`describe.ts`, words per locale in
 * `words/`).
 */
export * from './types.ts'
export * from './fraction-label.ts'
export { checkScene } from './check.ts'
export { describeScene } from './describe.ts'

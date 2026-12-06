/**
 * React components for scenes, rich text and answer inputs. Knows React and
 * the pack SDK's types, but not the engine (PLAN.md section 6).
 */
export { SceneView, type SceneViewProps } from './scenes/SceneView.tsx'
export { SCENE_EXAMPLES } from './scenes/examples.ts'
export { MathBlock, RichText, renderLatexInto, type RichTextProps } from './rich/RichText.tsx'
export {
  AnswerInput,
  penSupports,
  type AnswerInputProps,
  type InputMode,
  type PenOptions,
} from './inputs/AnswerInput.tsx'
export { Scratchpad } from './ink/Scratchpad.tsx'
export { InkCanvas, guidesFor, type InkCanvasProps, type InkSize } from './ink/InkCanvas.tsx'
export { INK_LABELS, type InkLabels } from './ink/labels.ts'
export { emptyDraft, isDraftReady } from './inputs/draft.ts'
export { Picture } from './pictures/Picture.tsx'
export { pictureUrl } from './pictures/pictureUrl.ts'
export { INPUT_LABELS, type InputLabels } from './inputs/labels.ts'

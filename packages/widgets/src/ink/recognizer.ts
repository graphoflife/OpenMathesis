/**
 * The handwriting reader with its model, as a lazy chunk: the model file is
 * only fetched when a student first switches to the pen.
 */
import {
  cachingClassifier,
  estimateReference,
  loadModel,
  modelClassifier,
  readExpression,
  readNumber,
  type ExpressionOptions,
  type ExpressionReading,
  type Guides,
  type Ink,
  type ModelFile,
  type NumberReading,
  type NumberType,
  type Overrides,
  type Personal,
} from '@openmathesis/ink'
import modelFile from '@openmathesis/ink/model/symbols.json'

const model = loadModel(modelFile as unknown as ModelFile)

export interface Recognizer {
  number(ink: Ink, guides: Guides, type: NumberType, overrides: Overrides): NumberReading
  expression(ink: Ink, guides: Guides, options: ExpressionOptions): ExpressionReading
  /** The embedding of some strokes of a box, for a personal prototype. */
  embedding(ink: Ink, strokes: readonly number[], guides: Guides): Float32Array
}

/**
 * A reader for one set of personal prototypes. A box is read again after every
 * stroke; the classifications of its stroke groups are kept between readings
 * (`cachingClassifier`), so only groups with a new stroke are classified.
 */
export function createRecognizer(personal: Personal): Recognizer {
  const classify = cachingClassifier(modelClassifier(model, personal))
  const plain = modelClassifier(model)
  return {
    number: (ink, guides, type, overrides) => readNumber(ink, guides, type, classify, overrides),
    expression: (ink, guides, options) => readExpression(ink, guides, classify, options),
    embedding: (ink, strokes, guides) =>
      plain(
        strokes.map((s) => ink[s]!),
        estimateReference(ink, guides),
      ).embedding,
  }
}

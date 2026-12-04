import type { Locale } from '@openmathesis/core'
import { ASKED, type NumberWallScene } from '@openmathesis/pack-sdk'
import { FieldBox, textWidth } from './Field.tsx'
import { formatValue } from './labels.ts'

const BRICK_H = 44
const MIN_BRICK_W = 64
const PAD = 3
const FONT = 20

/** Zahlenmauer: bottom row first, each brick centred over the two it stands on. */
export function NumberWall({
  scene,
  label,
  locale,
}: {
  scene: NumberWallScene
  label: string
  locale: Locale
}) {
  const bottom = scene.rows[0]?.length ?? 0
  const texts = scene.rows.map((row, r) =>
    row.map((v, i) =>
      scene.ask?.row === r && scene.ask.index === i
        ? ASKED
        : v === null
          ? null
          : formatValue(v, locale),
    ),
  )
  const brickW = Math.max(
    MIN_BRICK_W,
    ...texts.flat().map((t) => (t ? textWidth(t, FONT) + 20 : 0)),
  )
  const width = bottom * brickW + 2 * PAD
  const height = scene.rows.length * BRICK_H + 2 * PAD
  // The asked brick comes last, so its bold outline lies on top of its neighbours'.
  const bricks = texts
    .flatMap((row, r) => row.map((text, i) => ({ r, i, text })))
    .sort((a, b) => Number(a.text === ASKED) - Number(b.text === ASKED))

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label={label}
      data-scene="number-wall"
    >
      {bricks.map(({ r, i, text }) => (
        <FieldBox
          key={`${r}-${i}`}
          x={PAD + (r * brickW) / 2 + i * brickW}
          y={PAD + (scene.rows.length - 1 - r) * BRICK_H}
          width={brickW}
          height={BRICK_H}
          value={text}
          fontSize={FONT}
        />
      ))}
    </svg>
  )
}

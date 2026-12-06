import type { PictureScene } from '@openmathesis/pack-sdk'
import { pictureUrl } from '../pictures/pictureUrl.ts'
import { EMPTY, LINE } from './tones.tsx'

const SIZE = 64
const PITCH = 72
/** Space between two entries ("three cows | a pig"). */
const ENTRY_GAP = 24
/** At most five of one picture side by side, like counters. */
const PER_ROW = 5
/** Entries wrap onto a new line beyond this width. */
const MAX_WIDTH = 5 * PITCH + 2 * ENTRY_GAP + 4 * PITCH
const PAD = 4
/** Scale of a picture shown alone. */
const LONE_ZOOM = 2

interface Placed {
  readonly picture: string
  readonly x: number
  readonly y: number
}

/** Lays out the entries: each a block of up to five per row, blocks side by side, wrapping. */
function layout(scene: PictureScene): { items: Placed[]; width: number; height: number } {
  const items: Placed[] = []
  let x = PAD
  let lineTop = PAD
  let lineHeight = 0
  let width = 0
  for (const entry of scene.pictures) {
    const count = entry.count ?? 1
    const cols = Math.min(count, PER_ROW)
    const rows = Math.ceil(count / PER_ROW)
    const w = cols * PITCH - (PITCH - SIZE)
    const h = rows * PITCH - (PITCH - SIZE)
    if (x > PAD && x + w > MAX_WIDTH) {
      x = PAD
      lineTop += lineHeight + ENTRY_GAP
      lineHeight = 0
    }
    for (let k = 0; k < count; k++) {
      items.push({
        picture: entry.picture,
        x: x + (k % PER_ROW) * PITCH,
        y: lineTop + Math.floor(k / PER_ROW) * PITCH,
      })
    }
    width = Math.max(width, x + w)
    lineHeight = Math.max(lineHeight, h)
    x += w + ENTRY_GAP
  }
  return { items, width: width + PAD, height: lineTop + lineHeight + PAD }
}

/**
 * Pictures from the picture set in a row (scene `picture`). Each is an SVG
 * <image> of a bundled file; the label is the generator's text alternative.
 */
export function Pictures({ scene, label }: { scene: PictureScene; label: string }) {
  const { items, width, height } = layout(scene)
  // A picture alone ("What is this?") is shown twice as large.
  const zoom = items.length === 1 ? LONE_ZOOM : 1
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width * zoom}
      height={height * zoom}
      role="img"
      aria-label={label}
      data-scene="picture"
    >
      {items.map((item, i) => {
        const url = pictureUrl(item.picture)
        return url ? (
          <image
            key={i}
            href={url}
            x={item.x}
            y={item.y}
            width={SIZE}
            height={SIZE}
            data-picture={item.picture}
          />
        ) : (
          <rect
            key={i}
            x={item.x}
            y={item.y}
            width={SIZE}
            height={SIZE}
            style={{ ...EMPTY, ...LINE, strokeDasharray: '6 4' }}
            data-picture-missing={item.picture}
          />
        )
      })}
    </svg>
  )
}

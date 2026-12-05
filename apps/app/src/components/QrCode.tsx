/**
 * A QR code as SVG (PLAN.md 10.1): error correction M, dark on light in every
 * theme, with a quiet zone of four modules. One path for all dark modules, so
 * even version 12 stays a small DOM.
 */
import { useMemo } from 'react'
import { encode } from 'uqr'
import { QR_ECC, QR_MAX_VERSION } from '@openmathesis/engine'
import styles from './QrCode.module.css'

const QUIET = 4

export function QrCode({ text, label }: { text: string; label: string }) {
  const { size, path } = useMemo(() => {
    const qr = encode(text, { ecc: QR_ECC, maxVersion: QR_MAX_VERSION, border: 0 })
    let d = ''
    qr.data.forEach((row, y) => {
      let x = 0
      while (x < row.length) {
        if (!row[x]) {
          x++
          continue
        }
        const start = x
        while (x < row.length && row[x]) x++
        d += `M${start + QUIET} ${y + QUIET}h${x - start}v1h${start - x}z`
      }
    })
    return { size: qr.size + 2 * QUIET, path: d }
  }, [text])

  return (
    <svg
      className={styles.qr}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={label}
      shapeRendering="crispEdges"
      data-code={text}
    >
      <rect className={styles.light} width={size} height={size} />
      <path className={styles.dark} d={path} />
    </svg>
  )
}

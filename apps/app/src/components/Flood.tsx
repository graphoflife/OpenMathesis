import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react'
import styles from './Flood.module.css'

interface FloodState {
  color: string
  x: number
  y: number
  phase: 'grow' | 'fade'
}

type StartFlood = (color: string, from: DOMRect, then: () => void) => void

const FloodContext = createContext<StartFlood | null>(null)

const GROW_MS = 380
const FADE_MS = 260

/**
 * The "flood" transition: when a subject tile is tapped, its colour grows from
 * the tile until it fills the screen, then the subject page appears underneath
 * and the colour fades away. Skipped when motion is reduced.
 */
export function FloodProvider({ children }: { children: ReactNode }) {
  const [flood, setFlood] = useState<FloodState | null>(null)
  const busy = useRef(false)

  const start = useCallback<StartFlood>((color, from, then) => {
    const reduced = document.documentElement.dataset.motion === 'reduced'
    if (reduced || busy.current) {
      then()
      return
    }
    busy.current = true
    setFlood({
      color,
      x: from.left + from.width / 2,
      y: from.top + from.height / 2,
      phase: 'grow',
    })
    setTimeout(() => {
      then()
      setFlood((f) => (f ? { ...f, phase: 'fade' } : f))
      setTimeout(() => {
        setFlood(null)
        busy.current = false
      }, FADE_MS)
    }, GROW_MS)
  }, [])

  return (
    <FloodContext.Provider value={start}>
      {children}
      {flood ? (
        <div
          className={`${styles.flood} ${flood.phase === 'fade' ? styles.fade : ''}`}
          style={
            {
              background: flood.color,
              '--flood-x': `${flood.x}px`,
              '--flood-y': `${flood.y}px`,
            } as CSSProperties
          }
          aria-hidden="true"
        />
      ) : null}
    </FloodContext.Provider>
  )
}

export function useFlood(): StartFlood {
  const start = useContext(FloodContext)
  if (!start) throw new Error('FloodProvider is missing')
  return start
}

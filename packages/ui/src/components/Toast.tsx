import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import styles from './Toast.module.css'

interface ToastItem {
  id: number
  message: string
}

interface ToastApi {
  /** Shows a short, non-blocking message that disappears by itself. */
  show: (message: string) => void
}

const ToastContext = createContext<ToastApi | null>(null)

const VISIBLE_MS = 3600

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([])
  const nextId = useRef(1)

  const show = useCallback((message: string) => {
    const id = nextId.current++
    setItems((current) => [...current.slice(-2), { id, message }])
    setTimeout(() => setItems((current) => current.filter((t) => t.id !== id)), VISIBLE_MS)
  }, [])

  const api = useMemo(() => ({ show }), [show])

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className={styles.region} role="status" aria-live="polite">
        {items.map((t) => (
          <div key={t.id} className={styles.toast}>
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast(): ToastApi {
  const api = useContext(ToastContext)
  if (!api) throw new Error('useToast must be used inside <ToastProvider>')
  return api
}

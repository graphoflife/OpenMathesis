import { lazy, Suspense } from 'react'

/** The sample collection screen loads in its own chunk: few devices ever open it. */
const InkSamplesScreen = lazy(() =>
  import('./InkSamplesScreen.tsx').then((m) => ({ default: m.InkSamplesScreen })),
)

export function InkSamplesRoute() {
  return (
    <Suspense fallback={null}>
      <InkSamplesScreen />
    </Suspense>
  )
}

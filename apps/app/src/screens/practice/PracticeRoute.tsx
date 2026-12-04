import { lazy, Suspense } from 'react'

/** The practice screen with KaTeX and the widgets lives in its own chunk. */
const PracticeScreen = lazy(() =>
  import('./PracticeScreen.tsx').then((m) => ({ default: m.PracticeScreen })),
)

export function PracticeRoute({ skill }: { skill: string }) {
  return (
    <Suspense fallback={null}>
      <PracticeScreen skill={skill} />
    </Suspense>
  )
}

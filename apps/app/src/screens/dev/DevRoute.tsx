import { lazy, Suspense } from 'react'

/** Developer galleries (#/dev/…) load in their own chunk, so KaTeX and the widgets stay out of the shell. */
const SceneGallery = lazy(() =>
  import('./SceneGallery.tsx').then((m) => ({ default: m.SceneGallery })),
)
const InputGallery = lazy(() =>
  import('./InputGallery.tsx').then((m) => ({ default: m.InputGallery })),
)

export function DevRoute({ page }: { page: 'scenes' | 'inputs' }) {
  return (
    <Suspense fallback={null}>{page === 'scenes' ? <SceneGallery /> : <InputGallery />}</Suspense>
  )
}

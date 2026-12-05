import { lazy, Suspense } from 'react'

/** The Rechenblatt screens, with KaTeX for the results, load in their own chunk. */
const SheetListScreen = lazy(() =>
  import('./RechenblattScreens.tsx').then((m) => ({ default: m.SheetListScreen })),
)
const SheetScreen = lazy(() =>
  import('./RechenblattScreens.tsx').then((m) => ({ default: m.SheetScreen })),
)

export function SheetListRoute() {
  return (
    <Suspense fallback={null}>
      <SheetListScreen />
    </Suspense>
  )
}

export function SheetRoute({ id }: { id: string }) {
  return (
    <Suspense fallback={null}>
      <SheetScreen id={id} />
    </Suspense>
  )
}

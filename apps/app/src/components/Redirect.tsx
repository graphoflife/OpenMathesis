import { useEffect } from 'react'
import { navigate, type Route } from '../router.ts'

/** Replaces the current route after rendering (e.g. for an unknown subject id). */
export function Redirect({ route }: { route: Route }) {
  useEffect(() => navigate(route, { replace: true }), [route])
  return null
}

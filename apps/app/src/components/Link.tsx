import type { AnchorHTMLAttributes, MouseEvent } from 'react'
import { navigate, routeToHash, type Route } from '../router.ts'

/**
 * A real link to a route (it can be opened in a new tab and read as a link),
 * that navigates inside the app on a plain click, so "Back" returns here.
 */
export function Link({
  route,
  onClick,
  ...rest
}: { route: Route } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) {
  const open = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(route)
  }
  return <a href={routeToHash(route)} onClick={open} {...rest} />
}

import { describe, expect, it } from 'vitest'
import { parseRoute, routeToHash, type Route } from './router.ts'

describe('router', () => {
  it.each<Route>([
    { name: 'home' },
    { name: 'subject', id: 'math' },
    { name: 'practice', skill: 'frac.add.unlike' },
    { name: 'settings' },
    { name: 'profiles' },
    { name: 'newProfile' },
    { name: 'devScenes' },
    { name: 'devInputs' },
  ])('round-trips %j', (route) => {
    expect(parseRoute(routeToHash(route))).toEqual(route)
  })

  it('treats unknown or empty hashes as home', () => {
    expect(parseRoute('')).toEqual({ name: 'home' })
    expect(parseRoute('#/nowhere')).toEqual({ name: 'home' })
    expect(parseRoute('#/subject/')).toEqual({ name: 'home' })
  })
})

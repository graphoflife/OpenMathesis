import { describe, expect, it } from 'vitest'
import { parseRoute, routeToHash, type Route } from './router.ts'

describe('router', () => {
  it.each<Route>([
    { name: 'home' },
    { name: 'subject', id: 'math' },
    { name: 'learn', subject: 'math', mode: 'timed' },
    { name: 'learn', subject: 'math', mode: 'rounds' },
    { name: 'learn', subject: 'math', mode: 'endless' },
    { name: 'practice', skill: 'frac.add.unlike' },
    { name: 'topic', id: 'frac.add-sub' },
    { name: 'practiceTopic', topic: 'frac.add-sub' },
    { name: 'summary', topic: 'frac.add-sub' },
    { name: 'uses', subject: 'math' },
    { name: 'uses', subject: 'math', field: 'food' },
    { name: 'map', subject: 'math' },
    { name: 'howILearn' },
    { name: 'rechenblatt' },
    { name: 'sheet', id: '0a1b2c3d4e5f' },
    { name: 'sheet', id: 'scratch-0a1b2c3d4e5f' },
    { name: 'settings' },
    { name: 'inkSamples' },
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
    expect(parseRoute('#/topic/')).toEqual({ name: 'home' })
    expect(parseRoute('#/map')).toEqual({ name: 'home' })
    expect(parseRoute('#/rechenblatt/')).toEqual({ name: 'rechenblatt' })
    expect(parseRoute('#/learn/math/sometimes')).toEqual({
      name: 'learn',
      subject: 'math',
      mode: 'timed',
    })
  })
})

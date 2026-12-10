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
    { name: 'cards', topic: 'nmg.farm-animals' },
    { name: 'uses', subject: 'math' },
    { name: 'uses', subject: 'math', field: 'food' },
    { name: 'map', subject: 'math' },
    { name: 'words', subject: 'nl' },
    { name: 'reviewWords', subject: 'nl' },
    { name: 'howILearn' },
    { name: 'rechenblatt' },
    { name: 'sheet', id: '0a1b2c3d4e5f' },
    { name: 'sheet', id: 'scratch-0a1b2c3d4e5f' },
    { name: 'settings' },
    { name: 'privacy' },
    { name: 'themes' },
    { name: 'avatar' },
    { name: 'board' },
    { name: 'inkSamples' },
    { name: 'profiles' },
    { name: 'newProfile' },
    { name: 'devScenes' },
    { name: 'devInputs' },
    { name: 'export' },
    { name: 'teacherCode' },
    {
      name: 'lesson',
      mode: 'timed',
      amount: 20,
      exportAtEnd: true,
      topics: ['frac.add-sub', 'num.order'],
    },
    { name: 'lesson', mode: 'endless', amount: 0, exportAtEnd: false, topics: [] },
    { name: 'playlists' },
    { name: 'playlist', id: 'p1' },
    { name: 'playPlaylist', id: 'p1' },
    { name: 'classCodes', classId: 'c1', tab: 'goals' },
    { name: 'classes' },
    { name: 'exam' },
    { name: 'class', id: 'c1' },
    { name: 'class', id: 'c1', view: 'needs' },
    { name: 'class', id: 'c1', view: 'groups' },
    { name: 'scan', classId: 'c1' },
    { name: 'classStudent', classId: 'c1', student: '0a1b2c3d4e5f' },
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
      mode: 'endless',
    })
  })
})

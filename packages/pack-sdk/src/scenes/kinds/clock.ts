import { whole } from '../check.ts'
import type { ClockScene } from '../types.ts'
import type { SceneKind } from './kind.ts'

export const clock: SceneKind<ClockScene> = {
  check(scene, add) {
    add(whole(scene.hours, 0, 23, 'hours'))
    add(whole(scene.minutes, 0, 59, 'minutes'))
    add(whole(scene.seconds, 0, 59, 'seconds'))
  },
  concealed(scene, { w }) {
    return w.clock[scene.digital ? 1 : 0]
  },
  describe(scene, { w }) {
    const title = w.clock[scene.digital ? 1 : 0]
    const h = scene.digital ? scene.hours : scene.hours % 12 || 12
    const mm = String(scene.minutes).padStart(2, '0')
    return w.clockText(title, w.time(h, mm, scene.seconds))
  },
}

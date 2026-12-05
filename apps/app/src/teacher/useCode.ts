import { useEffect, useState } from 'react'
import type { TeacherCode } from '@openmathesis/engine'
import { makeCode, type CodeContext } from './codes.ts'

/** Shows `code` once it is made (signing is asynchronous). */
export function useCode(code: TeacherCode, ctx: CodeContext): string | undefined {
  const [made, setMade] = useState<{ key: string; text: string } | undefined>()
  // The code is compared by its content.
  const key = JSON.stringify(code, (_, v: unknown) => (v instanceof Uint8Array ? Array.from(v) : v))
  useEffect(() => {
    let cancelled = false
    void makeCode(code, ctx.key).then((text) => {
      if (!cancelled) setMade({ key, text })
    })
    return () => {
      cancelled = true
    }
  }, [key, ctx.key])
  return made?.key === key ? made.text : undefined
}

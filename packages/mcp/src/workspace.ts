/** What the tools share: the working folder, jobs in a worker, and the shape of a reply. */
import { relative, resolve } from 'node:path'
import { Worker } from 'node:worker_threads'
import type { JobResult } from './jobs.ts'

/** Runs a job of jobs.ts in a fresh worker thread (see there). */
export function runJob(job: string, args: Record<string, unknown>) {
  return new Promise<ReturnType<typeof text>>((done) => {
    const worker = new Worker(new URL('./worker.ts', import.meta.url), {
      workerData: { job, args },
    })
    worker.once('message', (r: JobResult) => done(r.isError ? fail(r.text) : text(r.text)))
    worker.once('error', (e: Error) => done(fail(e.message)))
    worker.once('exit', (code) => {
      if (code !== 0) done(fail(`the job stopped (exit code ${code})`))
    })
  })
}

export const text = (t: string) => ({ content: [{ type: 'text' as const, text: t }] })
export const fail = (t: string) => ({
  content: [{ type: 'text' as const, text: t }],
  isError: true,
})

/** A tool's errors become its reply. */
export const guard =
  <A>(f: (args: A) => Promise<ReturnType<typeof text>> | ReturnType<typeof text>) =>
  async (args: A) => {
    try {
      return await f(args)
    } catch (e) {
      return fail(e instanceof Error ? e.message : String(e))
    }
  }

/** The folder the agent works in: every path is resolved inside it. */
export interface Workspace {
  readonly root: string
  readonly inRoot: (path: string) => string
}

export function createWorkspace(folder: string): Workspace {
  const root = resolve(folder)
  const inRoot = (path: string): string => {
    const full = resolve(root, path)
    const rel = relative(root, full)
    if (rel.startsWith('..') || resolve(root, rel) !== full)
      throw new Error(`${path} is outside the working folder ${root}`)
    return full
  }
  return { root, inRoot }
}

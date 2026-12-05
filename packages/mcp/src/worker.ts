/** Runs one job of `jobs.ts` in a fresh thread and posts its result. */
import { parentPort, workerData } from 'node:worker_threads'
import { JOBS, type JobResult } from './jobs.ts'

const { job, args } = workerData as { job: string; args: Parameters<(typeof JOBS)[string]>[0] }
const run = JOBS[job]
const post = (r: JobResult) => parentPort?.postMessage(r)
if (!run) post({ text: `unknown job ${job}`, isError: true })
else
  run(args).then(post, (e: unknown) =>
    post({ text: e instanceof Error ? e.message : String(e), isError: true }),
  )

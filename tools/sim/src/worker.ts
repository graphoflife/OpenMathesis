/** One experiment in a worker thread (cli.ts). */
import { parentPort, workerData } from 'node:worker_threads'
import { runExperiment, type ExperimentName } from './targets.ts'

const { name, scale, salt } = workerData as { name: ExperimentName; scale: number; salt: string }
const started = performance.now()
parentPort!.postMessage({
  results: runExperiment(name, scale, salt),
  seconds: (performance.now() - started) / 1000,
})

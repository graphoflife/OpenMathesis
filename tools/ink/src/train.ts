/**
 * Data-parallel training with worker threads: the parameters sit in shared
 * memory; each step every worker computes the gradient of its share of the
 * batch, the main thread averages them and takes an AdamW step with a cosine
 * learning-rate schedule. Deterministic for a seed and worker count.
 */
import { availableParallelism } from 'node:os'
import { Worker } from 'node:worker_threads'
import { createRng } from '@openmathesis/core'
import { adamStep, initParams, newAdam, slicesOf, type Arch } from './net.ts'

export interface TrainOptions {
  readonly arch: Arch
  readonly steps: number
  readonly batch: number
  readonly lr: number
  readonly seed: string
  readonly samples: readonly string[]
  readonly realShare: number
  readonly workers?: number
  readonly log?: (line: string) => void
}

export async function train(options: TrainOptions): Promise<Float32Array> {
  const { arch, steps, batch } = options
  const total = slicesOf(arch).total
  const count = Math.max(1, Math.min(options.workers ?? availableParallelism(), batch))
  const paramsBuffer = new SharedArrayBuffer(total * 4)
  const params = new Float32Array(paramsBuffer)
  params.set(initParams(arch, createRng(`init\u001f${options.seed}`)))
  const gradBuffers = Array.from({ length: count }, () => new SharedArrayBuffer(total * 4))
  const workers = gradBuffers.map(
    (grads, id) =>
      new Worker(new URL('./worker.ts', import.meta.url), {
        workerData: {
          arch,
          params: paramsBuffer,
          grads,
          id,
          seed: options.seed,
          samples: [...options.samples],
          realShare: options.realShare,
        },
      }),
  )
  // A worker that fails rejects the step that is waiting for it.
  let failed: ((error: unknown) => void) | undefined
  for (const worker of workers) worker.on('error', (error) => failed?.(error))
  const adam = newAdam(total)
  const mean = new Float32Array(total)
  const share = (id: number) => Math.floor(batch / count) + (id < batch % count ? 1 : 0)
  let lossSum = 0
  let rightSum = 0
  let seen = 0
  const started = performance.now()
  try {
    for (let step = 0; step < steps; step++) {
      const results = await new Promise<{ loss: number; correct: number }[]>((resolve, reject) => {
        failed = reject
        Promise.all(
          workers.map(
            (worker, id) =>
              new Promise<{ loss: number; correct: number }>((done) => {
                worker.once('message', done)
                worker.postMessage({ step, count: share(id) })
              }),
          ),
        ).then(resolve, reject)
      })
      mean.fill(0)
      for (const buffer of gradBuffers) {
        const g = new Float32Array(buffer)
        for (let i = 0; i < total; i++) mean[i] += g[i]
      }
      for (let i = 0; i < total; i++) mean[i] /= batch
      const warm = Math.min(1, (step + 1) / 100)
      const lr = options.lr * warm * 0.5 * (1 + Math.cos((Math.PI * step) / steps))
      adamStep(adam, params, mean, lr)
      for (const r of results) {
        lossSum += r.loss
        rightSum += r.correct
      }
      seen += batch
      if ((step + 1) % 100 === 0 || step === steps - 1) {
        const secs = (performance.now() - started) / 1000
        options.log?.(
          `step ${step + 1}/${steps}  loss ${(lossSum / seen).toFixed(3)}  train acc ${((100 * rightSum) / seen).toFixed(1)} %  lr ${lr.toExponential(1)}  ${secs.toFixed(0)} s`,
        )
        lossSum = 0
        rightSum = 0
        seen = 0
      }
    }
  } finally {
    await Promise.all(workers.map((w) => w.terminate()))
  }
  return Float32Array.from(params)
}

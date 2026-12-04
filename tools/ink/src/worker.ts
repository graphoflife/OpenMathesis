/**
 * A training worker: on each message it builds its share of the batch,
 * runs forward and backward with the shared parameters and writes the summed
 * gradient into its own shared buffer.
 */
import { parentPort, workerData } from 'node:worker_threads'
import { augment, exampleRng, labelledSymbols, loadSampleFiles, syntheticExample } from './data.ts'
import { backward, forwardTrain, type Arch } from './net.ts'

interface Init {
  arch: Arch
  params: SharedArrayBuffer
  grads: SharedArrayBuffer
  id: number
  seed: string
  samples: string[]
  realShare: number
}

const init = workerData as Init
const params = new Float32Array(init.params)
const grads = new Float32Array(init.grads)
const real = labelledSymbols(loadSampleFiles(init.samples))

parentPort?.on('message', (msg: { step: number; count: number }) => {
  grads.fill(0)
  const rng = exampleRng(init.seed, msg.step, init.id)
  let loss = 0
  let correct = 0
  for (let n = 0; n < msg.count; n++) {
    const example =
      real.length > 0 && rng.chance(init.realShare)
        ? augment(rng.pick(real), rng)
        : syntheticExample(rng)
    const cache = forwardTrain(init.arch, params, example.image, example.feats)
    const out = backward(init.arch, params, cache, example.label, grads)
    loss += out.loss
    if (out.correct) correct++
  }
  parentPort?.postMessage({ loss, correct })
})

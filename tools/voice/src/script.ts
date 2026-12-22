/** `node tools/voice/src/script.ts <out.json>`: writes what to record for the Dutch pack. */
import { writeFileSync } from 'node:fs'
import { nlPack } from '@openmathesis/pack-nl-de'
import { JOINS, packPhrases, recordingScript } from './phrases.ts'

const out = process.argv[2]
if (!out) throw new Error('usage: script.ts <out.json>')
const { lang, phrases } = packPhrases(nlPack)
const script = recordingScript(phrases)
writeFileSync(out, JSON.stringify({ lang, joins: JOINS, clips: [...script] }))
console.log(`${script.size} clips from ${phrases.length} phrases`)

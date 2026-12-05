# Export codec and QR codes

Contract between a student's device and the teacher's device (PLAN.md 10.1). Code:
`packages/engine/src/codec/`. Tests: `codec.test.ts` (unit) and `tools/sim/src/classroom.test.ts` (a
simulated class on the full curriculum). Version 1.

## Frame

Every code is one line of text, drawn as one QR code:

```
OM1:<kind><Base45 of (payload ‖ CRC-16)>
```

| Part | Rule |
|---|---|
| Prefix | `OM1:`. Anything else is refused (`prefix`). |
| Kind | `E` export (student → teacher), `S` class session, `C` class, `G` goals, `P` playlist. Themes are too large and travel as files. A scanner names the kinds it accepts; another kind is refused (`kind`). |
| Base45 | RFC 9285. Its alphabet is the QR alphanumeric set, so the QR code uses alphanumeric mode and `BarcodeDetector`, which returns strings, gives the bytes back unchanged. Invalid characters or groups: `base45`. |
| CRC | CRC-16/CCITT-FALSE over the payload, big-endian, after it. A mismatch means a misread or a changed code (`crc`). |
| Length | At most **419 characters**: the alphanumeric capacity of QR version 12 with error correction M (measured with `uqr` in the tests). That leaves 274 payload bytes. Longer: `length`. |
| QR | Error correction M, version as small as fits, never above 12. |

Parsing is strict and nothing in a code is executed, opened or followed: no URLs, no markup. A line
break at either end is removed (codes pasted or read from a file); spaces inside are part of Base45.

Errors are `CodecError` with a reason: `prefix`, `kind`, `length`, `base45`, `crc`, `version`, `format`,
`signature`. The app turns each into a calm message; a refused code never changes anything.

## Shared index

Both devices run the same app, so the payload names topics and skills by position. `codecIndex(curriculum)`
lists the areas (with topics), the topics in curriculum order with their area and years, and the skills
in curriculum order. Its hash (FNV-1a, 32 bits, over ids and topic years) travels in the code. When the
teacher's app has a different curriculum (another version), the header and activity are still read, and
the topic part is skipped: the dashboard says the student's app has another version.

## Export (kind E)

Bits are written most significant first; the last byte is padded with zeros. In order:

| Field | Bits | Meaning |
|---|---|---|
| version | 4 | 1 |
| profile id | 48 | the profile's random id (12 hex digits) |
| name length | 4 | 0–12 |
| name | 8 each | UTF-8, cut at a whole character to 12 bytes |
| day | 16 | export day (days since 1970-01-01, local) |
| school year | 4 | 1–15; 0 for a profile without a school year |
| challenge | 2 | gentle, balanced, bold |
| locale | 3 | index in de-CH, fr-CH, it-CH, en, rm |
| active days | 14 | bit i: practice on day − i |
| minutes | 8 | minutes in the last 7 days ÷ 5 (at most 1275) |
| problems | 8 | problems in the last 7 days ÷ 5 |
| hint, solution, guess rates | 3 each | rolling rate in buckets of 5 % (7: 35 % or more) |
| curriculum hash | 32 | see above; when it differs, the rest is not read |
| frontier per area | 6 each | area ability G × 4 (quarter school years, 0.25–15.75); 0: no estimate yet |
| topics of the band | 6 each | level (3: not started … mastered), inferred (1), help (2) |
| attention count | 4 | 0–12 |
| attention items | w + 2 + 16 | skill index (w = bits for the number of skills), reason, misconception hash |

**Band.** Topics are sent only from two school years below the student's frontier in their area to one
above (`years[1] ≥ f − 2` and `years[0] ≤ f + 1`, f the quantized frontier, or the school year when the
area has no estimate). The band is computed from fields of the code, so the teacher's device finds the
same topics without a list. Topics below the band count as known, above it as not started.

**Help.** 0 no practice yet; otherwise (hints + solutions) ÷ problems: 1 under 10 %, 2 under 30 %, 3 more.

**Attention.** Up to 12 skills, most urgent first, then in curriculum order. Reasons: `parked` (parked
after repeated misses and not mastered), `stuck` (started or getting there, at least 12 problems, under
half right at the first try), `shaky` (a mastered skill that failed its review), `misconception` (one
misconception tag seen 3 times or more, skill not mastered). The misconception field is `hash16` of the
skill's most frequent tag (seen at least twice), 0 for none; the teacher's device names it by hashing the
tags it knows. Per-skill detail stays on the student's device.

`buildExport` already quantizes everything, so `decodeExport(encodeExport(x)) = x` for every built export
(tested with property tests and with a simulated class).

**Size.** A simulated class of 25 students of years 1–9 after 12 sessions each (number strand, 34
topics, 127 skills): 52–89 characters, QR version 3–4. The worst case (12-byte name, 21 topics, 12
attention items) is about 80 bytes; the 274-byte limit leaves room for all strands of years 1–9.

## Teacher codes (kinds S, C, G, P)

Specified with their implementation in phase 5 (next steps): class, class session with short code, goals,
playlists, the Ed25519 signature and the check animal.

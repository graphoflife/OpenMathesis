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
| Kind | `E` export (student → teacher), `S` class session, `C` class, `G` goals, `P` playlist, `R` rules for one student. Themes are too large and travel as files. A scanner names the kinds it accepts; another kind is refused (`kind`). |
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
| version | 4 | 2 (version 1 had no skip rate; a version-1 code is `CodecError('version')`) |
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
| hint, solution, guess, skip rates | 3 each | rolling rate in buckets of 5 % (7: 35 % or more); skip since version 2 |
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

## Teacher codes (kinds C, S, G, P, R)

Code: `packages/engine/src/codec/teacher.ts` (one schema per kind, fields from `schema.ts`); signing in `apps/app/src/learning/signing.ts`; reading on
the student's device in `apps/app/src/learning/teacherCode.ts`.

Every teacher code uses the frame above (`OM1:` + kind letter + Base45 of payload and CRC-16) and stays
within 419 characters (QR version 12, ECC M), the size a projector shows to the back row. The payload is
a bit stream:

| Field | Bits | Notes |
|---|---|---|
| version | 4 | `1` |
| signed | 1 | a 64-byte signature follows the byte-padded body |
| class id | 32 | random per class, made on the teacher's device the first time a code is shown |
| index hash | 32 | the shared index (curriculum); another value is `CodecError('version')` |
| body | | per kind, below |
| signature | 512 | Ed25519 over `teacherMessage` = kind letter + payload without the signature |

Topic and skill references are indices into the shared index (width from the index size), as in the
export.

**C, class.** Label (4-bit length + up to 15 UTF-8 bytes), school year (4 bits, 0 for none), key flag +
32-byte raw Ed25519 public key, starting points: count (4 bits), then area index + start in quarter
years (6 bits, 0.25–15.75). The student's device keeps label, year, key and starting points as
`Profile.classLink`; the starting point is the calibration prior for that area (sd 1 year instead of
1.5, [engine spec](engine.md)).

**S, class session.** Mode (2 bits), amount (6 bits: minutes 5–45, problems 1–63, 0 for endless),
export at the end (1 bit), focus topics: count (4 bits, up to 15) + topic indices.

**G, goals.** Count (3 bits, up to 7), per goal: due day (16 bits, days since 1970-01-01), topics (4-bit
count + indices), skill flag + skills (5-bit count, up to 31). The student's device adds them as goals
with `source: 'teacher'` and the id `teacher.<class>.<topics>.<due>`, so scanning twice adds nothing.

**P, playlist.** Name (as the label), seed flag + seed (32 bits), entries: count (5 bits, up to 31), per
entry: skill flag, topic or skill index, difficulty (2 bits: easy, medium, hard), count (5 bits, 1–31).

**R, rules for one student.** The student's profile id (48 bits, the same 12 hex digits as in the
export) and the skip limit (2 bits: 0 free, 1 somewhat limited, 2 strictly limited, 3 not possible;
[engine spec](engine.md), "Skipping"). The teacher makes it on the student's page from the profile id
of the last export; only that profile accepts it (another one: "otherStudent"). It is always signed
when the class has a key and needs the class link like S, G and P.

### Short session code

For a device without a camera a session also has an eight-character code `XXXX-XXXX` in Crockford
Base32 (no I, L, O, U; on input `O` reads as `0`, `I` and `L` as `1`, case and dashes do not matter).
40 bits: mode (2), amount (6), export at the end (1), three topic slots (index + 1, 0 for none) and the
rest a check from FNV-1a over the data and the index hash. A typo or another app version fails the
check. No class id and no signature: sessions only start practice. With more than three topics there
is no short code.

### Signatures and what a student's device accepts

The teacher's device makes one Ed25519 key pair (WebCrypto) the first time it shows a code and keeps it
as raw bytes in its device record. Every code is signed when the browser supports Ed25519; otherwise the
codes are unsigned and the class code carries no key.

| Code | Student device without a class | With a class (key in the class link) |
|---|---|---|
| C | read; a signed one must verify with the key it carries | read; the student confirms the change of class |
| S, G, P of the same class | read | signature required and checked |
| S, G, P of another class | read | refused ("another class") |
| R | refused ("another class": it needs the class) | as S, G, P, and only for the profile it names ("otherStudent") |
| short code | read | read (it only starts practice) |

An export code under the student's reader gets a hint to show it to the teacher instead.

### Check animal

`checkAnimal(key)` draws species (8), body colour (8), accent colour (≠ body), pattern (4) and accessory
(5) from FNV-1a of a key: 7 168 animals. The key of a playlist is its entries alone
(`playlistAnimalKey`), so a playlist rebuilt by hand from the board shows the same animal as the board;
the key of every other code is the hex of its signed message without the signature (`codeAnimalKey`).
The teacher's screen and every student screen that read the same code show the same animal; a wrong or
prank code shows another one. Colours are the `--animal-*` tokens in `packages/ui/src/styles/animals.css`.

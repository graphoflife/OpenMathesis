---
topic: nl.numbers
title: Numbers
title_de: Zahlen
area: NL.W
years: [3, 4]
lp21: []
skills: [nl.numbers.to20, nl.numbers.to1000]
status: draft
---

## 1. The language

Netherlands Dutch, CEFR A1, for a German speaker.
The number words are close to German; the system is the same (units before tens, as in *einundzwanzig*).

**0–20:**

| 0 nul | 1 een/één | 2 twee | 3 drie | 4 vier | 5 vijf | 6 zes | 7 zeven | 8 acht | 9 negen | 10 tien |
|---|---|---|---|---|---|---|---|---|---|---|
| null | eins | zwei | drei | vier | fünf | sechs | sieben | acht | neun | zehn |

| 11 elf | 12 twaalf | 13 dertien | 14 veertien | 15 vijftien | 16 zestien | 17 zeventien | 18 achttien | 19 negentien | 20 twintig |
|---|---|---|---|---|---|---|---|---|---|
| elf | zwölf | dreizehn | vierzehn | fünfzehn | sechzehn | siebzehn | achtzehn | neunzehn | zwanzig |

Spelling traps: *veertien* and *veertig* (not *viertien*: the stem is *veer-*); *dertien* and *dertig*
(not *drietien*); *achttien* with two *t* (*acht* + *tien*); *negentien/negentig* (*g*, not *n*); *tachtig*
(80, with *t*). **één vs een**: the number is written *één* when it could be confused with the article:
*Ik heb één broer* (not two) against *Ik heb een broer*. Counting alone: *een, twee, drie* is fine *(check)*.

**Tens:** twintig (20) · dertig (30) · veertig (40) · vijftig (50) · zestig (60) · zeventig (70) ·
tachtig (80) · negentig (90). German for comparison: zwanzig, dreissig, vierzig, fünfzig, sechzig, siebzig,
achtzig, neunzig.

**21–99:** unit + *en* + tens, in one word, as in German: *eenentwintig* (einundzwanzig),
*vijfendertig*, *negenennegentig*. After *twee* and *drie* the linking *-en-* gets a diaeresis so that the
vowels are not read together: *tweeëntwintig*, *drieëntwintig*, *tweeëndertig*, *drieënveertig*. After
other units no diaeresis: *vierentwintig, zesentwintig, zevenentachtig*. Missing diaeresis is accepted
with a note (docs/architecture/dutch.md section 4).

**100–1000:** *honderd* (100), *honderdeen* (101), *honderdtien* (110), *honderdvijfentwintig* (125),
*tweehonderd* (200), *driehonderd*, ..., *negenhonderdnegenennegentig* (999), *duizend* (1000). Hundreds and
tens are written together without spaces and without *en* between hundred and the rest: *honderdvijftig*,
not *honderd en vijftig* (the spoken form with *en* exists but is not used in writing).

German *hundert/tausend* ↔ *honderd/duizend*. *Duizend* is not *eenduizend*.

Numbers in daily use: prices (*€ 2,50* = *twee euro vijftig*), ages (*ik ben dertig jaar*, or *ik ben
dertig*), house numbers, telephone numbers read digit by digit (*nul zes, twaalf, drie...*) *(check)*.

## 2. Place in the curriculum

Skills: `nl.numbers.to20` (year 3.2, no prerequisites), `nl.numbers.to1000` (3.8, needs `to20`).
Needed by: time (`nl.time.clock`), prices in the shop topics, ages, dates (*5 mei*), the years of the perfect
topic. Ordinals (*eerste, tweede, derde*) are not in this topic *(check: only in the date item)*. All basic.

## 3. How understanding develops

1. **Recognise** the number words 0–10, then 11–20, hear and see them with the digit.
2. **Produce** them: digit → word (typed), word → digit; first the cognates (*vier, vijf, zes, zeven,
   acht*), then the spelling traps (*twaalf, dertien, veertien, achttien, negentien, twintig*).
3. **Tens** and the unit-and-tens rule (*eenentwintig*, with *en* and the diaeresis).
4. **Hundreds** and mixed numbers up to 1000.
5. Fluent: use numbers in prices, ages and times.

## 4. Models and representations

- **Digit ↔ word** pairs; the German word beside the Dutch one.
- **Number line** or **tens-and-units table** for 21–99: the tens column (*twintig ... negentig*) and the
  *-en-* in the middle (*vijf-en-dertig*).
- **Typed answer** (`text`); **choice** with digits as options ("Wat is *negenentwintig*?" → 29, 92, 19, 90).
  Listening items later (speech only, `needs: { voice }`).
- Pictures: none; the number is the content. (The picture set has no numeral pictures; keycap emoji are not
  needed.)

## 5. Strategies and procedures

- **0–20** by sound bridge: *vier, vijf, zes, zeven, acht* ≈ vier, fünf, sechs, sieben, acht (with the *ij* in *vijf*).
  Different: *twee, drie, negen, tien, twaalf, dertien*.
- **Tens:** *-tig* ≈ *-zig/-ßig*; learn *dertig, veertig, tachtig* (the three irregular stems) in a set.
- **21–99:** say the unit, then *en*, then the tens, as in German: *vijf-en-twintig*. Spell it as one
  word; use *ë* after *twee/drie*.
- **Hundreds:** *tweehonderd + vijfenzestig* = *tweehonderdvijfenzestig*; never an *en* after *honderd*.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `nl.numbers.to20.stem-vier` | *viertien* for *veertien* | German *vierzehn* | The stem is *veer-* |
| `nl.numbers.to20.stem-drie` | *drietien* for *dertien* | *drie* + *tien* | irregular *der-* |
| `nl.numbers.to20.single-t` | *achtien* for *achttien* | Heard one *t* | *acht* + *tien* |
| `nl.numbers.to20.german-form` | *zehn* for *tien*; *zwölf* for *twaalf* | Typed the German word | related, but different |
| `nl.numbers.to20.neighbour` | *vijf* for *zes* | Mixed up the sound | choose again; the digit in between |
| `nl.numbers.to1000.stem-tens` | *viertig* for *veertig*; *drietig* for *dertig*; *achtig* for *tachtig* | stem of the unit + *-tig* | irregular stems *veer-, der-, tach-* |
| `nl.numbers.to1000.order-reversed` | *twintigeen* for *eenentwintig* | Tens first as in English | units first: *een-en-twintig* |
| `nl.numbers.to1000.missing-en` | *eentwintig* for *eenentwintig* | Forgot the *en* | unit + *en* + tens |
| `nl.numbers.to1000.split-word` | *een en twintig* | Written in parts | one word |
| `nl.numbers.to1000.hundred-and` | *honderd en vijftig* for *honderdvijftig* | Wrote the spoken *en* | no *en* after *honderd* |
| `nl.numbers.to1000.eenduizend` | *eenduizend* for *duizend* | *een* + tausend | *duizend* alone |
| `nl.numbers.to1000.digit-swap` | *53* chosen for *vijfendertig* (35) | Units and tens read in the wrong order | units come first in the word but are the last digit |

Rules (computed from the item's number *n*):

- `stem-vier`: for 14 and 40: *viertien*, *viertig*; `stem-drie`: for 13 and 30: *drietien*, *drietig*;
  `single-t`: for 18: *achtien*; for 80: *achtig* belongs to `stem-tens`.
- `german-form`: the German number word (*Word.german*, lowercase).
- `neighbour` (choice distractor): the word of *n − 1* or *n + 1*.
- `stem-tens`: tens word with the unit stem: 40 *viertig*, 30 *drietig*, 80 *achtig*.
- `order-reversed`: tens + unit without *en* (*twintigeen*); `missing-en`: unit + tens without *en*;
  `split-word`: unit + space + *en* + space + tens; `hundred-and`: *honderd en* + the rest;
  `eenduizend` only for 1000.
- `digit-swap` (choice): the number with its two last digits swapped (*53* → *35*).

Typo: one letter off in a word of five letters or more is not a tag.

### Word list (digit, word, German)

0 nul (null) · 1 een/één (eins) · 2 twee (zwei) · 3 drie (drei) · 4 vier · 5 vijf (fünf) · 6 zes
(sechs) · 7 zeven (sieben) · 8 acht · 9 negen (neun) · 10 tien (zehn) · 11 elf · 12 twaalf (zwölf) ·
13 dertien · 14 veertien · 15 vijftien · 16 zestien · 17 zeventien · 18 achttien · 19 negentien · 20
twintig · 21 eenentwintig · 22 tweeëntwintig · 23 drieëntwintig · 24 vierentwintig · 25 vijfentwintig
· 26 zesentwintig · 27 zevenentwintig · 28 achtentwintig · 29 negenentwintig · 30 dertig · 31 eenendertig
· 32 tweeëndertig · 40 veertig · 42 tweeënveertig · 50 vijftig · 53 drieënvijftig · 60 zestig · 64
vierenzestig · 70 zeventig · 75 vijfenzeventig · 80 tachtig · 87 zevenentachtig · 90 negentig · 99
negenennegentig · 100 honderd · 101 honderdeen · 110 honderdtien · 125 honderdvijfentwintig · 200
tweehonderd · 250 tweehonderdvijftig · 300 driehonderd · 365 driehonderdvijfenzestig · 999
negenhonderdnegenennegentig · 1000 duizend.

Generator sets: level 1 = 0–10; level 2 = 11–20; level 3 = tens up to 100; level 4 = 21–99; level 5 =
hundreds and up to 1000.

## 7. Good problems

- **to20** (`text` and `choice`): "Schreib die Zahl als Wort: 14" → *veertien*; "Welche Zahl ist
  *zeventien*?" with four digit options; level 1 shows the cognates, level 2 the hard ones; sets
  mixed at the end.
- **to1000** (`text`): "Schreib als Wort: 53" → *drieënvijftig* (also accepted without the diaeresis,
  with a note); "Welche Zahl ist *zevenentachtig*?" (choice: 87, 78, 70, 80). Level 5 adds the hundreds: *driehonderdvijfenzestig*.
- Use the numbers in context in word prompts: "Het kost twee euro vijftig." "Ik ben vierendertig jaar."
  *Euro*, not CHF, because the context is the Netherlands.
- Number types: 0–20 in all items, tens in round numbers, mixed 21–99 with a spelling trap in
  about half the items; the largest number is 999 and *duizend*.
- Avoid: ordinals, years (*negentienhonderd...*, *tweeduizend...*), fractions, decimals (comma:
  *twee komma vijf*) *(A2)*.
- Prices and times only after `nl.numbers.to20` is mastered.

## 8. Ways to explain it

- **German bridge:** "Die Zahlen sind verwandt: *vier, vijf, zes, zeven, acht* kennst du schon. Neu sind
  *twee, drie, negen, tien, twaalf*."
- **Unit first:** "*Eenentwintig* wie *einundzwanzig*: erst die Einer, dann *en*, dann die Zehner."
- **Three odd stems:** "*dertig, veertig, tachtig* sind unregelmässig: *dertig* (nicht *drietig*)."
- **One word:** "Zahlen schreibt man zusammen. *honderdvijftig*, ohne *en*."

## 9. Vocabulary

| EN | DE | NL |
|---|---|---|
| number | die Zahl | het getal |
| digit | die Ziffer | het cijfer |
| zero | null | nul |
| hundred | hundert | honderd |
| thousand | tausend | duizend |
| euro | der Euro | de euro |
| how many | wie viele | hoeveel |
| to count | zählen | tellen |

## 10. Open questions and sources

- Native review *(check, gate in PLAN.md phase 15)*.
- *één* with accent: the Woordenlijst recommends it when stress or confusion is possible; both
  *een* and *één* are accepted for the digit 1 *(check)*.
- *honderdeen* vs *honderdéén*: Woordenlijst spells *honderdeen* *(check)*.
- Telephone numbers (pairs vs single digits) vary *(check)*.
- Sources: own knowledge; Taalunie Woordenlijst (woordenlijst.org) for the spelling of numerals *(check)*.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| A1 | everyday | Paying at a Dutch market stall: *Dat is vier euro vijfentwintig.* | 2.50–25 euro | own |
| A1 | everyday | Giving your age, house number or telephone number. | 0–1000 | own |
| A1 | trade: Detailhandelsfachmann EFZ | Telling a Dutch customer the price and the change. | 0.50–150 euro | own *(check)* |

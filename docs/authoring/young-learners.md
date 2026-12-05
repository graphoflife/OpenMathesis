# Hints and feedback for school years 1–2

Children in years 1 and 2 are just learning to read. Many read word by word; some cannot read a
sentence alone yet. Everything the app says to them in a hint or a feedback must work for that reader.
The rules below are checked by `omp validate` for every skill with `year < 3`
(`packages/pack-cli/src/readability.ts`); a text that breaks them is a warning.

## Rules

1. **Short sentences.** At most 9 words per sentence. Math between dollars counts as one word.
2. **Short texts.** At most 16 words per hint or feedback, in all five languages. Two sentences are
   usually enough: one that says what to look at, one that says what to do.
3. **One idea per hint.** The first hint points to the picture or the tool; the next one does a step;
   the last one is almost the answer. Never two steps in one hint.
4. **Concrete words.** Name what the child sees and does: Plättchen, Finger, Zehnerreihe, Teller,
   Sprung, legen, zählen, wegnehmen, dazutun. No technical words: not Summand, Differenz,
   Umkehraufgabe, bündeln, Startzahl, Stellenwert, Zahlendreher. Use "Zehner" and "Einer" only from
   the topic where they are taught.
5. **Numbers from the problem.** "Lege 5 Plättchen hin." beats "Lege die erste Zahl hin."
6. **Do, don't explain why.** "Zähle die Sprünge." instead of "Beim Weiterzählen zählst du die
   Sprünge, nicht die Startzahl." A reason can follow in the worked solution.
7. **Kind and calm.** Never "falsch". Name what happened in the child's terms ("Du hast 7 und 10
   zusammengezählt."), then what to try.
8. **Same rules in every language.** French and Italian need more small words: make the sentence
   simpler rather than longer. Romansh follows the German.
9. **Read aloud.** Every text has a spoken form; keep it as short as the text. The speaker button is
   on every hint, so a child who cannot read can listen.

## Examples

| Too hard | Better |
|---|---|
| Beim Weiterzählen zählst du die Sprünge, nicht die Startzahl. | Zähle nur die Sprünge. Die 5 zählt nicht mit. |
| Du hast einen Zehner in 10 Einer getauscht: $54 = 40 + 14$. Dann bleiben nur noch 4 Zehner. | Du hast einen Zehner getauscht. Jetzt sind es nur noch 4 Zehner. |
| Denk an die Umkehraufgabe: Plus macht Minus rückgängig. | Rechne andersherum: $42 + 19$. |
| Lege die Plättchen abwechselnd auf die 2 Teller. | Verteile die Plättchen auf 2 Teller. |

## Checking

```bash
pnpm omp validate packs/math-ch --generator <generator id>
```

Warnings that start with "too long for young readers" list the first text per generator and language.

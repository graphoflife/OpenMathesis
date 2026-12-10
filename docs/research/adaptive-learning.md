<!-- Written by a research agent on 2026-12-10 for the codebase review; the plan that follows from it is PLAN.md phase 18. -->

# Adaptive placement, knowledge tracing, language sequencing and spaced repetition: research and recommendations for OpenMathesis

Research date 2026-12-10. Scope: the user's three wishes. (1) "Lernen" first finds where any learner
stands, at any age, from total beginner to advanced, and a beginner can say "I start from zero".
(2) Language learning may need to work differently from math: start at absolute zero, with theory
whenever something new appears. (3) Vocabulary: unknown words come back soon, known words come back
less and less, with a precise per-word state stored locally. This is not the only mode.

Constraints kept in mind: offline, no server, no cross-student data, no ML training, pure TypeScript
engine, injected clock and RNG.

---

## 1. Summary

- **The engine's core choices are well supported by the evidence and should stay.** These are
  Elo/IRT abilities with an uncertainty function, a per-learner learning gain (AFM), a Bayesian
  grid placement, and FSRS cards per fact. On small and moderate data, logistic/Elo-family models
  match or beat BKT and deep knowledge tracing (Gervet et al. 2020; Pelánek 2016, 2017). DKT only
  wins with large datasets. No BKT, DKT or HLR training is needed.
- **The gaps are about beginners, the first minutes, and the short term.** They are not about the
  model.
  1. **No "I start from zero" in the shipped code, and skipping places a beginner in the middle.**
     In a free area (Dutch, or a profile without a school year), "Überspringen und gleich loslegen"
     sets G to the prior: year 5, which is the end of A1 for Dutch. Every year-3/4 skill then counts
     as satisfied by the prior alone. A real beginner never meets greetings, sounds or pronouns,
     and never sees their lessons. *Fixed on 2026-12-10, after this research:* the start question
     ("Ich fange bei null an" / "Ich kann schon etwas", `startFromZero`), and a stopped level check
     places free areas at zero (`placeUnasked`). See section 3 for what it should also cover.
  2. **Missed words do not come back in the same session.** I checked this against the repository's
     own `facts.ts` (FSRS-6, `enableShortTerm: false`). Five minutes after a miss, a new card's
     predicted recall is 0.998. `pickFact` treats unseen cards as recall 0.85, so it prefers any new
     card over a word that was just missed. The missed word returns the next day at the earliest.
     This is the opposite of the user's wish (1) and of the successive-relearning evidence.
  3. **A word's first appearance is a test, not an introduction.** A total beginner guesses from
     three options. A lucky, fast guess is graded "Easy" (8-day interval) and marks the card as
     "collected" forever.
  4. **A deck/vocabulary skill can be "mastered" after about 4–7 answers, whatever the deck size.**
     The mastery rule is per skill, not per card coverage.
  5. **Each area is calibrated separately, without a shared prior.** Dutch has 4 areas, so it gets
     4 placements of up to 15 items each, at the start of 4 sessions.
- **Ranked top five** (details in section 5):
  1. A start question ("bei null anfangen" / "Niveau finden"), and fixed skip semantics in free areas (S).
  2. A within-session relearning queue for missed and new words (M).
  3. Introduce a word before testing it, and grade by strength of evidence (S–M).
  4. A new-word budget per session, useful-first ordering, and deck mastery by coverage (S).
  5. One shared prior across a subject's areas, plus a quick check or test-out of skills that
     calibration only inferred (S/M).

---

## 2. What OpenMathesis does today (relevant parts, verified in code)

| Area | Current behaviour | Where |
|---|---|---|
| Entry to "Lernen" | `LearnScreen` calibrates the first uncalibrated area of the subject, then starts the endless session. Other areas are calibrated at the start of later sessions. | `apps/app/src/screens/practice/PracticeScreen.tsx` |
| Placement | Grid posterior over G from 0 to 12 years. Prior: school year (sd 1.5), or for free areas year 5 (sd 2.5). The first 2 items aim at P = 0.75, then 0.5. At most 12/15 items. Stops early at sd < 0.4 or after 3 misses at the lowest year. "Noch nicht gelernt" is enabled after 4 s. Propagation through the graph: success puts a floor of 0.8 under prerequisites; a miss puts a ceiling of 0.3 on dependents. | `packages/engine/src/calibration.ts`, `config.ts` |
| Skip | "Überspringen" / "Gleich loslegen" runs `finishCalibration` on the answers so far plus the prior, for this area and every other area. | `CalibrationFlow.tsx` `skip()` |
| Satisfied skills | `satisfiedSet` and `learnCandidates` treat a skill whose *prior-only* pTop is ≥ 0.75 as known. Learn skips it, so its lesson is never shown. | `model.ts` l.257, `scheduler.ts` l.212 |
| Learner model | θ per skill, G per area, U(n) floored at 0.4 while learning, personal AFM gain, 4PL slip, guess and choice weights. | `model.ts`, `learner.ts` |
| Theory | The lesson is shown when a skill starts its first block (`practice === 0`), once per session. It is offered again after 3 misses. | `SessionScreen.tsx` `serve()` |
| Facts and words | One ts-fsrs FSRS-6 card per fact, with default weights, retention 0.9, max 365 d, no learning or relearning steps. The grade comes from score and time (fast means Easy). The app draws 12 random instances and asks the weakest card (unseen = 0.85). | `facts.ts`, `pick.ts`, `apps/app/src/learning/packContent.ts` `instanceFor` |
| Deck mastery | The usual rule (pTop ≥ 0.85, 4 top attempts, last 3 right, fluent). It does not consider how many cards of the deck are known. | `model.ts` `meetsMastery` |
| Dutch | 4 areas (sounds, vocabulary, grammar, use), 36 topics, 88 skills, 12 decks / 298 cards. CEFR A1 = years 3–5, A2 = 6–7, B1 = 8–9. Free areas. | `packs/nl-de`, `docs/architecture/dutch.md` |
| Simulator | Math students only: placement, target p*, mastery speed, reviews, goals. No vocabulary or memory targets. | `tools/sim` |

FSRS probe (the repo's own `reviewFact`/`factRecall`, run in a temporary test file that was removed
afterwards):

| First answer on a new card | Stability (d) | Next due | Recall after 5 min / 1 h / 1 d / 3 d |
|---|---|---|---|
| Again (missed) | 0.21 | 1 d | 0.998 / 0.973 / 0.766 / 0.660 |
| Hard | 1.29 | 1 d | 1.000 / 0.995 / 0.917 / 0.833 |
| Good | 2.31 | 2 d | 1.000 / 0.997 / 0.947 / 0.881 |
| Easy | 8.30 | 8 d | 1.000 / 0.999 / 0.983 / 0.954 |

A lapse on a known card gives stability 1.6 d and recall 0.999 ten minutes later. So within a
session, FSRS's curve never ranks a just-missed word below a new one. FSRS has no short-term
memory model. The FSRS benchmark leaves same-day reviews out of its evaluation (Expertium
benchmark page).

---

## 3. What the evidence says

### 3.1 Placement: finding where a learner stands

- **CAT with IRT.** An item tells you most about the learner when the predicted success is about
  0.5. Stopping rules use the standard error, which is what the grid posterior already does.
  "Easier CATs" aim higher (about 0.6–0.7). They lose a little precision. In a meta-analysis,
  standard CAT had no effect on anxiety or motivation compared with a fixed test (g = 0.06, k = 11),
  while the easier CAT had a small positive effect (g = 0.22, k = 2). A middle-school math study
  found more engagement and less anxiety with the easier adaptive test, and the same performance
  (Akhtar et al. 2022 and the studies it cites). For children and for anxious beginners, aim the
  placement at about 0.65 instead of 0.5.
- **ALEKS / knowledge space theory.** A knowledge state is a set of skills that is closed under
  prerequisites. The *outer fringe* is what the learner is "ready to learn". The ALEKS K-12
  (Adventure) Knowledge Check has at most about 15 questions; the higher-education Initial
  Knowledge Check has fewer than 30. It has an "I don't know" button that counts as not known.
  Short "progress knowledge checks" come back during learning. OpenMathesis's graph propagation
  is a light form of this. What ALEKS adds is that inferred knowledge is **re-checked** later,
  not trusted forever.
- **Math Garden (Klinkenberg et al. 2011).** Elo on the fly for both persons and items. Scoring
  uses accuracy and speed. Items are chosen at about 0.75 success. There is a "?" (don't know)
  button. There is no separate placement test: the practice itself calibrates. Jansen et al. 2013
  (60/75/90 %): the easiest condition gave the most learning, because children practised more.
  Pelánek et al. 2017, on geography facts, found harder questions (about 65–80 %) better for
  learning facts. Easier questions raised short-term engagement; long-term engagement pointed the
  other way.
- **Duolingo.** At the start the learner chooses **"Start from scratch"** (the easiest lesson) or
  **"Find my level"** (a short adaptive test of about 10 minutes, with partial credit since 2020s
  work). Learners can later "jump here" with a short test-out quiz. Birdbrain is a generalisation
  of Elo/IRT, ability and difficulty updated by one SGD step per answer (IEEE Spectrum). Version 2
  is an LSTM, which needs Duolingo-scale data.
- **Self-assessment as a prior.** L2 self-assessment correlates only moderately with measured
  proficiency: about r ≈ 0.55 (Ross 1998) and r = 0.47 over 67 studies (Li & Zhang 2021).
  It is good enough to **centre the prior**, but not to place a learner.
- **"I know nothing."** Every product looked at lets the learner skip the test and start at the
  beginning. A test-out keeps that choice cheap when it is wrong: someone who knows more moves up
  quickly. Making a true beginner fail 6–15 items is a poor first experience and wastes time.

### 3.2 Knowledge tracing for an offline, small-data app

- **BKT** has per-skill parameters that need fitting from many learners. Without population data
  the defaults are arbitrary. In Gervet et al. 2020 it lagged behind the other approaches.
- **PFA / AFM / Elo** (logistic models): simple, robust, and they work with hand-set difficulties.
  Gervet et al. 2020 compared methods on nine datasets: logistic regression with good features
  performed best on moderate-size data, and DKT only on large data or where precise timing matters.
  Khajah et al. 2016 showed that extended BKT matches DKT. Pelánek (2016, 2017): Elo with
  U(n) = α/(1+βn) (α = 1, β = 0.06 fitted, insensitive to the exact values) predicts as well as
  heavier models. For facts, **PFAE** uses a prior per learner–item pair, θ_li = θ_learner − d_item,
  then separate success and failure steps, plus a short-term time effect.
- **Verdict:** OpenMathesis's θ/G/U(n)/AFM gain is the right family. The one idea worth borrowing
  for words is PFAE's **per-item prior from global skill minus item difficulty**.

### 3.3 Cold start

What works without data from other learners:

- authored difficulties;
- a global ability G as the prior for every skill (already there);
- a short placement, or an explicit "from zero";
- large steps at first (U = 1 during calibration, and a floor of 0.4 while learning, already there);
- re-checking inferences.

For words, the difficulty can be predicted from features that are known before any data exists.
**Cognates and concrete (picturable) words are learned faster and forgotten less** (de Groot &
Keijzer 2000). For German speakers of Dutch, cognate status is the strongest such feature. False
friends are the opposite. HLR (Settles & Meeder 2016) also used lexeme features.

### 3.4 Spaced repetition and new-versus-review mixing

- **Leitner (boxes)**, then **SM-2** (Anki's classic algorithm), then **HLR** (Duolingo 2016: error
  about half that of Leitner, and better engagement), then **FSRS**. In the open srs-benchmark,
  FSRS-6 beats Anki SM-2 on 99.6 % of collections and FSRS-5 on 88 %. Optimised parameters beat
  the defaults on 84 %, so default FSRS-6 is good but not optimal. Keep FSRS-6. Parameter
  optimisation could come later through ts-fsrs's optimizer running locally, once there are a few
  thousand reviews per user. This is optional and needs no ML training stack.
- **Short-term or within-session.** FSRS has no short-term model. Anki puts **learning steps**
  (for example 1 min, 10 min) and relearning steps in front of FSRS. **Successive relearning**
  (Rawson & Dunlosky): practise until each item is recalled correctly once (the criterion), drop it
  for that session, and relearn in later sessions. This gives very durable retention (77 % three
  weeks after the fourth session in Rawson et al. 2018). Nakata 2017 (L2 vocabulary): 5 or 7
  retrievals within a session gave higher scores than 1 or 3, but per minute of study a single
  retrieval was the most efficient. So: one or two successful retrievals per session for a new or
  missed word, then let the spacing work. Spacing beats cramming for 90 % of learners, while most
  of them believe the opposite (Kornell 2009). The best gap grows with the retention interval
  (Cepeda et al. 2008).
- **New-card budget.** Anki's manual: 20 new cards a day leads to about 200 reviews a day, about
  10 reviews per new card in the long run. Its new/review order setting mixes new cards in, or
  puts them before or after the reviews. Pelánek's question construction scores each candidate on
  three things: P(known) against the target, time since the item was last asked (never too soon),
  and how often it was asked.
- **Semantic clustering.** Introducing near-synonyms or tight semantic sets (colours, left/right,
  days of the week) together *may* cause interference (Tinkham 1993; Waring 1997). Later results
  are mixed. Thematic sets ("at the market") are fine. A cheap precaution: do not introduce two
  words of the same tight set one right after the other.
- **Encounters.** Robust form–meaning knowledge needs many encounters, often 10 or more spread
  over time (Webb 2007). Productive knowledge (typing the Dutch word) needs more than receptive
  knowledge (choosing the meaning).

### 3.5 Language sequencing

- **Explicit grammar instruction works for adolescents and adults.** Norris & Ortega 2000:
  explicit d ≈ 1.13 versus implicit d ≈ 0.54. Spada & Tomita 2010: explicit instruction had
  larger effects for both simple and complex features. Caveat: the outcome measures favour
  explicit knowledge. For the adult Dutch learner, "a short rule, then practice" is right.
- **Nation's four strands**: meaning-focused input, meaning-focused output, language-focused
  learning and fluency development, roughly a quarter each. Language-focused work (flashcards,
  grammar drills) should be no more than about a quarter. Comprehensible input (reading and
  listening at about 95–98 % known words) is the missing strand in `nl-de`. Reading waits for
  `reading` (phase 16).
- **Order of words and grammar** (Duolingo, Babbel, Nation): high-frequency, useful words and set
  phrases first. Grammar is introduced on words the learner already knows, so that only one thing
  is new per item. Sounds and spelling come early for a language with new spellings (ui, ij, g).
- **Number of new items.** Duolingo- and Babbel-style lessons introduce a handful of new words
  each (about 5–8), surrounded by review. Working memory and the Nakata results argue against
  floods of new words.

### 3.6 Theory first or practice first, by age

- **Worked examples first for novices**: worked-example effect g ≈ 0.48 in math. The effect
  reverses as expertise grows (**expertise reversal**, Kalyuga 2007), so steps should be faded
  (Renkl & Atkinson).
- **Productive failure** (try first, then instruction). Sinha & Kapur 2021 (53 studies): a
  moderate advantage on conceptual knowledge and transfer, g ≈ 0.36 overall and 0.37–0.58 with
  high fidelity. The studies are mostly with secondary-school students and older, and on
  conceptual topics. Ashman, Kalyuga & Sweller 2020: with high element interactivity and novice
  learners, explicit instruction first wins. A 2025 follow-up found an interaction: instruction
  first for the less knowledgeable, problems first for the more knowledgeable.
- **Verdict for OpenMathesis:** the default stays theory first (a short lesson) when a skill is
  new. Fade it to a one-card summary for learners whose prior already puts them near the skill. An
  optional "try first" problem fits only conceptual topics from about age 12 up.

---

## 4. Math and language need different units, not different engines

| | Math | Language (vocabulary part) |
|---|---|---|
| Unit of memory | A skill (procedure or concept); many instances, one θ | A **card** (one word in one direction); each is its own memory |
| Main review mechanism | Interleaving plus the ladder | Spacing per card (FSRS) **plus within-session relearning** |
| What "new" means | A new skill, which gets a lesson | A new word (**introduce it**: picture, word, sound, gloss) or a new grammar point (lesson) |
| Placement | Year scale, graph propagation | CEFR on the year scale; vocabulary size is the strongest signal |
| Mastery | θ rule | **Coverage**: the share of a deck's cards that are stably known |

The existing engine can carry both. It needs a card layer, with short-term steps and introduction,
inside the fact skills. It does not need a separate course engine.

---

## 5. Recommendations, ranked

Effort: S = up to a day, M = a few days, L = a week or more. "Where" names the engine file or app
screen. Every engine change goes through `pnpm sim` (add targets where noted).

### A. Shared (the "Lernen" entry, both subjects)

**A1. A start question with "bei null anfangen", and fixed skip semantics in free areas. (S, rank 1.)**
- *What:* before the first calibration of a subject, ask one question with three answers:
  "Ich fange bei null an", "Ich kann schon etwas – Niveau finden", "Ich kann schon viel – Niveau
  finden". The first one places **every area of the subject** at its lowest skill year **minus
  about 0.5**, so that the first skills are predicted as unknown, their lessons appear, and Learn
  starts at the root. The working-tree `startFromZero` uses the minimum year itself; minus 0.5 is
  safer. It also works on one area, while `LearnScreen` would otherwise calibrate the remaining
  areas in later sessions. The third answer centres the prior higher (for example the middle of the
  top third of the scale), with sd 1.5. For school profiles, the school year stays the prior.
- *Also:* "Überspringen und gleich loslegen" in a **free** area must not leave G at the free prior
  (year 5). Either treat it as "from zero" or ask. More generally, in a free area that is not
  calibrated, a **prior-only** pTop should not make a skill satisfied (`satisfiedSet`,
  `learnCandidates`).
- *Where:* `calibration.ts` (`startFromZero` for a list of areas), `CalibrationFlow.tsx` (intro
  card with three buttons; skip), `model.ts` `satisfiedSet` (free and uncalibrated: ignore
  prior-only), strings in five locales.
- *Evidence:* Duolingo "Start from scratch / Find my level"; easier-CAT affect results; ALEKS
  "I don't know".
- *Sim:* add a "true beginner, free profile" cohort. Target: its first Learn item is a root skill,
  and calibration items before "from zero" is chosen number 0.

**A2. Offer "from zero" during calibration. (S.)** If the first 2–3 answers are "Noch nicht
gelernt" or misses at the lowest year, end the area with "Sieht so aus, als fängst du neu an. Bei
null beginnen?" This avoids a run of failures (ALEKS stops early for young children).
*Where:* `CalibrationFlow.tsx`, `shouldStop` in `calibration.ts`.

**A3. Test-out (fast upward correction) in the feed. (S–M, rank 5.)** Needed so that "from zero"
is cheap when it was wrong.
- If the first 2–3 items of a new skill's block are right at the first try, at the top levels and
  fast, end the block. After N such skills in a row, raise G by a calibration-sized step, or offer
  "Du kommst schnell voran – Niveau prüfen?", which runs the calibration with the current G as the
  prior.
- *Where:* `scheduler.ts` `afterAttempt` (block), `learner.ts` (G step).
- *Evidence:* Duolingo "jump here"; Math Garden calibrates through practice; expertise reversal
  (do not hold experts in novice blocks).
- *Sim:* a cohort placed far too low should reach its true frontier within about 40 items.

**A4. One prior across a subject's areas. (S, rank 5.)** After area 1 is calibrated, start
areas 2…n with the prior centred on area 1's G (sd about 1.0 instead of 1.5 or 2.5). Or calibrate a
subject once, drawing items from all of its areas.
- For Dutch this turns four placements of up to 15 items into one full and three short ones.
  Math's three LP21 areas are strongly correlated too.
- *Where:* `LearnScreen` and `CalibrationFlow` (pass `start`); `startCalibration` already accepts
  one.
- *Evidence:* multidimensional Elo in Math Garden (Park et al. 2019); collateral information in
  CAT.
- *Sim:* the calibration target per area with fewer items.

**A5. A quick check of inferred skills. (M, rank 5.)** Calibration floors ("inferred secure") take
skills out of Learn for good. Only the 5 % Stretch slot probes them.
- When the Learn frontier reaches an inferred skill, serve **one** top-level item first (the ALEKS
  progress check). Right: keep the floor and mark it confirmed. Wrong: remove the floor, so the
  skill enters Learn with its lesson.
- *Where:* `scheduler.ts` (`learnCandidates`, a new rule before Block), `model.ts` (floor removal).
- *Evidence:* ALEKS progress knowledge checks; the propagation rule (0.8/0.3) is a guess, not data.

**A6. Easier placement targets for young or anxious learners. (S.)** Aim at P ≈ 0.65 instead of
0.5 after the first two items in years 1–2, and for the "Ich kann schon etwas" path. *Where:*
`config.ts` `CALIBRATION_TARGET_P` by context. *Evidence:* easier CAT (more motivation, little
precision lost). Check that the ±1 year target still holds in the sim.

**A7. Raise the grid's upper bound to the highest skill year plus 1. (S.)** The grid stops at
year 12, but `math-ch-sek2` has skills up to 13.1, so an advanced adult cannot be placed above 12.
*Where:* `calibration.ts` `GRID`.

### B. Math

**M1. Keep the learner model. Do not add BKT or DKT.** At most, try PFA-style separate step sizes
for success and failure in the sim (Pelánek's PFAE), and adopt them only if they help. Evidence:
Gervet et al. 2020, Pelánek 2016/2017.

**M2. Lessons that fade with expertise. (S.)** Today the full lesson appears at the first block of
every new skill.
- If the skill's predicted pTop before practice is already at least 0.5 (inferred or from the
  prior), show the topic summary card ("Merksatz") with "Ganze Erklärung" one tap away.
- Add "Kenne ich schon", which skips the lesson and makes the first item a check (A5).
- *Where:* `SessionScreen.tsx` `serve()` (choose the lesson or the summary); `summaryFor` exists.
- *Evidence:* worked examples for novices; expertise reversal; fading.

**M3. Lesson again after a long gap.** When a skill was learned but is shaky after a break,
offer the summary card, not the full lesson, before the review item. (S.)

**M4. Optional "try first" for conceptual topics from year 7. (L, low priority.)** A lesson flag
`tryFirst`: one exploratory problem with no score, then the lesson that builds on it. Only for
concept skills and older students. *Evidence:* Sinha & Kapur 2021 (moderate, conceptual, older
students); Ashman et al. 2020 (not for novices on high element interactivity).

**M5. An adult or any-age "from zero" in math** follows from A1 and A3. An adult who picks "bei
null" starts at year 1 content, which is fine because test-out moves them up quickly. Consider
adult-neutral framing for year-1 topics later.

### C. Language (Dutch now, later every language pack)

**L1. A within-session relearning queue for cards. (M, rank 2; this is the user's wish 3.)**
- Add a short-term layer in front of FSRS, like Anki's learning and relearning steps:
  - A **new** card goes into the session queue after its introduction (L2) and is asked again
    about 3 items later, then about 8–10 items later.
  - A **missed** card comes back about 3 items later. It leaves the queue after **one** right
    answer, or two for a new word.
  - Only the **first answer of the day** per card updates FSRS. Same-day repeats only move it
    through the queue.
- This also fixes the twin rule for decks. Today a "twin" after a miss is a *different* word,
  because the just-missed card has recall ≈ 1.0 and is excluded by `NO_REPEAT`. A fact twin
  should keep the same card.
- *Where:*
  - `types.ts` `SessionState.relearn: {key, dueItem, left}[]`;
  - `scheduler.ts` (a rule like "Twins waiting");
  - `afterAttempt`;
  - `pick.ts` and the app's `instanceFor` (force a given fact; the generator needs a way to
    produce an instance for a given card. A deck generator can map a seed to a card, or `Choice`
    can carry the fact key and the app draws until it matches; decks are small);
  - `facts.ts` (first answer per day only).
- *Evidence:* successive relearning (Rawson & Dunlosky); Nakata 2017; Anki steps; FSRS has no
  short-term model.
- *Sim:* a new vocabulary simulator with a simple memory model (HLR or FSRS as ground truth).
  Targets: 95 % of missed words asked again in the same session; recall after 7 days at least
  0.85 for words answered right once.

**L2. Introduce a word before testing it. (S–M, rank 3.)**
- A card's first appearance is a short **"Neues Wort"** step: picture or German gloss, the Dutch
  word with its article, auto-spoken (this already exists for new words), a cognate or false-friend
  note, and one tap to continue. It is not scored, and FSRS is not updated.
- Then a recognition item follows (L1 brings it back), and later a production item.
- This is "theory whenever something new appears", applied to words. Grammar keeps its lessons.
- *Where:* the app's `SessionScreen` (a view before the problem when the card has no `FactState`);
  the deck and vocab generators already have the card data. The engine only needs "unseen card".
- *Evidence:* retrieval needs something to retrieve. A 3-option guess on an unseen word is noise
  (one in three right by chance) and currently marks the card "collected" for good.

**L3. Grade by strength of evidence. (S, rank 3.)**
- A **choice** answer (recognition, 3–4 options) is weaker than a typed one. Cap its FSRS grade
  at Good, never Easy. Treat a choice answer on an unseen card as an introduction, not a review.
- Set `known` / "collected" only after a right answer in a later session, or after a typed right
  answer.
- Keep separate cards for recognition (NL→DE) and production (DE→NL); `vocab.ts` already has
  `word` and `word.meaning`. Seed the production card's state from the recognition card (start it
  harder), since productive knowledge needs more encounters (Webb 2007).
- *Where:* `facts.ts` `factGrade(s, ms, fluent, format)`, `learner.ts` (`known`), `decks.md`.
- *Evidence:* probe results above (Easy means 8 days); the choice weight already exists for θ
  (`CHOICE_WEIGHT`) but not for FSRS.

**L4. New-word budget and useful-first order. (S, rank 4.)**
- At most about 8–12 new cards per 15 minutes; when reviews are due, about 1 new card per 3–5
  reviews.
- New cards are taken **in authored order** (frequency, CEFR, usefulness; cognates early as easy
  wins), not randomly from 12 draws.
- Do not introduce two cards of the same tight semantic set one after the other.
- When reviews pile up (more than about 10 × the daily budget), pause new cards.
- *Where:* `pick.ts` `pickFact` (order and budget), `SessionState` (new-card count), `config.ts`
  (`NEW_CARDS_PER_SESSION`, `NEW_PER_REVIEW`), pack data (`CardDef.rank`, optional
  `cognate: true`, `set: 'colours'`).
- *Evidence:* Anki (20 new a day is about 200 reviews a day); Nakata; the semantic-clustering
  caution; de Groot & Keijzer.

**L5. A difficulty prior per word. (M.)**
- The card's starting recall estimate for selection, and optionally its FSRS starting difficulty,
  comes from σ(θ_skill − d_card).
- d_card is authored or derived: cognate −1, concrete with a picture −0.5, false friend +1, long
  or irregular +0.5.
- *Where:* deck/lexicon data, `pick.ts` (replace the constant `NEW_FACT_RECALL` with the per-card
  prior).
- *Evidence:* Pelánek PFAE (θ_learner − d_item); HLR lexeme features; de Groot & Keijzer.

**L6. Deck and vocabulary mastery by coverage. (S, rank 4.)**
- A fact or deck skill is *secure* when at least about 70 % of its cards have FSRS stability of at
  least 7 days. It is *mastered* at about 90 % with stability of at least 21 days, plus the
  existing fluency rule.
- Today 4–7 answers can master a 30-card deck, which hides the per-word state from the overview
  and takes the deck out of Learn too early.
- *Where:* `model.ts` `meetsMastery` / `skillLevel` for kind `fact` with a deck; `progress.ts`.

**L7. Show the per-word state, and add a review-only mode. (S–M.)**
- The precise per-word state already exists locally (`LearnerState.facts`: stability, difficulty,
  last, due). Show it:
  - a **"Wörter"** view per topic with new / learning / known, the next repetition ("in 3 Tagen"),
    and no percentages or ranks;
  - a **"Wörter wiederholen"** mode next to the autopilot: due cards first, then the session's
    relearning queue, no new grammar.
- This answers "not the only mode".
- *Where:* app (topic page, `DeckScreen`); engine `summarizeProgress` (counts per state).
- *Evidence:* Anki and Babbel review managers; transparency principle (PLAN 8.7).

**L8. Grammar items use known words; add comprehensible input later. (L.)**
- Grammar generators should prefer lexicon entries whose cards the learner already knows, so that
  only the grammar is new.
- This needs a contract decision. One option is a plain-JSON "known lemmas" list passed to
  `generate` (deterministic given seed and list). The other is to keep it in the app: draw several
  instances and pick the one with the most known words, the same way `pickFact` works. The second
  needs no contract change; start there.
- Later (phase 16 `reading`): short texts at about 95 % known words, as the input strand.
- *Evidence:* Nation's four strands; cognitive load (one new element per item); i+1.

**L9. The Dutch "from zero" path itself. (S, content check.)** With A1 in place, verify the first
30 items of a zero beginner:
- `nl.sounds` and `nl.greetings` come first, with their lessons;
- then pronouns, zijn and hebben;
- then the first decks with L2 introductions.

The Learn spine (earliest year first) should already do this once G starts below year 3. Add an
e2e test.

### D. What not to do

- Do not train DKT, Birdbrain-v2-style LSTMs or HLR. The data is not there, and the evidence says
  logistic/Elo is as good at this scale.
- Do not replace FSRS with Leitner or SM-2. Do add short-term steps in front of it (L1).
- Do not use a 50 % success target outside placement. Do not force a long placement on someone
  who says they are a beginner.
- Do not sort learners into "theory people" and "practice people". Fade by expertise instead.

---

## 6. How well-known learning apps work

Primary sources (the company's own blog, help pages or papers) where available. Points marked
*(secondary)* come from third-party reviews.

**Duolingo.**
- *Start:* new learners choose "Start from scratch" (the easiest lesson) or "Find my level", a short
  adaptive placement test. Answers have been scored with partial credit since the 2020s. A learner
  can later test out with "jump here".
- *Path:* since 2022 there is one linear path of units. Its lesson order is "grounded in spaced
  repetition": topics are mixed, and practice is built into the path.
- *Birdbrain:* an IRT/Elo generalisation. It predicts P(correct) per learner and exercise, and
  updates ability and exercise difficulty by one SGD step per answer. Version 2 replaces the
  ability number with an LSTM state. The session generator picks exercises from a pool by these
  predictions, to stay at the edge of the learner's ability.
- *Words:* HLR (half-life regression, 2016) estimates the memory half-life of each word.
  Personalised practice picks words and grammar to review by spacing and accuracy.
- *Session shape:* short lessons of about 10–15 exercises. New words are introduced with hints and
  surrounded by review.

**Anki.**
- *Scheduling:* one card per fact. SM-2 is the classic scheduler; FSRS has been built in as an
  option since 23.10.
- *Learning steps:* new cards first go through same-day learning steps (for example 1 min,
  10 min), and missed cards through relearning steps. Only then does the long-term scheduler take
  over. FSRS models no same-day memory.
- *Limits:* a daily limit on new cards and on reviews. The manual's example is 20 new cards a day
  giving about 200 reviews a day.
- *Order:* new cards can be mixed in with reviews, shown before them, or shown after them.
- *Content:* none; the learner supplies the decks.

**Memrise.**
- *Method:* vocabulary-first spaced repetition. A correctly reviewed item moves to a longer
  interval; wrong or hard items come back more often (help centre).
- *"Learn new words" (secondary):* a lesson introduces a word with native-speaker video or audio
  and its spelling before testing it.
- *Gaps (secondary):* little grammar or reading. I found no primary source on its placement.

**Babbel.**
- *Course:* lessons written by teachers, with grammar explained explicitly inside the lessons.
- *Review manager:* every finished lesson adds its new vocabulary to a spaced-repetition review
  manager. Reviews are scheduled automatically by what was learned and what needs practice
  (support page).
- *Stages (secondary):* reviewers describe six "knowledge levels" with growing intervals, a Leitner
  variant. Items answered right come up less often.

**Quizlet (Learn mode).**
- *Format:* each term starts as multiple choice and moves to written answers once it is known.
- *Order:* Quizlet's data team describe ordering terms with a logistic-regression memory model on
  answer history and elapsed time, later a "recurrent power law" model.
- *Long-term:* the earlier Long-Term Learning mode used SM-style spaced repetition, reviewing each
  term just before it would be forgotten.

**Khan Academy.**
- *Levels:* each skill goes Attempted → Familiar → Proficient → Mastered. A skill can go down
  again when later answers are wrong.
- *Moving up:*
  - Familiar takes about 70–85 % on an exercise, or every question of a skill right in a quiz,
    test or challenge.
  - Proficient takes every question right again in an exercise, quiz, test or challenge.
  - Mastered takes every question of the skill right in a **unit test** or **course challenge**.
- *Quizzes, unit tests and course challenges:* mixed reviews over a unit or a whole course. A
  course challenge can place a learner by levelling up many skills at once.
- *Points:* classic mastery points (100 per skill). In "Khan Academy Reimagined" the course
  percentage was dropped, and progress counts skills at Proficient or above.

**ALEKS.**
- *Model:* knowledge space theory (Doignon & Falmagne). A knowledge state is a set of items closed
  under prerequisites. The **outer fringe** is what the learner is "ready to learn" and drives the
  lessons offered.
- *Initial Knowledge Check:* adaptive, with an "I don't know" button. Fewer than about 30 questions
  in higher education; at most about 15 in K-12 ALEKS Adventure.
- *Progress Knowledge Checks:* recur after a set amount of learning, re-test what was learned, and
  can take items back out of the state. Inferences are verified, not trusted forever.

**Math Garden (Rekentuin, Klinkenberg et al. 2011).**
- *Model:* Elo for both children and items. Item difficulties are calibrated on the fly from all
  users.
- *Item choice:* items are drawn at a mean success probability of .75. Later versions let children
  choose about 90 / 75 / 60 %. In Jansen et al. 2013 the easiest setting gave the most practice
  and learning.
- *Scoring:* accuracy **and** speed, by the "high speed, high stakes" rule
  S = (2·correct − 1)(time limit − time used). A fast right answer earns most; a fast **wrong**
  answer loses most. The "?" (don't know) button scores 0, so guessing is discouraged rather than
  answers being penalised for being slow.
- *Time pressure (not checked in this session):* I recall from the full paper that the remaining
  time is shown to the child as coins that disappear. That would be a visible countdown, which
  OpenMathesis rules out.
- *Placement:* no separate test; practice calibrates.

**Brilliant.**
- *Problem first:* lessons often pose a question before introducing a procedure, so the first
  attempt shows what the learner already understands. Lessons combine sequenced questions, visual
  models and hands-on interactive problems, with short explanations around them.
- *Tutor:* a guided-discovery helper (Koji) sees the problem and the learner's attempts.
- Brilliant contrasts itself with video-first platforms. These are company claims; I found no
  independent evaluation.

**IXL.**
- *SmartScore:* a per-skill score from 0 to 100, not a percentage. It rises with right answers and
  falls with wrong ones, weighted by question difficulty, recent answers and consistency. 80 means
  proficient, 100 mastered; usually at least 28 questions are needed to reach 100.
- *Challenge Zone (secondary):* above 90 a miss costs much more than a right answer gains.
- *Real-Time Diagnostic:* an adaptive placement of about 45–60 minutes per subject, which can be
  split over sessions. It gives grade-level ranges per strand that narrow to a single level as
  answers accumulate. About 10–15 questions a week keep it current. An "action plan" recommends
  the next skills.

### What each app is known for, and whether OpenMathesis has it

| App | Known for | OpenMathesis |
|---|---|---|
| Duolingo | "Start from scratch" vs "Find my level" | **Partly.** Find my level: yes (calibration). Start from scratch: yes since 2026-12-10 (`startFromZero`); a stopped check starts free areas from zero. |
| Duolingo | Test-out ("jump here") | **Lacks.** "Find my level again" re-runs the full calibration; there is no test-out inside the feed. |
| Duolingo | Birdbrain: Elo/IRT P(correct) driving item choice | **Has.** θ/G Elo with U(n), level chosen near p\*. Difficulties are authored, since there is no population data. |
| Duolingo | HLR: memory model per word | **Has (FSRS-6 per card)**, a stronger model per the srs-benchmark. |
| Duolingo | Short lessons, new words wrapped in review | **Partly.** The autopilot mixes Learn and Mix, but there is no per-session new-word budget and no introduction step. |
| Anki | Learning and relearning steps before the scheduler | **Lacks.** No same-day steps; a missed word does not return in the session. |
| Anki | New-card and review limits per day, new/review order | **Lacks.** No new-card budget; new cards come from 12 random draws. |
| Anki | SM-2 → FSRS | **Has** (ts-fsrs FSRS-6, default weights). |
| Memrise | Present a word (audio/video) before testing it | **Partly.** Auto-play of new Dutch words, but the first item is a test. |
| Babbel | Explicit grammar in lessons; review manager per word | **Has** lessons and per-card FSRS. **Lacks** a review-only "Wörter wiederholen" mode and a per-word state view. |
| Quizlet | Recognition (choice) → recall (written) progression | **Partly.** Deck levels go from choice to picture to four options, and `vocab.ts` has typed forms. FSRS grades ignore the format. |
| Khan Academy | Levels per skill that can drop; unit tests and course challenges | **Partly.** Display levels and "shaky" exist; goals and topic practice exist. There is no mixed unit test or course challenge that levels up many skills at once. |
| ALEKS | Knowledge space with outer fringe; "I don't know" | **Has.** Prerequisite DAG, Learn frontier, "Noch nicht gelernt". |
| ALEKS | Progress checks that re-verify inferred knowledge | **Lacks.** Inferred floors are only probed by the 5 % Stretch slot. |
| Math Garden | Elo for persons, target about 75 %, child-selectable challenge | **Has** (p\* 0.9 / 0.75 / 0.6, closed-loop steering). |
| Math Garden | Speed-weighted scoring (HSHS) with visible time | **Partly by design.** Response time is used silently (fluency for facts, FSRS grade, guess detection). There is no visible timer, in line with the no-countdown rule. |
| Brilliant | Problem first, interactive | **Partly.** Interactive scenes and manipulatives exist; lessons are theory first. "Try first" for concept topics is an optional idea (M4). |
| IXL | SmartScore 0–100 with a harsh "Challenge Zone" | **Deliberately lacks.** Display levels instead of a score; no heavy penalty near mastery. |
| IXL | Continuous diagnostic that narrows a level range | **Has.** Grid posterior over G, and the feed keeps updating G. A range display ("A1–A2" narrowing) is not shown to the learner. |

---

## 7. Sources

- Gervet, Koedinger, Schneider, Mitchell (2020). When is deep learning the best approach to
  knowledge tracing? JEDM. https://jedm.educationaldatamining.org/index.php/JEDM/article/view/451
- Khajah, Lindsey, Mozer (2016). How deep is knowledge tracing?
  https://cs.paperswithcode.com/paper/how-deep-is-knowledge-tracing
- Pelánek (2016). Applications of the Elo rating system in adaptive educational systems.
  Computers & Education. https://www.fi.muni.cz/~xpelanek/publications/CAE-elo.pdf
- Pelánek, Papoušek, Řihák, Stanislav, Nižnan (2017). Elo-based learner modeling for the adaptive
  practice of facts. UMUAI. https://www.fi.muni.cz/~xpelanek/publications/umuai-adaptive-practice.pdf
- Klinkenberg, Straatemeier, van der Maas (2011). Computer adaptive practice of Maths ability.
  Computers & Education. https://dare.uva.nl/id/de65bb65-d198-4dbc-ac7b-bc25ca23e627
- Park et al. (2019). Multidimensional Elo in Math Garden. Frontiers in Psychology.
  https://www.frontiersin.org/articles/10.3389/fpsyg.2019.00620
- Settles & Meeder (2016). A trainable spaced repetition model for language learning (HLR). ACL.
  https://preview.aclanthology.org/landing_page/P16-1174 ; code: https://github.com/duolingo/halflife-regression
- Duolingo: Birdbrain. https://blog.duolingo.com/learning-how-to-help-you-learn-introducing-birdbrain ;
  IEEE Spectrum, How Duolingo's AI learns what you need to learn. https://spectrum.ieee.org/duolingo
- Duolingo: placement test and "Start from scratch / Find my level".
  https://blog.duolingo.com/partial-credit-improvements-to-duolingos-placement-test/ ;
  https://blog.duolingo.com/duolingo-101-how-to-learn-a-language-on-duolingo
- Open spaced repetition benchmark (FSRS-6 vs SM-2, HLR). https://expertium.github.io/Benchmark.html
- Anki manual, deck options (learning steps, new cards per day, new/review order).
  https://docs.ankiweb.net/deck-options.html
- Rawson, Dunlosky et al., successive relearning (overview).
  https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-successive-relearning-dunlosky-greve-badali-wissman-rawson.pdf ;
  https://journals.sagepub.com/doi/full/10.1177/09637214221100484
- Nakata (2017). Does repeated practice make perfect? Within-session repeated retrieval. SSLA.
  https://www.cambridge.org/core/journals/studies-in-second-language-acquisition/article/does-repeated-practice-make-perfect-the-effects-of-withinsession-repeated-retrieval-on-second-language-vocabulary-learning/F14BA8A576CD2563D14CEA46E35D842E
- Kornell (2009). Optimising learning using flashcards: spacing is more effective than cramming.
  https://doi.org/10.1002/acp.1537
- Cepeda et al. (2008). Spacing effects in learning: a temporal ridgeline of optimal retention.
  https://pubmed.ncbi.nlm.nih.gov/19076480/
- de Groot & Keijzer (2000). What is hard to learn is easy to forget (cognates, concreteness).
  https://doi.org/10.1111/0023-8333.00110
- Semantic clustering and spacing of related words (SSLA 2018).
  https://www.cambridge.org/core/product/F58BA8D70385603B9C42E408BFCB8A10
- Webb (2007). The effects of repetition on vocabulary knowledge. Applied Linguistics 28(1).
  (Summarised via https://www.degruyterbrill.com/document/doi/10.1515/cjal-2017-0004/html)
- Norris & Ortega (2000), critique and figures. https://journals.library.columbia.edu/index.php/SALT/article/view/1434 ;
  Spada & Tomita (2010). https://www.eas.utoronto.ca/node/790
- Nation (2007). The four strands. https://core.ac.uk/download/357330216.pdf
- Ross (1998). Self-assessment in second language testing: a meta-analysis.
  https://www.scilit.net/publications/7b2a66a61b285e56b4d1b66af1ce8770 ;
  Li & Zhang (2021) meta-analysis. https://sage.figshare.com/collections/A_meta-analysis_of_self-assessment_and_language_performance_in_language_testing_and_assessment/5021492
- Easier CAT and test anxiety/motivation (meta-analysis and studies).
  https://journals.sagepub.com/doi/10.1177/10731911221100995 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC5978472
- ALEKS Knowledge Checks ("I don't know", question counts).
  https://www.mheducation.com/prek-12/support/knowledge/what-is-a-knowledge-check ;
  knowledge space theory, outer fringe: https://en.wikipedia.org/wiki/Knowledge_space ;
  https://arxiv.org/pdf/1511.06757
- Sinha & Kapur (2021). When problem solving followed by instruction works (productive failure).
  https://doi.org/10.3102/00346543211019105
- Ashman, Kalyuga, Sweller (2020). Problem-solving or explicit instruction: which should go first?
  https://link.springer.com/doi/10.1007/s10648-019-09500-5
- Kalyuga (2007). Expertise reversal effect.
  https://link.springer.com/article/10.1007%2Fs10648-007-9054-3
- Jansen et al. (2013), Math Garden target success rates, as cited in PLAN.md section 18 and in
  Pelánek et al. 2017.

Sources for section 6 (apps):

- Duolingo path and spaced repetition. https://blog.duolingo.com/new-duolingo-home-screen-design ;
  https://blog.duolingo.com/spaced-repetition-for-learning ; https://blog.duolingo.com/how-we-learn-how-you-learn
- Anki manual, deck options. https://docs.ankiweb.net/deck-options.html ;
  FAQ on its algorithm: https://faqs.ankiweb.net/what-spaced-repetition-algorithm
- Memrise help and blog. https://memrise.zendesk.com/hc/articles/360015889057 ;
  https://www.memrise.com/blog/spacing-effect-explained-in-2-minutes ; (secondary) https://www.fluentu.com/blog/memrise-review/
- Babbel support, memorizing vocabulary. https://support.babbel.com/hc/en-us/articles/360037496932-Memorizing-vocabulary ;
  https://www.babbel.com/how-babbel-works ; (secondary) https://storylearning.com/blog/babbel-review
- Quizlet engineering, Learn mode memory model. https://medium.com/tech-quizlet/improving-learn-ing-quizlets-new-memory-model-3c2271e5eaf4 ;
  https://medium.com/tech-quizlet/spaced-repetition-for-all-cognitive-science-meets-big-data-in-a-procrastinating-world-59e4d2c8ede1
- Khan Academy help centre, mastery levels. https://support.khanacademy.org/hc/tr/articles/5548760867853 ;
  https://support.khanacademy.org/hc/da/articles/360007253831-What-is-self-paced-Mastery ;
  https://support.khanacademy.org/hc/en-us/articles/47078681852045
- ALEKS. https://www.mheducation.com/prek-12/support/knowledge/what-is-a-knowledge-check ;
  https://www.mheducation.com/content/dam/mhe/research/prek-12/essa-tier-4/aleks-practical-perspective-knowledge-space-theory.pdf
- Math Garden. https://dare.uva.nl/id/de65bb65-d198-4dbc-ac7b-bc25ca23e627 ; HSHS scoring rule:
  https://www.cambridge.org/core/journals/psychometrika/article/speedaccuracy-response-models-scoring-rules-based-on-response-time-and-accuracy/50D600FD53437CF8AEB9505998CF263D ;
  https://pmc.ncbi.nlm.nih.gov/articles/PMC6450197
- Brilliant. https://brilliant.org/resources/choosing-brilliant/how-brilliant-teaches-math/ ; https://brilliant.org/help/why-brilliant/
- IXL. https://www.ixl.com/materials/SmartScore_Guide.pdf ;
  https://blog.ixl.com/2020/11/11/ixl-smartscore-the-key-to-mastery-based-learning/ ;
  https://blog.ixl.com/2021/01/28/common-questions-about-the-ixl-real-time-diagnostic/ ;
  (secondary, Challenge Zone) https://www.boddlelearning.com/article/ixl-punishes-wrong-answers

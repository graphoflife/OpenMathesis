# Open questions and things to go through together

Started 2026-12-05 at the user's request: while the work runs on autonomously, every unclear point, open
decision and step that needs the user (gates G0–G7) is written down here instead of stopping. Newest
entries at the end of each section. When an item is settled, move the decision to the PLAN decision log
and delete it here.

## Gates that need you (devices, accounts, people)

- **G2 (phase 3):** real handwriting samples (ideally from children, with consent) and a test on a real
  iPad and Android tablet. Until then Ink B ("Terme von Hand") stays behind its setting.
- **G3 (phase 4):** a teacher reviews the skill graph and the samples (`pnpm review-sheets`).
- **G4 (phase 4):** native speakers review the review sheets, Romansh above all.
  Also: Romansh money reads "Fr." (not "fr."), Italian uses "g" for days, and amounts in running
  German text now read "Fr. 6.–" rather than "6 Franken" (e.g. "Kontrolle: Fr. 4.– sind weniger als
  Fr. 6.–"): keep the Swiss price form everywhere, or words in sentences?
- **Phase 5 gate:** scanning a class from one real device to another (two real devices).
- **Phase 6:** print an exam PDF on a real printer and let a teacher judge the layout (room for the
  answers, size of figures, squared paper). Should the app remember exam settings, or are seed and
  topics enough?
- **Your phone:** does every problem now fit on your screen (with the browser bar)? Tested on eight
  simulated phones from 320 × 460 to 430 × 830 and held sideways.
- **Phase 7:** listen to the four sound sets on a real tablet in a classroom (loudness, are they
  pleasant?). Try the theme guide ([docs/authoring/themes.md](docs/authoring/themes.md)) with an AI
  of your choice: does a "tennis" or "football" theme come out right the first time?
- **Phase 8:** let an AI agent of your choice (Claude Code, Cursor, …) write a small chapter through the
  MCP server (`pnpm mcp --root <folder>`, guide: docs/authoring/packs.md) and load the pack in the app.
  Tested here with a scripted client only (the example pack docs/examples/pack-zeitspannen).
- **G5 (phase 10):** Rust toolchain and signing certificates for the Tauri installers.
- **Phase 10, screen readers:** a pass with VoiceOver (iPad), NVDA (Windows) and TalkBack (Android)
  through a practice session, a lesson, the Rechenblatt and the class QR flow. The automated audit
  (axe-core, WCAG 2.2 AA) passes; what it cannot judge is listed in
  [docs/architecture/accessibility.md](docs/architecture/accessibility.md).
- **G7 (phase 10):** Apple and Google developer accounts; a Mac or a macOS CI service for iOS builds.
- **M1 demo** (phase 2) and a play-through by a person (phase 1) are still open.

## Decisions only you can make

- **Taste check of phase 18 A–C (gate after A, B and C).** Try "Lernen" from zero once in Dutch and
  once in maths with a fresh profile: the start question ("Ich fange bei null an", "Ich kann schon
  etwas", "Ich kann schon viel"), the lesson before every new skill (try first, then step by step),
  "Kenne ich schon" (two hard items, then the feed moves on), and the words page. Does it feel right,
  and is anything too much? Work on D and E goes on meanwhile.

- **Signed packs (phase 8 and later).** Imported packs show author, licence and whether they contain code,
  and their code runs in the sandbox; they are not signed. Should schools only load packs signed by a
  trusted publisher (e.g. a canton), or is the sandbox enough?
- **iOS store build (phase 10).** Code packs run in the sandbox; for the App Store they may need to be
  built with `--pregen --no-code` (Apple guideline 2.5.2). Ask Apple before relying on code packs.

- **The world (W1–W5, docs/architecture/world.md).** Gate GW: W1 (the village) is built with simple
  tiles drawn from colour tokens. Run `pnpm build && pnpm screenshots` and look at
  `docs/screenshots/phase-w1/*-18..21-*.png` (map, offers, inside a place, a task), or open "Das Dorf"
  on the home page. Approve the look, or say what should change, before the art is made. Also: is
  "Franken" as money right for years 1–2, or a play currency first? May the world use CC0 art sets
  (for example Kenney) after a licence check, or only own drawings?
- **The world teaches less per minute than planned (0.70 of the feed, planned 0.80).** The 0.80 before
  2026-12-22 came from a bug: a twin already served in the village came back again and again. Look at
  it when the village is switched on again (it also records checks as practice: use `answerItem`).
- **World texts (with G4):** the village's Romansh is AI-written; uncertain words include "tretscha"
  (Zopf), "spina d'aua gutta" (dripping tap), "sientamauns" (towel), "parcellas" (garden beds),
  "buttatscha" (barrel), "cuer" (bake). The till situations use their own prices, not the shop's
  (made for the arithmetic); is that confusing? The carrot-bunch situation can ask for up to 100
  carrots in the basket (the basket shows 60); should it stop at 50?
- **Lehrmittel references:** mapping skills to units of Young World, Schweizer Zahlenbuch, mathbuch
  etc. uses only book, unit and page numbers. Ask the publishers (Klett und Balmer, Schulverlag plus,
  Lehrmittelverlag Zürich) whether they object, and which books your schools use.

- Is the first pilot on iPads? (Decides when the native iPad build is needed.)
- Does teacher mode need a PIN? (Today a student could switch the role in the settings.)
- Pay for recorded narration (Romansh has no system voice)?
- **Listen to the Dutch voice.** You chose "Ronnie" from samples; the 12 000 single recordings were checked
  by phonetic symbols, length and loudness, not by ear. Tell me words that sound wrong (they can be
  recorded alone), best also after someone who speaks Dutch has listened.
- Your message of 2026-12-05 broke off at "Beachte dass 1. Klässler …". If you meant "noch nicht lesen
  können": should hints and instructions be read aloud automatically in years 1–2 (today there is a
  speaker button on every text)?

- Pack size: the math pack file is 10.6 MB of the 12 MB limit (messages 4.1 MB, lessons 1.6 MB,
  summaries 1.2 MB, theory 1.0 MB, "Wozu?" 0.9 MB, script 1.9 MB). Phase 11 (to the Matura) will not
  fit in the same file: either a second pack (`math-ch-sek2`, requires `math-ch`) or a higher limit.
  The planner built the second pack (`math-ch-sek2`, years 10–13, 2026-12-06); say if you prefer one
  large file.

### Deeper changes from the 2026-12-11 code review (not urgent)

They change behaviour or need a design decision, so the cleanup left them:
- **Gaps:** □ in maths and "___" in Dutch are built by string surgery (about 26 + 29 places). A gap
  node in core and in rich text would give the same look and uniform speech.
- **Words on request:** the app draws up to 400 instances to hit the word the engine asked for.
  Generators could build an instance for a given fact (`forFact`) and name it (`factLabel`).
- **Presentation in the engine:** the app swaps the level when there is no voice and turns 30 % of
  items into multiple choice after the scheduler chose; the engine and the simulator never see it.
- **Hand-written LaTeX** in about 60 topics (calc-curves, vec-basics, stoch-combinatorics …) could
  move to `E.*`; spacing and minus signs would follow core.
- **Start-up on shared tablets:** every profile's learner is read at start; only the active one
  is needed.
- 24 generators keep their own sampling loop because they reject in the middle of a draw.

## Content to check (teacher, native speakers)

- NMG (G3, docs/curriculum-notes.md section 8): are the twelve area names and the year 1 topic list
  right for year 1? Which Lehrplan 21 step letters belong to year 1? How should festivals and religions
  (NMG.12) be shown fairly, and from which year?

- Privacy statement (`#/privacy`, docs/privacy.md): AI-written in five languages. Before a school uses
  the app, a school's or canton's data protection officer should read it (FADP and cantonal law).

- Phase 7 names: German "Designs" for themes and "Pinnwand" for the sticker board; are they the words
  children use? Romansh sticker, theme and avatar texts (e.g. "Rösa da saira" for Abendrot, "dragun"
  for kite, "Zampugns" for the chime sound set) are the planner's best guess.
- Surprise stickers: the first comes after the first round of five problems, then roughly every
  25–45 effort points (about two to four rounds). Too often, too rare?

- Year 2 texts still use "Zehnerziffer", "Einerziffer" and "Summe" (num.place100, order100, walls,
  triangles). Fine for year 2 or too technical?
- Phase 9 topics (geometry, quantities, functions, data, chance): the LP21 codes are at competence
  level only (e.g. `MA.2.A.1`). A teacher could add the step letters (`MA.2.A.1.c`) and check the school
  year of each skill (`packs/math-ch/src/curriculum.ts`, indices 128–200).
- Phase 9 geometry, for a teacher:
  - Which definition of Trapez Swiss books use: exactly one pair of parallel sides, or at least one?
  - Does the tip of a cone count as an Ecke?
  - Grid perimeter and area are at 3.6 and 3.8. Too early?
  - Stufen- and Wechselwinkel are at 6.4. Should they be year 7?
  - Should pyramid, cone, sphere and the trapezoid area get skills of their own?
  - Is Pythagoras Grundanspruch or Erweiterung?
- Phase 9 quantities, functions and data, for a teacher or native speaker:
  - fr-CH: is y = mx + q a "fonction affine"? Should fr-CH write f(x) = ax + b?
  - Converting m ↔ cm comes first at 3.7. Is that too late for cycle 1?
  - Ha and a were moved to 7.2. The median is at 7.6.
  - Calendar work (days, months, dates) and collecting data have no skills yet.
  - Money is written "Fr. 3.50", as on Swiss price tags.
- Answer options are text only. Picture options (choose one of three clocks, nets or figures) would
  help years 1–3. Until then, clock items offer digital times or words instead.
- Phase 9 translations, for the native reviewers (G4):
  - Romansh writes decimals with a point, as its `NOTATION` says (2.05 m, Fr. 3.50). Is that right, or
    should it be a comma like fr/it?
  - Romansh terms differ between topics. Corner is "piz" in angles but "cantun" in shapes; squared
    paper is "quadrettà" or "quadriglià". Job titles mix EFZ and AFC. Each topic's messages file lists
    its uncertain words in its header and in the agent notes in docs/progress.md.
  - French: "fonction affine" for y = mx + q; m and q are kept rather than a and b.
- Scenes and inputs that phase 9 content would like next:
  - picture options in choices (three clocks, nets, figures);
  - arcs and sectors in `figure` (semicircles, pizza slices, reflex angles);
  - a protractor;
  - charts below 0 °C;
  - unequal spinner sectors;
  - a probability tree;
  - a map strip with a scale bar;
  - a clock-time answer (hh:mm).
- Linear functions: the q step opens the one-step-equation explanation, which solves for x rather than q.
- Romansh: the verb "tutga" for "touches" in `num.triangles.hint.sides`.
- Shortened young-learner feedback dropped some detail (list in docs/progress.md, 2026-12-05).

- Phase 11, the Gymnasium pack `math-ch-sek2` (11 topics, 36 skills), for a Gymnasium teacher (phase 11
  gate):
  - Each topic's `theory.md` marks open points with *(check)* (58 in all; `grep -n "(check)"
    packs/math-ch-sek2/topics/*/theory.md`). The main ones:
    - Logarithms at the end of year 10 or only in year 11 (placement 10.8 is a guess)?
    - Is the pq-formula or Vieta taught, or only the general formula ("Mitternachtsformel")?
    - Is the ambiguous case of the sine rule basic or extended? Is it taught without a calculator?
    - Are 30°/45°/60° exact values taught with right triangles or only with the unit circle?
    - How is (n über k) read aloud: "n tief k", "n über k" or "k aus n" (the app says "k aus n")?
    - Is the substitution u = bˣ in exponential equations basic or extended (the app says extended)?
    - Is interval notation ]3, ∞[ used in year 10, or only inequalities (the app uses inequalities)?
  - Each topic's `theory.md` section 10 ends with a "Build" note listing where the items differ from
    the note and why. The main reason: the app has no set, interval or ordered-pair answer yet. So
    two solutions are asked as "the larger solution" or as a choice of solution sets.
  - "Wozu?" figures marked *(check)* were left out: caffeine half-life, Cs-137, dosing, Swisslos
    jackpot rules, SIA 500 ramp slope, earthquake energy, braking distance.
- Phase 11 calculus (`calc.limits`, `calc.derivative`, `calc.curves`, `calc.integral`; 16 skills), for
  the Gymnasium teacher: the *(check)* marks in their theory notes. Main questions:
  - Is continuity taught before the derivative, and basic or extended (the app: extended, year 12.0)?
  - Are trigonometric limits (sin x / x) or ε–δ taught? (The app has neither.)
  - Is "+ C" required in an indefinite integral? (The app accepts it with or without.)
  - Are substitution and integration by parts taught in the Grundlagenfach? (The app has neither.)
  - Should volumes of revolution be a separate extended skill, with accumulation and mean value basic?
  - Links-/Rechtskurve or konvex/konkav: which words do Swiss Gymnasien use?
  - Should f′ and f″ be given in the prompt beyond the first level?
- Phase 11 functions and vectors (`fn.trig`, `fn.poly`, `vec.basics`, `vec.lines`), for the Gymnasium
  teacher: radians in year 10 or 11? Is the tan graph taught? Long division or Horner first? Is the
  cross product taught in the Grundlagenfach (the app: basic)? Are planes taught in year 12 or 13,
  and is the Hesse normal form named? A mistake tag for forgetting to halve in sin(2x) = c is missing.
- Phase 11 translations, for the native reviewers (G4). The agents' uncertain terms:
  - fr: Normalparabel "parabole de base" or "parabole normale"? Normalform "forme générale" or
    "forme développée" (both are used now)? "borne" for Randpunkt, "argument" for Numerus,
    "ensemble image", "fonction réciproque".
  - it: "dominio" or "insieme di definizione"; "parabola di base"; "estremo" for Randpunkt;
    "argomento" for Numerus.
  - rm: almost every new term is a coinage: inegualitad, discriminanta, numerus, vertex and "furma da
    vertex", "furma da puncts zero", quantitad da definiziun, concatenaziun, catheta opposta and
    adiacenta. "calculatur" and "maschina da quintar" are both used for the calculator. Is the
    imperative "Schliai" (plural?) or "Schlia"? Should job certificates be EFZ, AFC or AFQ? All three
    appear across the packs.
  - Calculus (rm): valur limita, largia (che po vegnir serrada), plazza da sigl / da pol, cuntinuada,
    derivaziun, quozient da differenza, regla da la chadaina, rata da midada, punct da volta, punct da
    sella, curva a sanestra/dretga, funcziun primitiva, integral determinà, tesa fundamentala, corp da
    rotaziun, funcziun da scopo, cundiziun secundara; trades "polimecanicher", "commerziala",
    "inschigniera civila".
  - Functions and vectors (rm): lingia mesauna, valur da culmaziun, multiplicitad da soluziuns, term
    absolut, schema da Horner, pèr/impèr, vectur da posiziun, product vectorial, lingias storta
    (windschief), tagl d’axa, furma normala da Hesse. Job certificates now appear as EFZ, AFC and AFQ
    in rm across topics; one form should be chosen.
  - fr/it: "point d’appui" / "punto d’appoggio" (Stützpunkt), "intercetta", "retta di equilibrio".
  - Calculus (fr/it): "lacune supprimable", "taux d’accroissement", "courbe convexe/concave";
    "lacuna eliminabile", "rapporto incrementale", "curva convessa/concava".
- Scenes and inputs that phase 11 content would like next:
  - an answer for a set or an interval, and an ordered pair (or compound) with a tolerance;
  - a function-plot scene to read from;
  - a check that an answer is in vertex form (fn.quadratic asks for a, u and v in three boxes now);
  - log to a base in core expressions (students now type ln(x)/ln(b));
  - n-th roots and factorials/binomials as core expressions;
  - reflex angles and long arcs in `figure` (the unit circle stops at 180°).
  - a static function plot with open and filled points (holes, jumps, poles), secants and tangents,
    and shaded areas (asked for by all four calculus notes);
  - a compound answer whose unit labels are localized ("left"/"right" limits) and parts that may hold
    π or e;
  - n-th roots other than √ in core expressions;
  - speech: f(x) is read "f Klammer auf x Klammer zu"; "f von x" would be better.
  - English steps write number products with ×, which reads like the cross product in vector topics.
  - The exam PDF draws column-vector answers as boxes in a row.
  - The numeric check evaluates terms at non-whole points, so (−2)^(n−1) cannot be checked; geometric
    sequences with negative q are asked only as numbers.
- **Dutch A2 (native speaker):** forms the builders were unsure of: *ze* accepted for *haar* (object),
  *hen* beside *ze*; *u kan / u wil* beside *u kunt / u wilt*; diminutives *tekeninkje, leerlinkje,
  palinkje, bruggetje, weggetje*; *koek* as a false friend of Kuchen; *gezwommen* with *hebben*;
  *werken op kantoor* vs *op een kantoor*; *Ga links af*, *Loop rechtdoor*, *Wilt u het bonnetje*;
  *Fijne / Prettige vakantie*, *Goeie reis*. Mini dialogues for the top level of town, travel and
  work are not built yet.
- **Dutch B1 (native speaker):** past-or-perfect items where the perfect is only less natural
  (*Het water is erg koud geweest*, *ik at net*); *wilde/wou*; *dat ik werken moet* (accepted beside *moet werken*);
  *Ik denk hij komt* (marked wrong); *mij/jou* in
  reflexives (accepted silently); *Hier is Nederlands gesproken* (left out); *allergisch voor/tegen*,
  *hoestdrankje*, *ziekenauto*; plural doublets (*crises/crisissen*, *keuzes/keuzen*). Reading
  texts for B1 wait for a `reading` answer kind.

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
- **Phase 5 gate:** scanning a class from one real device to another (two real devices).
- **Phase 6:** print an exam PDF on a real printer and let a teacher judge the layout (room for the
  answers, size of figures, squared paper). Should the app remember exam settings, or are seed and
  topics enough?
- **Your phone:** does every problem now fit on your screen (with the browser bar)? Tested on eight
  simulated phones from 320 × 460 to 430 × 830 and held sideways.
- **G5 (phase 10):** Rust toolchain and signing certificates for the Tauri installers.
- **G7 (phase 10):** Apple and Google developer accounts; a Mac or a macOS CI service for iOS builds.
- **M1 demo** (phase 2) and a play-through by a person (phase 1) are still open.

## Decisions only you can make

- Is the first pilot on iPads? (Decides when the native iPad build is needed.)
- Does teacher mode need a PIN? (Today a student could switch the role in the settings.)
- Pay for recorded narration (Romansh has no system voice)?
- Your message of 2026-12-05 broke off at "Beachte dass 1. Klässler …". If you meant "noch nicht lesen
  können": should hints and instructions be read aloud automatically in years 1–2 (today there is a
  speaker button on every text)?

## Content to check (teacher, native speakers)

- Year 2 texts still use "Zehnerziffer", "Einerziffer" and "Summe" (num.place100, order100, walls,
  triangles). Fine for year 2 or too technical?
- Romansh: the verb "tutga" for "touches" in `num.triangles.hint.sides`.
- Shortened young-learner feedback dropped some detail (list in docs/progress.md, 2026-12-05).

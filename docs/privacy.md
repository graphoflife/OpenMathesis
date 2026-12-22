# Privacy statement

The app shows this statement in five languages (`#/privacy`, `apps/app/src/screens/PrivacyScreen.tsx`,
messages `privacy.*`), linked from the first onboarding page and from the settings. This page is the
English text with the facts each paragraph rests on. Change both together, and check the facts when the
code changes: a privacy statement that stopped being true is worse than none.

The legal reading for Swiss schools (FADP, cantonal data protection law) is open: a school's data
protection officer should review it (TODO.md, with gate G3).

| Paragraph | Text (en) | Rests on |
|---|---|---|
| In short | OpenMathesis needs no internet and no account, shows no advertising and collects nothing. What you do here stays on this device. | No network requests at runtime (CLAUDE.md rule; CSP `connect-src 'self'`, app.md "Offline and privacy"); every e2e test fails on a request to another origin (`watchRequests`). |
| What is stored | Profiles, answers and progress, worksheets, playlists, handwriting taught to the app; on a teacher's device the classes and the codes read. Everything is in the browser's storage on this device. | IndexedDB tables in `apps/app/src/data/db.ts`. |
| What leaves the device, only when you choose | The "My progress" code (QR or file): name, school year, practice days, topic progress, at most twelve skills. No single answers, worksheets or handwriting. Files the user saves: a backup, collected handwriting samples. | Export codec, `docs/specs/export-codec.md`; `export.contents.*`; backup file (app.md "Backup"); ink samples export (`InkSamplesScreen`). |
| What there is not | No accounts, advertising, usage analysis, or server connection while learning. When online, the app asks only the address it was loaded from whether there is a new version, and fetches the recordings of a language from there when it is opened for the first time. | No telemetry (CLAUDE.md); the service worker's update check (`vite-plugin-pwa`, `UpdatePrompt`) fetches from the app's own origin. |
| Camera and reading aloud | The camera is only on while a code is read; pictures are neither stored nor sent. No microphone. Reading aloud uses only recordings that belong to the app and voices installed on the device. | `platform/camera.ts` stops the stream when scanning ends and keeps no frames; no `getUserMedia({audio})`; `pickVoice` uses `localService` voices only (phase 10); recordings (`platform/recordings.ts`) are files of the app, fetched once from its own origin when a language subject is opened. |
| Deleting data | A profile in the settings under "This device"; everything by clearing the site's data in the browser or removing the app. Saved files the user deletes. | `deleteProfile` removes the profile and its rows; IndexedDB belongs to the origin. |
| For schools | Nothing goes to a server, so nobody outside the school processes the children's data. The teacher sees only what children show with their code. Free software (MIT), public source. | As above; MIT license decision (PLAN.md gate G6). |

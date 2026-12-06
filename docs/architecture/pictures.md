# `@openmathesis/pictures`

The picture set: pictures for young learners who barely read (NMG years 1–2,
[nmg.md](nmg.md) section 3), referenced **by name**, never by file. Content says `cow`; the set decides
which drawing that is. Replacing the placeholders with own drawings later changes the set, not the
content.

## The package

- `src/pictures.ts` (pure, plain data): `PICTURES`, one entry per picture: `name`, `source`,
  `codepoint` (for emoji sources), `original` (what the source calls it) and `license` (SPDX).
  `PICTURE_SOURCES` names each source with its URL, revision, author and licence. Helpers:
  `PICTURE_NAMES`, `isPicture(name)`, `pictureInfo(name)`, `PICTURE_NAME` (the name pattern:
  lowercase words joined by hyphens).
- `svg/<name>.svg`: one file per picture. `svg/NOTICE.md` says where the files come from and what was
  changed; `svg/LICENSE-Apache-2.0.txt` is the licence text.
- License of the package: `MIT AND Apache-2.0` (the manifest is the repository's MIT, the drawings are
  Apache 2.0).

## Where pictures are used

| Place | Shape | Rendered by |
|---|---|---|
| Scene `picture` | `{ type: 'picture', pictures: [{ picture, count? }], label }` | `widgets/src/scenes/Pictures.tsx`: SVG `<image>` |
| Choice with pictures | `{ kind: 'choice', options, pictures, pictureOnly? }` | `widgets/src/inputs/AnswerInput.tsx` |
| Deck cards | `CardDef.picture` ([decks.md](../specs/decks.md)) | `apps/app/src/screens/topic/DeckScreen.tsx`; in the feed as scene and choice pictures |
| Sort and order cards | `{ label, picture? }` items and groups | `widgets/src/inputs/Cards.tsx` |

Specs: [answers.md](../specs/answers.md) sections 1d–1f, [scene-catalog.md](../authoring/scene-catalog.md)
(`picture`). The label beside a picture is always the accessible name and what is read aloud; the
picture itself is decorative (`alt=""`).

## From name to URL

The manifest stays pure; the files are bundled in the widgets layer:
`widgets/src/pictures/pictureUrl.ts` uses Vite's `import.meta.glob('../../../pictures/svg/*.svg',
{ query: '?url', import: 'default', eager: true })`, so every picture is a file of the app build
(small ones are inlined as `data:` URLs, which the CSP allows for images) and is precached by the
service worker like every other asset (offline). `pictureUrl(name)` returns the URL or `undefined`;
`<Picture name>` shows it as `<img>`, an unknown name as an empty dashed frame. The app exports both
from `@openmathesis/widgets`. Pictures are only ever shown as `<img>` or SVG `<image>`, where scripts
in an SVG never run.

## Checks

- `checkScene` (pack-sdk): picture names in scenes have the name form.
- `omp validate` (pack-cli): every picture name in scenes (prompts, steps, lessons, summaries, uses
  cards), choice pictures, sort and order items and groups is in the set (`isPicture`).
- `pnpm check-licenses` (tools/check-licenses.mjs): every picture's licence is permissive, every
  entry has its file and every file an entry, and no file has a script, an event handler, an embedded
  document or image, or a reference outside itself (only `#id` and namespace URIs).
- Widgets test (`Cards.test.tsx`): the bundled files are exactly the names of the set.

## The placeholder set (Noto Emoji)

315 pictures from Noto Emoji by Google (<https://github.com/googlefonts/noto-emoji>, folder `2D/svg`,
revision `941158915716`), Apache 2.0 (that folder's own `LICENSE`; the repository root is the font's
OFL). Downloaded on 2026-12-06 with the user's approval, checked for scripts, event handlers and
external references before they were copied in. Changes: renamed to the picture name; XML declaration,
comments and DOCTYPE removed; in twenty-three Adobe Illustrator exports the namespace entities written out and
the embedded editing data removed (`svg/NOTICE.md`).

Names: `cow`, `pig`, `sheep`, `goat`, `horse`, `hen`, `chick`, `rooster`, `duck`, `rabbit`, `dog`, `cat`, `bee`, `mouse`, `fox`, `hedgehog`, `squirrel`, `deer`, `owl`, `frog`, `fish`, `snail`, `butterfly`, `ladybug`, `worm`, `caterpillar`, `bird`, `beaver`, `carrot`, `potato`, `tomato`, `cucumber`, `lettuce`, `onion`, `garlic`, `corn`, `broccoli`, `pepper`, `peas`, `apple`, `pear`, `cherries`, `strawberry`, `grapes`, `banana`, `lemon`, `orange`, `peach`, `chestnut`, `wheat`, `bread`, `cheese`, `milk`, `egg`, `butter`, `honey`, `seedling`, `flower`, `sunflower`, `tree`, `evergreen`, `leaf`, `fallen-leaf`, `maple-leaf`, `mushroom`, `sun`, `cloud`, `rain`, `snow`, `snowflake`, `snowman`, `wind`, `rainbow`, `thunder`, `umbrella`, `eye`, `ear`, `nose`, `tongue`, `mouth`, `hand`, `foot`, `tooth`, `toothbrush`, `soap`, `water`, `cup`, `bed`, `shower`, `traffic-light`, `stop-sign`, `pedestrian`, `children-crossing`, `car`, `bicycle`, `bus`, `train`, `school`, `backpack`, `house`, `happy`, `sad`, `angry`, `scared`, `clock`, `mother`, `father`, `child`, `boy`, `girl`, `baby`, `grandfather`, `grandmother`, `family`, `teacher`, `doctor`, `person`, `coffee`, `tea`, `soup`, `rice`, `ice-cream`, `cookie`, `cake`, `chocolate`, `pasta`, `sausage`, `juice`, `wine`, `beer`, `pancakes`, `fries`, `sandwich`, `baguette`, `chicken-leg`, `kitchen`, `couch`, `bathtub`, `toilet`, `garden`, `door`, `window`, `chair`, `lamp`, `key`, `mantel-clock`, `apartment`, `mirror`, `television`, `mailbox`, `bell`, `potted-plant`, `arm`, `leg`, `haircut`, `heart`, `finger`, `trousers`, `coat`, `shirt`, `t-shirt`, `dress`, `shoe`, `socks`, `cap`, `top-hat`, `gloves`, `scarf`, `glasses`, `handbag`, `blouse`, `boot`, `red`, `blue`, `yellow`, `green`, `black`, `white`, `brown`, `orange-circle`, `purple`, `grey-heart`, `pink-heart`, `book`, `pencil`, `pen`, `phone`, `telephone`, `radio`, `computer`, `money`, `money-bag`, `shopping-cart`, `map`, `airplane`, `ship`, `taxi`, `hospital`, `shop`, `hotel`, `city`, `church`, `football`, `ball`, `music`, `camera`, `gift`, `calendar`, `newspaper`, `envelope`.

The second batch (2026-12-06, 105 pictures) is for the Dutch vocabulary cards (`nl-de` pack): people, food and drink, the home, body, clothes, colours, everyday things and places. Colours are the coloured circles (`red`, `orange-circle` and so on; `grey-heart` and `pink-heart` for grey and pink); `money` is the euro banknote; `shirt` is the necktie, `shoe` the man's shoe, `blouse` the woman's clothes, `kitchen` the frying pan, `sausage` the hot dog, `coffee` the hot beverage; `ball` and `football` are the same drawing; `teacher` and `doctor` are the person emoji sequences (teacher, health worker).

The third batch (2026-12-06, 46 pictures) adds places and travel (`village`, `station`, `tram`, `bridge`, `bank`, `museum`, `ticket`, `luggage`, `departure` and others), nature and weather (`beach`, `island`, `mountain`, `wave`, `fog`, `thermometer`, `tent`, `camping`), jobs (`cook`, `mechanic`, `farmer`, `police-officer`, `firefighter`, `factory`) and leisure (`party`, `swimmer`, `guitar`, `palette`, `theatre`, `game-die`, `trophy`). `village` is the houses emoji, `museum` the classical building, `departure` the airplane departure, `email` the e-mail symbol; `cook`, `mechanic`, `farmer` and `firefighter` are person emoji sequences. All 46 were in Noto; no gaps.

The fourth batch (2026-12-06, 59 pictures, for the Dutch B1 decks) adds media and technology (`keyboard`, `computer-mouse`, `printer`, `plug`, `battery`, `headphones`, `microphone`, `globe`, `lock`, `folder`, `link`, `magnifier`), animals and nature (`wolf`, `bear`, `snake`, `spider`, `ant`, `fly`, `mosquito`, `turtle`, `whale`, `dolphin`, `eagle`, `desert`, `volcano`, `moon`, `star`, `earth`, `fire`, `wastebasket`, `cactus`, `palm`, `rock`, `wood`, `lightning`, `recycling`), faces for feelings (`sleepy`, `surprised`, `in-love`, `nervous`, `bored`, `shy`, `disappointed`, `relieved` (face exhaling), `relaxed` (relieved face), `curious` (thinking face), `laughing`; crying and a tear are the existing `sad` and `water`) and health (`ambulance`, `hurt`, `lotion`, `bandage`, `syringe`, `blood`, `sneezing`, `lungs`, `bone`, `brain`, `x-ray`, `crutch`). All were in Noto.

Choices and gaps: `sheep` is the ewe, `hen` the chicken, `squirrel` the chipmunk, `caterpillar` the
bug emoji, `orange` the tangerine, `wheat` the sheaf of rice (Unicode has no wheat), `flower` the tulip,
`leaf` the leaf fluttering in wind, `wind` the wind face, `thunder` the cloud with lightning, `water`
the droplet, `cup` the cup with straw (there is no glass of water), `hand` the raised hand, `clock`
the alarm clock, `pedestrian` a person walking. Not in Noto: flour, a plain pumpkin (only the
jack-o-lantern, left out), a pedestrian crossing (`children-crossing` is the sign).

## Replacing a picture

1. Draw the SVG (`viewBox`, no scripts, no external references, no embedded images) and save it as
   `svg/<name>.svg`, keeping the name.
2. Change its entry in `src/pictures.ts`: a new source in `PICTURE_SOURCES` (author, licence) or the
   same one, `original` and no `codepoint`.
3. Run `pnpm check-licenses` and `pnpm test`. Content does not change. A new picture is a new entry
   and a new file; the validator then accepts its name.

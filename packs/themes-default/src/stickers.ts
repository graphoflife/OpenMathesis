/**
 * The built-in sticker set: 24 small pictures a student can find as
 * surprises and arrange on the home board. Drawn for this project (MIT),
 * plain shapes on a 64 × 64 grid. Sticker colours are part of the picture
 * (like a photo), not UI colours, so they stay the same in every theme.
 */
import type { LocalizedText } from '@openmathesis/core'
import { localized } from '@openmathesis/pack-sdk'

export interface BuiltinSticker {
  readonly id: string
  readonly svg: string
  readonly names: LocalizedText
}

export interface StickerSet {
  readonly id: string
  readonly names: LocalizedText
  readonly stickers: readonly BuiltinSticker[]
}

const O = '#2b2b33'
const svg = (body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" stroke="${O}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`

export const BASIC_STICKERS: StickerSet = {
  id: 'basis',
  names: localized(
    'Grundsammlung',
    'Collection de base',
    'Collezione di base',
    'Basic set',
    'Collecziun da basa',
  ),
  stickers: [
    {
      id: 'star',
      names: localized('Stern', 'étoile', 'stella', 'star', 'staila'),
      svg: svg(
        '<path d="M32 6l7.6 16.4 17.9 2.1-13.2 12.2 3.5 17.7L32 45.6l-15.8 8.8 3.5-17.7L6.5 24.5l17.9-2.1z" fill="#ffc53d"/>',
      ),
    },
    {
      id: 'heart',
      names: localized('Herz', 'cœur', 'cuore', 'heart', 'cor'),
      svg: svg(
        '<path d="M32 55C14 42 7 32 7 22c0-8 6-13 13-13 5 0 9 3 12 8 3-5 7-8 12-8 7 0 13 5 13 13 0 10-7 20-25 33z" fill="#e5484d"/>',
      ),
    },
    {
      id: 'moon',
      names: localized('Mond', 'lune', 'luna', 'moon', 'glina'),
      svg: svg(
        '<path d="M40 8a24 24 0 1 0 16 38A20 20 0 0 1 40 8z" fill="#ffe08a"/><circle cx="24" cy="36" r="3" fill="#f0c95a" stroke="none"/><circle cx="31" cy="47" r="2" fill="#f0c95a" stroke="none"/>',
      ),
    },
    {
      id: 'sun',
      names: localized('Sonne', 'soleil', 'sole', 'sun', 'sulegl'),
      svg: svg(
        '<g stroke="#f76b15" stroke-width="4"><path d="M32 3v8M32 53v8M3 32h8M53 32h8M11.5 11.5l5.7 5.7M46.8 46.8l5.7 5.7M11.5 52.5l5.7-5.7M46.8 17.2l5.7-5.7"/></g><circle cx="32" cy="32" r="14" fill="#ffc53d"/>',
      ),
    },
    {
      id: 'cloud',
      names: localized('Wolke', 'nuage', 'nuvola', 'cloud', 'nivel'),
      svg: svg(
        '<path d="M16 48a10 10 0 0 1-1-20 13 13 0 0 1 25-5 10 10 0 0 1 14 9 8 8 0 0 1-2 16z" fill="#e8f1fb"/>',
      ),
    },
    {
      id: 'rainbow',
      names: localized('Regenbogen', 'arc-en-ciel', 'arcobaleno', 'rainbow', 'artg'),
      svg: svg(
        '<g fill="none" stroke-width="5"><path d="M6 50a26 26 0 0 1 52 0" stroke="#e5484d"/><path d="M12 50a20 20 0 0 1 40 0" stroke="#ffc53d"/><path d="M18 50a14 14 0 0 1 28 0" stroke="#46a758"/><path d="M24 50a8 8 0 0 1 16 0" stroke="#0090ff"/></g>',
      ),
    },
    {
      id: 'flower',
      names: localized('Blume', 'fleur', 'fiore', 'flower', 'flur'),
      svg: svg(
        '<path d="M32 40v20" stroke="#46a758" stroke-width="4"/><g fill="#d6409f"><circle cx="32" cy="14" r="9"/><circle cx="46" cy="24" r="9"/><circle cx="41" cy="40" r="9"/><circle cx="23" cy="40" r="9"/><circle cx="18" cy="24" r="9"/></g><circle cx="32" cy="28" r="7" fill="#ffc53d"/>',
      ),
    },
    {
      id: 'leaf',
      names: localized('Blatt', 'feuille', 'foglia', 'leaf', 'fegl'),
      svg: svg(
        '<path d="M10 54C8 28 26 10 56 8c0 30-18 48-46 46z" fill="#46a758"/><path d="M12 52L44 20" fill="none"/>',
      ),
    },
    {
      id: 'fir',
      names: localized('Tanne', 'sapin', 'abete', 'fir tree', 'pign'),
      svg: svg(
        '<path d="M28 50h8v10h-8z" fill="#8a5634"/><path d="M32 4L14 28h8L10 42h10L6 52h52L44 42h10L42 28h8z" fill="#218358"/>',
      ),
    },
    {
      id: 'mushroom',
      names: localized('Pilz', 'champignon', 'fungo', 'mushroom', 'bulieu'),
      svg: svg(
        '<path d="M24 34h16l2 22H22z" fill="#fff4e0"/><path d="M6 34C6 18 18 8 32 8s26 10 26 26z" fill="#e5484d"/><g fill="#fff" stroke="none"><circle cx="22" cy="20" r="4"/><circle cx="40" cy="16" r="3"/><circle cx="46" cy="27" r="3.5"/><circle cx="30" cy="28" r="2.5"/></g>',
      ),
    },
    {
      id: 'snail',
      names: localized('Schnecke', 'escargot', 'chiocciola', 'snail', 'lumaga'),
      svg: svg(
        '<path d="M4 52h44c6 0 10-6 10-12V30l-4-8m4 8l4-8" fill="none"/><path d="M4 52h48c4 0 6-4 6-8V32c0-3-4-3-4 0v8" fill="#eebd9b"/><circle cx="28" cy="34" r="16" fill="#f76b15"/><path d="M28 34a6 6 0 1 1 6 6 10 10 0 0 1-10-10" fill="none"/>',
      ),
    },
    {
      id: 'fish',
      names: localized('Fisch', 'poisson', 'pesce', 'fish', 'pesch'),
      svg: svg(
        '<path d="M46 32L60 20v24z" fill="#0090ff"/><path d="M6 32c8-14 30-18 42 0-12 18-34 14-42 0z" fill="#12a594"/><circle cx="18" cy="29" r="2.5" fill="' +
          O +
          '" stroke="none"/>',
      ),
    },
    {
      id: 'planet',
      names: localized('Planet', 'planète', 'pianeta', 'planet', 'planet'),
      svg: svg(
        '<circle cx="32" cy="32" r="16" fill="#8e4ec6"/><path d="M14 38C2 46 6 52 22 48s32-18 34-26c2-6-6-6-12-4" fill="none" stroke="#ffc53d" stroke-width="4"/>',
      ),
    },
    {
      id: 'rocket',
      names: localized('Rakete', 'fusée', 'razzo', 'rocket', 'racheta'),
      svg: svg(
        '<path d="M26 48l-8 10 2-14zM38 48l8 10-2-14z" fill="#e5484d"/><path d="M32 4c10 8 14 22 10 44H22C18 26 22 12 32 4z" fill="#f3f4f6"/><circle cx="32" cy="24" r="5" fill="#0090ff"/><path d="M27 48h10l-5 10z" fill="#ffc53d"/>',
      ),
    },
    {
      id: 'crystal',
      names: localized('Kristall', 'cristal', 'cristallo', 'crystal', 'cristal'),
      svg: svg(
        '<path d="M18 8h28l12 16-26 34L6 24z" fill="#4fd1c5"/><path d="M6 24h52M18 8l14 50M46 8L32 58M24 24l8-16 8 16" fill="none"/>',
      ),
    },
    {
      id: 'cactus',
      names: localized('Kaktus', 'cactus', 'cactus', 'cactus', 'cactus'),
      svg: svg(
        '<path d="M20 50h24l-3 10H23z" fill="#c2510c"/><path d="M26 50V12a6 6 0 0 1 12 0v38z" fill="#46a758"/><path d="M26 34h-8a4 4 0 0 1-4-4v-8a3 3 0 0 1 6 0v6h6M38 28h6v-8a3 3 0 0 1 6 0v10a4 4 0 0 1-4 4h-8" fill="#46a758"/>',
      ),
    },
    {
      id: 'kite',
      names: localized('Drachen', 'cerf-volant', 'aquilone', 'kite', 'dragun'),
      svg: svg(
        '<path d="M30 4l20 20-20 24-14-30z" fill="#0090ff"/><path d="M30 4l-14 14 30 6z" fill="#ffc53d"/><path d="M30 48c-4 6 4 8 0 14" fill="none"/>',
      ),
    },
    {
      id: 'balloon',
      names: localized('Ballon', 'ballon', 'palloncino', 'balloon', 'ballun'),
      svg: svg(
        '<path d="M32 46c-10-2-16-12-16-22a16 16 0 0 1 32 0c0 10-6 20-16 22z" fill="#d6409f"/><path d="M29 46h6l-3 4z" fill="#d6409f"/><path d="M32 50c-4 4 4 6 0 12" fill="none"/>',
      ),
    },
    {
      id: 'snowflake',
      names: localized(
        'Schneeflocke',
        'flocon de neige',
        'fiocco di neve',
        'snowflake',
        'flocca da naiv',
      ),
      svg: svg(
        '<g fill="none" stroke="#0090ff" stroke-width="3.5"><path d="M32 6v52M9.5 19l45 26M9.5 45l45-26M26 10l6 6 6-6M26 54l6-6 6 6M10 28l8 0-4-7M54 36l-8 0 4 7M10 36l8 0-4 7M54 28l-8 0 4-7"/></g>',
      ),
    },
    {
      id: 'apple',
      names: localized('Apfel', 'pomme', 'mela', 'apple', 'mail'),
      svg: svg(
        '<path d="M32 18c-8-6-24-4-24 14 0 14 10 26 18 26 3 0 4-2 6-2s3 2 6 2c8 0 18-12 18-26 0-18-16-20-24-14z" fill="#e5484d"/><path d="M32 18c0-6 2-10 6-12" fill="none"/><path d="M34 12c4-6 12-6 14-4-4 6-10 6-14 4z" fill="#46a758"/>',
      ),
    },
    {
      id: 'mountain',
      names: localized('Berg', 'montagne', 'montagna', 'mountain', 'muntogna'),
      svg: svg(
        '<path d="M2 56L24 16l12 18 6-8 20 30z" fill="#7d8a9c"/><path d="M24 16l-7 13 5-3 4 4 4-2z" fill="#fff"/><path d="M42 26l-4 5 4-1 3 2z" fill="#fff"/>',
      ),
    },
    {
      id: 'sailboat',
      names: localized('Segelboot', 'voilier', 'barca a vela', 'sailboat', 'bartga a vela'),
      svg: svg(
        '<path d="M30 6v38H12z" fill="#f3f4f6"/><path d="M34 12c10 8 14 20 12 32H34z" fill="#ffc53d"/><path d="M6 46h52l-8 10H14z" fill="#c2510c"/>',
      ),
    },
    {
      id: 'ice-cream',
      names: localized('Glace', 'glace', 'gelato', 'ice cream', 'glatscha'),
      svg: svg(
        '<path d="M20 30l12 30 12-30z" fill="#eebd9b"/><circle cx="25" cy="24" r="10" fill="#fde0ef"/><circle cx="39" cy="24" r="10" fill="#d9f2e0"/><circle cx="32" cy="14" r="10" fill="#fff1c2"/>',
      ),
    },
    {
      id: 'note',
      names: localized(
        'Musiknote',
        'note de musique',
        'nota musicale',
        'musical note',
        'nota musicala',
      ),
      svg: svg(
        '<path d="M26 46V12l26-6v32" fill="none" stroke-width="4"/><path d="M26 12l26-6v8l-26 6z" fill="' +
          O +
          '"/><ellipse cx="19" cy="47" rx="8" ry="6" fill="#8e4ec6"/><ellipse cx="45" cy="40" rx="8" ry="6" fill="#8e4ec6"/>',
      ),
    },
  ],
}

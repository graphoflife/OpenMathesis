import type { SubjectDef, SubjectLevel } from '@openmathesis/core'

/**
 * CEFR levels on the engine's year scale (PLAN.md 11, docs/architecture/dutch.md
 * section 2): A1 = years 3–5, A2 = 6–7, B1 = 8–9.
 */
export const CEFR_LEVELS: readonly SubjectLevel[] = [
  { label: 'A1', years: [3, 5] },
  { label: 'A2', years: [6, 7] },
  { label: 'B1', years: [8, 9] },
]

/**
 * All school subjects of Swiss compulsory school (Lehrplan 21 names, with the
 * PER, Ticino and Graubünden names in the other languages). Only mathematics has
 * content so far; the rest are placeholders.
 *
 * Names: docs/curriculum-notes.md section 4. Romansh names follow the Graubünden
 * "Plan d'instrucziun 21" and still need a native review.
 *
 * Colours: only mathematics blue, German red, nature green and English yellow are
 * real conventions; the rest is our proposal, grouped by family. Every colour is
 * dark enough for white text at 4.5:1, except yellow and lime, which take dark text
 * (checked by subjects.test.ts).
 */
export const SUBJECTS: readonly SubjectDef[] = [
  // Languages. The school language is moved to the front for each student.
  {
    id: 'german',
    code: 'D',
    names: {
      'de-CH': 'Deutsch',
      'fr-CH': 'Allemand',
      'it-CH': 'Tedesco',
      en: 'German',
      rm: 'Tudestg',
    },
    color: '#d13438',
    icon: 'lang-de',
    group: 'language',
    years: [1, 13],
    languageOf: 'de-CH',
    foreignFromYear: 3,
  },
  {
    id: 'french',
    code: 'F',
    names: {
      'de-CH': 'Französisch',
      'fr-CH': 'Français',
      'it-CH': 'Francese',
      en: 'French',
      rm: 'Franzos',
    },
    color: '#6e56cf',
    icon: 'lang-fr',
    group: 'language',
    years: [1, 13],
    languageOf: 'fr-CH',
    foreignFromYear: 3,
  },
  {
    id: 'italian',
    code: 'I',
    names: {
      'de-CH': 'Italienisch',
      'fr-CH': 'Italien',
      'it-CH': 'Italiano',
      en: 'Italian',
      rm: 'Talian',
    },
    color: '#d6336c',
    icon: 'lang-it',
    group: 'language',
    years: [1, 13],
    languageOf: 'it-CH',
    foreignFromYear: 3,
  },
  {
    id: 'romansh',
    code: 'R',
    names: {
      'de-CH': 'Rumantsch',
      'fr-CH': 'Romanche',
      'it-CH': 'Romancio',
      en: 'Romansh',
      rm: 'Rumantsch',
    },
    color: '#9b3faa',
    icon: 'lang-rm',
    group: 'language',
    years: [1, 13],
    languageOf: 'rm',
    foreignFromYear: 3,
  },
  {
    id: 'english',
    code: 'E',
    names: {
      'de-CH': 'Englisch',
      'fr-CH': 'Anglais',
      'it-CH': 'Inglese',
      en: 'English',
      rm: 'Englais',
    },
    color: '#f5b700',
    icon: 'lang-en',
    group: 'language',
    years: [1, 13],
    languageOf: 'en',
    foreignFromYear: 3,
  },
  {
    // Not a school subject: for learning on one's own (docs/architecture/dutch.md).
    // CEFR levels instead of school years.
    id: 'nl',
    code: 'NL',
    names: {
      'de-CH': 'Niederländisch',
      'fr-CH': 'Néerlandais',
      'it-CH': 'Olandese',
      en: 'Dutch',
      rm: 'Ollandais',
    },
    color: '#f76808',
    icon: 'lang-nl',
    group: 'language',
    years: [7, 15],
    levels: CEFR_LEVELS,
  },
  {
    id: 'math',
    code: 'MA',
    names: {
      'de-CH': 'Mathematik',
      'fr-CH': 'Mathématiques',
      'it-CH': 'Matematica',
      en: 'Mathematics',
      rm: 'Matematica',
    },
    color: '#3e63dd',
    icon: 'math',
    group: 'mathematics',
    years: [1, 15],
    tools: ['rechenblatt', 'uses'],
  },
  // Nature, people, society: one subject in cycles 1–2, four in cycle 3.
  {
    id: 'nmg',
    code: 'NMG',
    names: {
      'de-CH': 'Natur, Mensch, Gesellschaft',
      'fr-CH': 'Connaissance de l’environnement',
      'it-CH': 'Studio d’ambiente',
      en: 'Nature, people, society',
      rm: 'Natira, uman e societad',
    },
    color: '#218358',
    icon: 'nmg',
    group: 'nature-society',
    years: [1, 6],
  },
  {
    id: 'nt',
    code: 'NT',
    names: {
      'de-CH': 'Natur und Technik',
      'fr-CH': 'Sciences de la nature',
      'it-CH': 'Scienze naturali',
      en: 'Science and technology',
      rm: 'Natira e tecnica',
    },
    color: '#0b7d70',
    icon: 'nt',
    group: 'nature-society',
    years: [7, 9],
  },
  {
    id: 'rzg',
    code: 'RZG',
    names: {
      'de-CH': 'Räume, Zeiten, Gesellschaften',
      'fr-CH': 'Géographie, Histoire',
      'it-CH': 'Geografia, Storia',
      en: 'Geography and history',
      rm: 'Spazis, temps e societads',
    },
    color: '#8f6541',
    icon: 'rzg',
    group: 'nature-society',
    years: [7, 9],
  },
  {
    id: 'wah',
    code: 'WAH',
    names: {
      'de-CH': 'Wirtschaft, Arbeit, Haushalt',
      'fr-CH': 'Économie familiale',
      'it-CH': 'Educazione alimentare',
      en: 'Economy, work, household',
      rm: 'Economia, lavur e tegnairchasa',
    },
    color: '#7cb518',
    icon: 'wah',
    group: 'nature-society',
    years: [7, 9],
  },
  {
    id: 'erg',
    code: 'ERG',
    names: {
      'de-CH': 'Ethik, Religionen, Gemeinschaft',
      'fr-CH': 'Éthique et cultures religieuses',
      'it-CH': 'Etica, religioni, comunità',
      en: 'Ethics and religions',
      rm: 'Etica, religiuns, cuminanza',
    },
    color: '#7a6a50',
    icon: 'erg',
    group: 'nature-society',
    years: [7, 9],
  },
  // Arts, music, sport.
  {
    id: 'bg',
    code: 'BG',
    names: {
      'de-CH': 'Bildnerisches Gestalten',
      'fr-CH': 'Arts visuels',
      'it-CH': 'Educazione visiva',
      en: 'Visual arts',
      rm: 'Art figurativ',
    },
    color: '#a1309b',
    icon: 'bg',
    group: 'arts',
    years: [1, 13],
  },
  {
    id: 'ttg',
    code: 'TTG',
    names: {
      'de-CH': 'Textiles und Technisches Gestalten',
      'fr-CH': 'Activités créatrices et manuelles',
      'it-CH': 'Educazione alle arti plastiche',
      en: 'Textile and technical design',
      rm: 'Art textil e tecnic',
    },
    color: '#946800',
    icon: 'ttg',
    group: 'arts',
    years: [1, 9],
  },
  {
    id: 'music',
    code: 'MU',
    names: {
      'de-CH': 'Musik',
      'fr-CH': 'Musique',
      'it-CH': 'Educazione musicale',
      en: 'Music',
      rm: 'Chant e musica',
    },
    color: '#c2510c',
    icon: 'music',
    group: 'arts',
    years: [1, 13],
  },
  {
    id: 'sport',
    code: 'BS',
    names: {
      'de-CH': 'Bewegung und Sport',
      'fr-CH': 'Éducation physique',
      'it-CH': 'Educazione fisica',
      en: 'Physical education',
      rm: 'Moviment e sport',
    },
    color: '#0277b5',
    icon: 'sport',
    group: 'sport',
    years: [1, 13],
  },
  // Modules.
  {
    id: 'mi',
    code: 'MI',
    names: {
      'de-CH': 'Medien und Informatik',
      'fr-CH': 'Éducation numérique',
      'it-CH': 'Tecnologie e media',
      en: 'Media and computer science',
      rm: 'Medias ed informatica',
    },
    color: '#56657a',
    icon: 'mi',
    group: 'media',
    years: [5, 9],
  },
  {
    id: 'latin',
    code: 'L',
    names: { 'de-CH': 'Latein', 'fr-CH': 'Latin', 'it-CH': 'Latino', en: 'Latin', rm: 'Latin' },
    color: '#8a6a5c',
    icon: 'latin',
    group: 'language',
    years: [7, 13],
  },
  {
    id: 'bo',
    code: 'BO',
    names: {
      'de-CH': 'Berufliche Orientierung',
      'fr-CH': 'Orientation professionnelle',
      'it-CH': 'Orientamento professionale',
      en: 'Career orientation',
      rm: 'Orientaziun professiunala',
    },
    color: '#6e707a',
    icon: 'bo',
    group: 'career',
    years: [7, 9],
  },
]

export function subjectById(id: string): SubjectDef | undefined {
  return SUBJECTS.find((s) => s.id === id)
}

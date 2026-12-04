import type { AreaDef } from '@openmathesis/pack-sdk'

/**
 * First-party mathematics pack (Lehrplan 21). In phase 0 it only declares its
 * subject and the three areas; topics, skills and generators arrive in phase 1
 * through the pack SDK (PLAN.md section 7).
 */
export const MATH_PACK = {
  id: 'math-ch',
  subject: 'math',
  areas: [
    {
      id: 'numbers',
      code: 'MA.1',
      icon: 'area-numbers',
      names: {
        'de-CH': 'Zahl und Variable',
        'fr-CH': 'Nombres et variables',
        'it-CH': 'Numeri e variabili',
        en: 'Numbers and variables',
        rm: 'Dumbers e variablas',
      },
    },
    {
      id: 'shape',
      code: 'MA.2',
      icon: 'area-shape',
      names: {
        'de-CH': 'Form und Raum',
        'fr-CH': 'Formes et espace',
        'it-CH': 'Forme e spazio',
        en: 'Shape and space',
        rm: 'Furma e spazi',
      },
    },
    {
      id: 'quantities',
      code: 'MA.3',
      icon: 'area-quantities',
      names: {
        'de-CH': 'Grössen, Funktionen, Daten und Zufall',
        'fr-CH': 'Grandeurs, fonctions, données et hasard',
        'it-CH': 'Grandezze, funzioni, dati e caso',
        en: 'Quantities, functions, data and chance',
        rm: 'Grondezzas, funcziuns, datas e casualitad',
      },
    },
  ] satisfies AreaDef[],
} as const

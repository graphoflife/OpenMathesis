import { describe, expect, it } from 'vitest'
import { E, LOCALES, rat, type Expr } from '@openmathesis/core'
import { speakMath } from './speech.ts'

const x = E.v('x')
const all = (e: Expr) => LOCALES.map((l) => speakMath(e, l))

describe('speech of Gymnasium notation', () => {
  it('reads n-th roots, with brackets around a compound radicand', () => {
    expect(all(E.root(3, E.num(8)))).toEqual([
      'die dritte Wurzel aus 8',
      'la racine cubique de 8',
      'la radice cubica di 8',
      'the cube root of 8',
      'la ragisch cubica da 8',
    ])
    expect(speakMath(E.root(4, E.add(x, E.num(1))), 'en')).toBe(
      'the fourth root of open bracket x plus 1 close bracket',
    )
    expect(speakMath(E.root(7, x), 'de-CH')).toBe('die 7-te Wurzel aus x')
  })

  it('reads logarithms to a base, base 10 and e by their names', () => {
    expect(all(E.log(2, E.num(32)))).toEqual([
      'Logarithmus zur Basis 2 von 32',
      'logarithme en base 2 de 32',
      'logaritmo in base 2 di 32',
      'log base 2 of 32',
      'logaritmus a basa 2 da 32',
    ])
    expect(speakMath(E.log(10, E.num(1000)), 'de-CH')).toBe('Zehnerlogarithmus von 1000')
    expect(speakMath(E.log(E.EULER, x), 'fr-CH')).toBe('logarithme naturel de x')
    expect(speakMath(E.log(3, E.add(x, E.num(1))), 'it-CH')).toBe(
      'logaritmo in base 3 di aperta parentesi x più 1 chiusa parentesi',
    )
  })

  it('reads f(x), derivatives and inverse functions', () => {
    expect(all(E.apply('f', x))).toEqual(['f von x', 'f de x', 'f di x', 'f of x', 'f da x'])
    expect(all(E.apply('f', E.num(2), { primes: 1 }))).toEqual([
      'f Strich von 2',
      'f prime de 2',
      'f primo di 2',
      'f prime of 2',
      'f strich da 2',
    ])
    expect(all(E.apply('f', x, { primes: 2 }))).toEqual([
      'f zwei Strich von x',
      'f seconde de x',
      'f secondo di x',
      'f double prime of x',
      'f dus strichs da x',
    ])
    expect(all(E.apply('f', x, { inverse: true }))).toEqual([
      'f invers von x',
      'f inverse de x',
      'f inversa di x',
      'f inverse of x',
      'f inversa da x',
    ])
    expect(speakMath(E.apply('sin', E.num(rat(1, 2)), { inverse: true }), 'de-CH')).toBe(
      'Arkussinus von 0 Komma 5',
    )
  })

  it('reads angles in degrees', () => {
    expect(all(E.fn('sin', E.deg(35)))).toEqual([
      'Sinus von 35 Grad',
      'sinus de 35 degrés',
      'seno di 35 gradi',
      'sine of 35 degrees',
      'sinus da 35 grads',
    ])
    expect(speakMath(E.deg(1), 'en')).toBe('1 degree')
  })

  it('reads Greek letters by their names', () => {
    expect(all(E.fn('sin', E.v('α')))).toEqual([
      'Sinus von Alpha',
      'sinus de alpha',
      'seno di alfa',
      'sine of alpha',
      'sinus da alfa',
    ])
    expect(speakMath(E.eq(E.v('φ'), E.deg(30)), 'de-CH')).toBe('Phi gleich 30 Grad')
  })

  it('reads an index after the letter', () => {
    expect(all(E.rel(E.v('β_1'), '=', E.deg(30)))).toEqual([
      'Beta 1 gleich 30 Grad',
      'bêta 1 égale 30 degrés',
      'beta 1 uguale 30 gradi',
      'beta 1 equals 30 degrees',
      'beta 1 egual 30 grads',
    ])
    expect(speakMath(E.v('a_{20}'), 'de-CH')).toBe('a 20')
    expect(speakMath(E.dotted(E.num(6), E.v('A_1')), 'en')).toBe('6 times A 1')
  })

  it('reads integrals and the bracket of the fundamental theorem', () => {
    const body = E.pow(x, 2)
    expect(all(E.integral(body, 'x', E.num(0), E.num(3)))).toEqual([
      'Integral von 0 bis 3 über x hoch 2 dx',
      'intégrale de 0 à 3 de x au carré dx',
      'integrale da 0 a 3 di x al quadrato dx',
      'integral from 0 to 3 of x squared dx',
      'integral da 0 fin 3 da x a la potenza 2 dx',
    ])
    expect(all(E.integral(body))).toEqual([
      'Integral über x hoch 2 dx',
      'intégrale de x au carré dx',
      'integrale di x al quadrato dx',
      'integral of x squared dx',
      'integral da x a la potenza 2 dx',
    ])
    expect(speakMath(E.evalAt(body, E.num(0), E.num(3)), 'en')).toBe(
      'x squared evaluated from 0 to 3',
    )
  })

  it('reads limits, one-sided and at infinity', () => {
    expect(all(E.limit(E.frac(E.num(1), x), 'x', E.INF))).toEqual([
      'Limes für x gegen unendlich von 1 durch x',
      'limite de 1 sur x quand x tend vers l’infini',
      'limite di 1 fratto x per x che tende a infinito',
      'the limit of 1 over x as x approaches infinity',
      'valur limita da 1 tras x per x che tenda a infinit',
    ])
    expect(speakMath(E.limit(x, 'x', E.num(2), 'left'), 'de-CH')).toBe(
      'Limes von links für x gegen 2 von x',
    )
    expect(speakMath(E.limit(x, 'x', E.neg(E.INF), 'right'), 'en')).toBe(
      'the limit of x as x approaches minus infinity from the right',
    )
  })

  it('reads sets and relation chains', () => {
    expect(all(E.set(E.num(2), E.num(3)))).toEqual([
      'Menge mit 2 und 3',
      'ensemble contenant 2 et 3',
      'insieme contenente 2 e 3',
      'the set of 2 and 3',
      'quantitad cun 2 e 3',
    ])
    expect(all(E.set())).toEqual([
      'leere Menge',
      'ensemble vide',
      'insieme vuoto',
      'the empty set',
      'quantitad vida',
    ])
    expect(all(E.rel(x, '≈', E.num(rat(3, 2)), '<', E.num(2)))).toEqual([
      'x ungefähr gleich 1 Komma 5 kleiner als 2',
      'x environ égal à 1 virgule 5 plus petit que 2',
      'x circa uguale a 1 virgola 5 minore di 2',
      'x is approximately 1 point 5 less than 2',
      'x circa egual 1 comma 5 pli pitschen che 2',
    ])
    expect(speakMath(E.chain('=', x, E.num(2)), 'it-CH')).toBe('x uguale 2')
  })

  it('reads the answer box and a negative exponent without brackets', () => {
    expect(all(E.pow(E.num(2), E.BOX))).toEqual([
      '2 hoch Kästchen',
      '2 puissance case',
      '2 elevato alla casella',
      '2 to the power of box',
      '2 a la potenza chaschetta',
    ])
    expect(speakMath(E.pow(E.num(10), E.num(-3)), 'de-CH')).toBe('10 hoch minus 3')
    expect(speakMath(E.pow(E.num(10), E.neg(E.add(x, E.num(1)))), 'de-CH')).toBe(
      '10 hoch Klammer auf minus Klammer auf x plus 1 Klammer zu Klammer zu',
    )
  })
})

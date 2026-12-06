/**
 * Generators of nmg.farm-animals (theory.md sections 4 and 7):
 * - nmg.farm-animals.names.cards: the deck's cards, "what is this?" and
 *   "which picture is …?" (`deckGenerator`, a fact per card).
 * - nmg.farm-animals.products.choose: "Which animal gives milk?" with animal
 *   pictures. Level 1 asks milk and eggs among three animals, level 2 all four
 *   products among three, level 3 among four. Animals that give the product
 *   too (the goat and the sheep give milk, the duck lays eggs, the goat gives
 *   hair for wool) are never wrong options.
 */
import { deckGenerator, defineGenerator, localized, orList } from '@openmathesis/pack-sdk'
import { DECK } from './deck.ts'

export const PRODUCTS = ['milk', 'eggs', 'wool', 'honey'] as const
export type Product = (typeof PRODUCTS)[number]

/** The animal that gives the product, and others that give it too (never a wrong option). */
const GIVES: Readonly<
  Record<Product, { readonly animal: string; readonly also: readonly string[] }>
> = {
  milk: { animal: 'nmg.card.cow', also: ['nmg.card.goat', 'nmg.card.sheep'] },
  eggs: { animal: 'nmg.card.hen', also: ['nmg.card.duck'] },
  wool: { animal: 'nmg.card.sheep', also: ['nmg.card.goat'] },
  honey: { animal: 'nmg.card.bee', also: [] },
}

const card = (id: string) => {
  const c = DECK.cards.find((x) => x.id === id)
  if (!c) throw new Error(`unknown card ${id}`)
  return c
}

export interface ProductsData {
  readonly product: Product
  /** Card ids of the animals shown, in display order. */
  readonly options: readonly string[]
}

const S = 'nmg.farm-animals.products'

export const productsGenerator = defineGenerator<
  ProductsData,
  { b: number; names: ReturnType<typeof localized>; products: readonly Product[]; options: number }
>({
  id: `${S}.choose`,
  skill: S,
  printable: false,
  levels: [
    {
      b: -1,
      products: ['milk', 'eggs'],
      options: 3,
      names: localized(
        'Milch und Eier, drei Tiere',
        'Lait et œufs, trois animaux',
        'Latte e uova, tre animali',
        'Milk and eggs, three animals',
        'Latg ed ovs, trais animals',
      ),
    },
    {
      b: -0.2,
      products: PRODUCTS,
      options: 3,
      names: localized(
        'Alles, drei Tiere',
        'Tout, trois animaux',
        'Tutto, tre animali',
        'Everything, three animals',
        'Tut, trais animals',
      ),
    },
    {
      b: 0.6,
      products: PRODUCTS,
      options: 4,
      names: localized(
        'Alles, vier Tiere',
        'Tout, quatre animaux',
        'Tutto, quattro animali',
        'Everything, four animals',
        'Tut, quatter animals',
      ),
    },
  ],
  generate(level, rng) {
    const product = rng.pick(level.products)
    const { animal, also } = GIVES[product]
    const wrong = DECK.cards.map((c) => c.id).filter((id) => id !== animal && !also.includes(id))
    const options = rng.shuffle([animal, ...rng.sample(wrong, level.options - 1)])
    return { product, options }
  },
  answer: (d) => ({
    kind: 'choice',
    count: d.options.length,
    correct: d.options.indexOf(GIVES[d.product].animal),
  }),
  render(d, t) {
    const names = d.options.map((id) => t.pick(card(id).names))
    const prompt = t.say(`${S}.${d.product}`)
    return {
      text: prompt.text,
      spoken: `${prompt.spoken} ${orList(t.locale, names)}${t.locale === 'fr-CH' ? ' ?' : '?'}`,
      input: {
        kind: 'choice',
        options: names,
        pictures: d.options.map((id) => card(id).picture),
      },
    }
  },
  explain(d, t) {
    const animal = card(GIVES[d.product].animal)
    const fact = t.pick(animal.fact)
    return [
      {
        text: fact,
        spoken: fact,
        scene: {
          type: 'picture',
          pictures: [{ picture: animal.picture }],
          label: t.pick(animal.names),
        },
      },
    ]
  },
  check(d, level) {
    const problems: string[] = []
    const { animal, also } = GIVES[d.product]
    if (!level.products.includes(d.product))
      problems.push(`${d.product} is not asked at this level`)
    if (d.options.length !== level.options) problems.push(`${d.options.length} options`)
    if (d.options.filter((id) => id === animal).length !== 1) problems.push('the animal is missing')
    if (d.options.some((id) => also.includes(id))) problems.push('a wrong option gives it too')
    if (new Set(d.options).size !== d.options.length) problems.push('an animal appears twice')
    return problems
  },
})

export const generators = [deckGenerator(DECK), productsGenerator]

import { ArrowLeft } from 'lucide-react'
import { useState } from 'react'
import { checkAnswer, E, rat, type AnswerSpec, type Locale } from '@openmathesis/core'
import type { InputSpec } from '@openmathesis/pack-sdk'
import { Card, IconButton } from '@openmathesis/ui'
import { AnswerInput, emptyDraft } from '@openmathesis/widgets'
import { ReadAloud } from '../../components/ReadAloud.tsx'
import { Page, TopBar } from '../../components/Page.tsx'
import { useLocale, useT } from '../../i18n/I18nProvider.tsx'
import { goBack } from '../../router.ts'
import styles from './SceneGallery.module.css'

/** One input of every kind with an answer to check against, for design review. */
const EXAMPLES: readonly { input: InputSpec; answer: AnswerSpec }[] = [
  { input: { kind: 'number' }, answer: { kind: 'number', value: rat(13) } },
  {
    input: { kind: 'number', keypad: 'decimal', after: 'Fr.' },
    answer: { kind: 'number', value: rat(745, 100) },
  },
  {
    input: { kind: 'number', keypad: 'signed', before: '$x =$' },
    answer: { kind: 'number', value: rat(-4) },
  },
  {
    input: { kind: 'number', keypad: 'signedDecimal', before: '$t =$' },
    answer: { kind: 'number', value: rat(-5, 2) },
  },
  {
    input: { kind: 'fraction' },
    answer: { kind: 'fraction', value: rat(5, 12), reduced: true },
  },
  {
    input: { kind: 'fraction', mixed: true },
    answer: { kind: 'fraction', value: rat(43, 30), mixed: 'allow' },
  },
  {
    input: { kind: 'quotientRemainder' },
    answer: { kind: 'quotientRemainder', divisor: 5, quotient: 3, remainder: 2 },
  },
  {
    input: { kind: 'number', keypad: 'decimal', unit: { text: 'Fr.', before: true } },
    answer: { kind: 'number', value: rat(1250, 100), places: 2 },
  },
  {
    input: { kind: 'number', unit: { text: 'cm' } },
    answer: { kind: 'number', value: rat(345) },
  },
  {
    input: { kind: 'compound', units: ['m', 'cm'] },
    answer: {
      kind: 'compound',
      parts: [
        { value: 3, unit: 'm' },
        { value: 45, unit: 'cm' },
      ],
    },
  },
  {
    input: { kind: 'compound', units: ['x', 'y', 'z'], layout: 'vector' },
    answer: {
      kind: 'compound',
      parts: [
        { value: 3, unit: 'x' },
        { value: -1, unit: 'y' },
        { value: 2, unit: 'z' },
      ],
    },
  },
  {
    input: { kind: 'point' },
    answer: { kind: 'point', x: -2, y: 4.5 },
  },
  {
    input: { kind: 'choice', options: ['$\\frac{2}{10}$', '$\\frac{5}{12}$', '$\\frac{2}{24}$'] },
    answer: { kind: 'choice', count: 3, correct: 1 },
  },
  {
    input: { kind: 'expression', variables: ['x'] },
    answer: {
      kind: 'expression',
      value: E.add(E.mul(E.num(5), E.v('x')), E.num(3)),
      collected: true,
    },
  },
  // Words in a target language (Dutch): the same in every app language.
  {
    input: { kind: 'text', lang: 'nl-NL' },
    answer: {
      kind: 'text',
      accept: ['het huis'],
      article: { article: 'het', word: 'huis', articles: ['de', 'het'], tag: 'nl.example.article' },
    },
  },
  {
    input: { kind: 'tiles', tiles: ['woon', 'Utrecht', 'wohne', 'Ik', 'in'], lang: 'nl-NL' },
    answer: {
      kind: 'tiles',
      tiles: ['woon', 'Utrecht', 'wohne', 'Ik', 'in'],
      accept: [
        ['Ik', 'woon', 'in', 'Utrecht'],
        ['In', 'Utrecht', 'woon', 'ik'],
      ],
    },
  },
]

/** Words of the picture examples, in every locale (Romansh AI-written, gate G4). */
const WORDS: Record<
  Locale,
  Record<
    | 'cow'
    | 'hen'
    | 'pig'
    | 'bee'
    | 'carrot'
    | 'apple'
    | 'potato'
    | 'cherries'
    | 'ground'
    | 'tree'
    | 'egg'
    | 'chick',
    string
  >
> = {
  'de-CH': {
    cow: 'Kuh',
    hen: 'Huhn',
    pig: 'Schwein',
    bee: 'Biene',
    carrot: 'Karotte',
    apple: 'Apfel',
    potato: 'Kartoffel',
    cherries: 'Kirschen',
    ground: 'Im Boden',
    tree: 'Am Baum',
    egg: 'Ei',
    chick: 'Küken',
  },
  'fr-CH': {
    cow: 'vache',
    hen: 'poule',
    pig: 'cochon',
    bee: 'abeille',
    carrot: 'carotte',
    apple: 'pomme',
    potato: 'pomme de terre',
    cherries: 'cerises',
    ground: 'Dans la terre',
    tree: 'Sur l’arbre',
    egg: 'œuf',
    chick: 'poussin',
  },
  'it-CH': {
    cow: 'mucca',
    hen: 'gallina',
    pig: 'maiale',
    bee: 'ape',
    carrot: 'carota',
    apple: 'mela',
    potato: 'patata',
    cherries: 'ciliegie',
    ground: 'Nella terra',
    tree: 'Sull’albero',
    egg: 'uovo',
    chick: 'pulcino',
  },
  en: {
    cow: 'cow',
    hen: 'hen',
    pig: 'pig',
    bee: 'bee',
    carrot: 'carrot',
    apple: 'apple',
    potato: 'potato',
    cherries: 'cherries',
    ground: 'In the ground',
    tree: 'On a tree',
    egg: 'egg',
    chick: 'chick',
  },
  rm: {
    cow: 'vatga',
    hen: 'gaglina',
    pig: 'portg',
    bee: 'avieul',
    carrot: 'carotta',
    apple: 'mail',
    potato: 'tartuffel',
    cherries: 'tschareschas',
    ground: 'En il terren',
    tree: 'Sin la planta',
    egg: 'ov',
    chick: 'pulschain',
  },
}

/** Picture options, sort and order (NMG, years 1–2), in the locale. */
function pictureExamples(locale: Locale): { input: InputSpec; answer: AnswerSpec }[] {
  const w = WORDS[locale]
  const item = (name: keyof typeof w) => ({ label: w[name], picture: name })
  return [
    {
      input: {
        kind: 'choice',
        options: [w.hen, w.cow, w.pig, w.bee],
        pictures: ['hen', 'cow', 'pig', 'bee'],
      },
      answer: { kind: 'choice', count: 4, correct: 1 },
    },
    {
      input: {
        kind: 'sort',
        items: [item('carrot'), item('apple'), item('potato'), item('cherries')],
        groups: [{ label: w.ground }, { label: w.tree, picture: 'tree' }],
      },
      answer: { kind: 'sort', groups: [0, 1, 0, 1] },
    },
    {
      input: { kind: 'order', items: [item('hen'), item('egg'), item('chick')] },
      answer: { kind: 'order', order: [1, 2, 0] },
    },
  ]
}

/** #/dev/inputs: every answer input with its keypad, the draft it produces and the verdict. */
export function InputGallery() {
  const t = useT()
  const locale = useLocale()
  return (
    <Page>
      <TopBar
        start={
          <IconButton
            label={t('common.back')}
            icon={<ArrowLeft aria-hidden="true" />}
            onClick={() => goBack()}
          />
        }
        end={<ReadAloud text={t('dev.inputs.subtitle')} />}
      />
      <h1 className={styles.title}>{t('dev.inputs.title')}</h1>
      <p className={styles.subtitle}>{t('dev.inputs.subtitle')}</p>
      <div className={styles.grid}>
        {[...EXAMPLES, ...pictureExamples(locale)].map((example, i) => (
          <Example key={`${locale}-${i}`} {...example} />
        ))}
      </div>
    </Page>
  )
}

function Example({ input, answer }: { input: InputSpec; answer: AnswerSpec }) {
  const locale = useLocale()
  const [draft, setDraft] = useState(() => emptyDraft(input))
  const [verdict, setVerdict] = useState('')
  return (
    <Card padding="lg" className={styles.card}>
      <AnswerInput
        spec={input}
        locale={locale}
        value={draft}
        onChange={(d) => {
          setDraft(d)
          setVerdict('')
        }}
        onSubmit={() => setVerdict(JSON.stringify(checkAnswer(answer, draft)))}
      />
      <p className={styles.caption}>
        <code>{JSON.stringify(draft)}</code>
        {verdict ? (
          <>
            <br />
            <code>{verdict}</code>
          </>
        ) : null}
      </p>
    </Card>
  )
}

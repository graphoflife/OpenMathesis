/**
 * One problem from the first look to its result (PLAN.md 7.3, 7.4, 9): what an answer leads to, the
 * second attempt, the help and the question whether handwriting was read right. Every step is a
 * function from one state to the next; `ProblemView` shows the state and reports `result`.
 */
import type { AnswerInput as Draft, FormIssue, TypoSpot, Verdict } from '@openmathesis/core'
import {
  answerWords,
  asChoice,
  checkProblem,
  escapeRich,
  explainInstance,
  feedbackFor,
  noteSaid,
  problemOf,
  type AnyGenerator,
  type InputSpec,
  type Instance,
  type Problem,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { emptyDraft, isDraftReady } from '@openmathesis/widgets'
import { foreignWords } from './autoSpeak.ts'
import type { ProblemResult } from './engine.ts'

export type Feedback =
  /**
   * `words`: the problem's words in a target language, marked (`⟦nl-NL|het huis⟧`): the
   * right answer when it is in that language, else the words of the prompt. Shown with a
   * speaker that reads only them. `note`: what to notice, e.g. the accents left out.
   */
  | { kind: 'correct'; words?: string; note?: Said }
  /** `typo`: where a typed word is one letter off; `lang` is its language. */
  | { kind: 'form'; issue: FormIssue; typo?: TypoSpot; lang?: string }
  | { kind: 'unreadable' }
  /** `words`: only the prompt's target-language words, so the answer is not given away. */
  | { kind: 'retry'; said?: Said; words?: string }
  | { kind: 'reveal'; said?: Said; words?: string }
  | { kind: 'noted' }
  /** A handwritten answer is wrong: was it read right? */
  | { kind: 'confirmRead'; shown: string }
  | { kind: 'misread' }

export interface Help {
  readonly open: boolean
  readonly hints: number
  readonly steps: number
}

/** What stays the same while a problem is on screen. */
export interface ProblemSetup {
  readonly gen: AnyGenerator
  readonly instance: Instance
  readonly toolkit: Toolkit
  readonly problem: Problem
  /** A written-answer problem turned into multiple choice (half the evidence). */
  readonly asOptions: boolean
  readonly hints: readonly Said[]
  readonly steps: readonly Step[]
  /** One answer, no second attempt, neutral feedback (8.5). */
  readonly calibration: boolean
  /** The language a typed answer is in, for a language pack. */
  readonly answerLang: string | undefined
  /** The words of the prompt in a target language, marked. */
  readonly promptWords: string
  /** The right answer in a target language, marked; empty when it is not in one. */
  readonly answer: string
}

export interface ProblemState {
  readonly shownAt: number
  readonly draft: Draft
  /** Time to the first answer that counted; absent before it. */
  readonly firstMs?: number
  /** Misconception tag of the first wrong answer that has one. */
  readonly bug?: string
  readonly feedback?: Feedback
  readonly help: Help
  /** The student was already asked whether the handwriting was read right (once per problem). */
  readonly misreadUsed: boolean
  /** Set once the problem is over. */
  readonly result?: ProblemResult
}

export function setupProblem(
  gen: AnyGenerator,
  instance: Instance,
  toolkit: Toolkit,
  options: { choice: boolean; calibration: boolean; lang?: string | undefined },
): ProblemSetup {
  const written = problemOf(gen, instance, toolkit)
  const choices = options.choice ? asChoice(written, toolkit, instance.seed) : undefined
  const problem = choices ?? written
  const { input, spoken } = problem.prompt
  return {
    gen,
    instance,
    toolkit,
    problem,
    asOptions: choices !== undefined,
    hints: gen.hints?.(instance.data, toolkit) ?? [],
    steps: explainInstance(gen, instance, toolkit),
    calibration: options.calibration,
    answerLang: input.kind === 'text' || input.kind === 'tiles' ? input.lang : options.lang,
    promptWords: foreignWords(spoken),
    answer: answerWords(problem),
  }
}

/** `guided`: the help is open from the start with the first hint, or else the first step. */
export function startProblem(
  { problem, hints, steps }: ProblemSetup,
  guided: boolean,
  now: number,
): ProblemState {
  const help: Help =
    guided && hints.length > 0
      ? { open: true, hints: 1, steps: 0 }
      : guided && steps.length > 0
        ? { open: true, hints: 0, steps: 1 }
        : { open: false, hints: 0, steps: 0 }
  return { shownAt: now, draft: emptyDraft(problem.prompt.input), help, misreadUsed: false }
}

/** Before the first answer that counts: only then may the problem be skipped. */
export const isUntried = (state: ProblemState): boolean => state.firstMs === undefined

/** The answer changed; a remark about what was written is out of date. */
export function editAnswer(state: ProblemState, draft: Draft): ProblemState {
  const kind = state.feedback?.kind
  return kind === 'form' || kind === 'unreadable' || kind === 'misread'
    ? { ...state, draft, feedback: undefined }
    : { ...state, draft }
}

/** An answer typed by a helper beside the input (the world's coins, basket, scales). */
export function fillAnswer(state: ProblemState, text: string): ProblemState {
  return { ...state, draft: { kind: 'text', text }, feedback: undefined }
}

/** "Prüfen": a remark on the form, the question whether handwriting was read right, or a verdict. */
export function checkAnswer(
  setup: ProblemSetup,
  state: ProblemState,
  byPen: boolean,
  now: number,
): ProblemState {
  if (state.result || !isDraftReady(state.draft)) return state
  const { problem, answerLang } = setup
  const verdict = checkProblem(problem, state.draft)
  if (verdict.verdict === 'wrongForm') {
    const typo = verdict.typo ? { typo: verdict.typo, lang: answerLang } : {}
    return { ...state, feedback: { kind: 'form', issue: verdict.issue, ...typo } }
  }
  if (verdict.verdict === 'unreadable') return { ...state, feedback: { kind: 'unreadable' } }
  if (verdict.verdict !== 'correct' && byPen && !state.misreadUsed) {
    const shown = shownAnswer(state.draft, problem.prompt.input)
    return { ...state, feedback: { kind: 'confirmRead', shown } }
  }
  return judge(setup, state, verdict, now)
}

/** "Ja, richtig gelesen": the handwritten answer counts as it stands. */
export function readRight(setup: ProblemSetup, state: ProblemState, now: number): ProblemState {
  return judge(setup, state, checkProblem(setup.problem, state.draft), now)
}

/** The student says the handwriting was misread: nothing is counted, they correct it. */
export function misread(state: ProblemState): ProblemState {
  return { ...state, misreadUsed: true, feedback: { kind: 'misread' } }
}

/** "Noch nicht gelernt" in the level check. */
export function notLearned(setup: ProblemSetup, state: ProblemState, now: number): ProblemState {
  return state.result ? state : settle(setup, state, 'missed', now, { notLearned: true })
}

/** The help opens with the first hint, or closes; what was seen stays seen. */
export function toggleHelp({ hints }: ProblemSetup, state: ProblemState): ProblemState {
  const { help } = state
  return {
    ...state,
    help: help.open
      ? { ...help, open: false }
      : { ...help, open: true, hints: Math.max(help.hints, hints.length > 0 ? 1 : 0) },
  }
}

/** The answer counts: right, a second attempt, or the solution. */
function judge(
  setup: ProblemSetup,
  before: ProblemState,
  verdict: Verdict,
  now: number,
): ProblemState {
  const { gen, instance, toolkit, answerLang, promptWords, answer, calibration, steps } = setup
  const untried = isUntried(before)
  const state = { ...before, firstMs: before.firstMs ?? now - before.shownAt }
  const heard = answer || promptWords
  if (verdict.verdict === 'correct') {
    const note = verdict.note ? noteSaid(verdict.note, answerLang, toolkit.locale) : undefined
    const words = heard ? { words: heard } : {}
    const feedback: Feedback = { kind: 'correct', ...words, ...(note ? { note } : {}) }
    const result = untried && state.help.steps === 0 ? 'first' : 'second'
    return settle(setup, { ...state, feedback }, result, now)
  }
  const bug = state.bug ?? (verdict.verdict === 'bug' ? verdict.tag : undefined)
  const tried = bug === undefined ? state : { ...state, bug }
  if (calibration) return settle(setup, { ...tried, feedback: { kind: 'noted' } }, 'missed', now)
  const said = feedbackFor(gen, verdict, instance.data, toolkit, answerLang)
  if (untried) {
    const words = promptWords ? { words: promptWords } : {}
    return { ...tried, feedback: { kind: 'retry', said, ...words } }
  }
  const over = settle(setup, tried, 'missed', now)
  // The reveal shows every step; that is no help the student asked for, so it comes after settling.
  return {
    ...over,
    feedback: { kind: 'reveal', said, ...(heard ? { words: heard } : {}) },
    help: { ...over.help, open: true, steps: steps.length },
  }
}

function settle(
  { asOptions }: ProblemSetup,
  state: ProblemState,
  result: ProblemResult['result'],
  now: number,
  extra: Pick<ProblemResult, 'notLearned'> = {},
): ProblemState {
  return {
    ...state,
    result: {
      result,
      hints: state.help.hints,
      solution: state.help.steps > 0,
      ms: state.firstMs ?? now - state.shownAt,
      ...(state.bug ? { bug: state.bug } : {}),
      ...(asOptions ? { choice: true } : {}),
      ...extra,
    },
  }
}

/** A draft as rich text, the way the pen reading showed it, with the input's units. */
export function shownAnswer(draft: Draft, input?: InputSpec): string {
  switch (draft.kind) {
    case 'text': {
      const text = /[\\^{]/.test(draft.text) ? `$${draft.text}$` : draft.text
      const unit = input?.kind === 'number' ? input.unit : undefined
      if (!unit) return text
      return unit.before ? `${escapeRich(unit.text)} ${text}` : `${text} ${escapeRich(unit.text)}`
    }
    case 'fraction':
      return `$${draft.whole ?? ''}\\frac{${draft.num}}{${draft.den}}$`
    case 'quotientRemainder':
      return `${draft.quotient} R ${draft.remainder}`
    case 'point':
      return `(${draft.x} | ${draft.y})`
    case 'compound': {
      const units = input?.kind === 'compound' ? input.units : []
      if (input?.kind === 'compound' && input.layout === 'vector') {
        return `$\\begin{pmatrix}${draft.parts.join('\\\\')}\\end{pmatrix}$`
      }
      return draft.parts
        .map((part, i) => [part, units[i] ? escapeRich(units[i]) : ''].filter(Boolean).join(' '))
        .join(' ')
    }
    case 'sort': {
      // "Im Boden: Karotte, Kartoffel; Am Baum: Apfel", groups in their order.
      if (input?.kind !== 'sort') return ''
      return input.groups
        .map((group, g) => {
          const members = input.items.filter((_, i) => draft.groups[i] === g)
          return members.length ? `${group.label}: ${members.map((m) => m.label).join(', ')}` : ''
        })
        .filter(Boolean)
        .join('; ')
    }
    case 'order':
      if (input?.kind !== 'order') return ''
      return draft.order.map((i) => input.items[i]?.label ?? '').join(' → ')
    case 'tiles':
      if (input?.kind !== 'tiles') return ''
      return escapeRich(draft.order.map((i) => input.tiles[i] ?? '').join(' '))
    case 'choice':
      return ''
  }
}

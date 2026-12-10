/**
 * Multiplying and dividing negative numbers, mixed calculations and rational numbers
 * (theory.md). `int.muldiv`: the four stages of section 3 (positive times negative, negative
 * times negative, division and the missing factor, more factors with tens and zero), "sign
 * first, then size" (section 5). `int.mixed` and `rat.ops`: calculation trees (calc.ts), one
 * operation per step in the order of section 5, the bug rules of section 6.
 *
 * Answers of `rat.ops` (fraction boxes take no minus sign): items with fractions or mixed
 * numbers are answered as a term (`expression`), so −1/4 is typed with its sign;
 * items with decimals are a number when the result is whole and a choice otherwise (no keypad
 * has both the minus key and the decimal separator yet).
 */
export { intMulDivGenerator } from './muldiv.ts'
export { intMixedGenerator } from './mixed.ts'
export { ratOpsGenerator } from './rat-ops.ts'

/**
 * Generators of qty.money (theory.md sections 3–7), in teaching order:
 * - count20: franc coins to 10 Fr., coins and notes to 20 Fr., which purse holds more, lay an amount.
 * - count100: whole francs to 100 Fr., rappen to 1 Fr., missing to 1 Fr. / 10 Fr., francs and rappen.
 * - change: whole francs, price with rappen, two things, three things from 50 or 100 Fr.
 * - convert: Fr. → Rp., Rp. → Fr., amounts with a zero, which amount is the same.
 */
import { qtyMoneyChangeGenerator } from './change.ts'
import { qtyMoneyConvertGenerator } from './convert.ts'
import { qtyMoneyCount100Generator, qtyMoneyCount20Generator } from './count.ts'

export {
  qtyMoneyChangeGenerator,
  qtyMoneyConvertGenerator,
  qtyMoneyCount100Generator,
  qtyMoneyCount20Generator,
}

export const generators = [
  qtyMoneyCount20Generator,
  qtyMoneyCount100Generator,
  qtyMoneyChangeGenerator,
  qtyMoneyConvertGenerator,
]

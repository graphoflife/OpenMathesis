/**
 * Native situations of the village: generators for math skills, framed for a
 * station (docs/specs/world-pack.md, "Situations"). One file per station or group.
 */
import type { AnySituation } from '@openmathesis/world'
import { mergeMessages, type Messages } from '@openmathesis/pack-sdk'
import { BAKERY_MESSAGES, BAKERY_SITUATIONS } from './bakery.ts'
import { FARM_MESSAGES, FARM_SITUATIONS } from './farm.ts'
import { HOME_MESSAGES, HOME_SITUATIONS } from './home.ts'
import { MONEY_MESSAGES, MONEY_SITUATIONS } from './money.ts'
import { PLAYGROUND_MESSAGES, PLAYGROUND_SITUATIONS } from './playground.ts'
import { COMMON_MESSAGES } from './shared.ts'
import { SHOP_MESSAGES, SHOP_SITUATIONS } from './shop.ts'
import { TILL_MESSAGES, TILL_SITUATIONS } from './till.ts'

export const SITUATIONS: readonly AnySituation[] = [
  ...SHOP_SITUATIONS,
  ...TILL_SITUATIONS,
  ...MONEY_SITUATIONS,
  ...HOME_SITUATIONS,
  ...BAKERY_SITUATIONS,
  ...FARM_SITUATIONS,
  ...PLAYGROUND_SITUATIONS,
]

export const SITUATION_MESSAGES: Messages = mergeMessages(
  COMMON_MESSAGES,
  SHOP_MESSAGES,
  TILL_MESSAGES,
  MONEY_MESSAGES,
  HOME_MESSAGES,
  BAKERY_MESSAGES,
  FARM_MESSAGES,
  PLAYGROUND_MESSAGES,
)

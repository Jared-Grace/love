import { list_size } from "./list_size.mjs";
import { less_than } from "./less_than.mjs";
import { g_profiles_dealt } from "./g_profiles_dealt.mjs";
import { list_concat } from "./list_concat.mjs";
import { list_take } from "./list_take.mjs";
export function g_profiles_dealt_rounds(deck, count, next) {
  "The people a run writes, dealt in whole rounds of the deck so that adding people never changes anybody already dealt.";
  "EVERY ROUND IS DEALT AT THE DECK'S FULL SIZE, and that is the whole point. The deal weights each card by what the cast is still owed, and what it is owed is worked out from the size being dealt - so a deal sized to the cast re-deals everybody whenever the sermon count grows, and every arc already written then describes a stranger. Dealt at a size that never moves, person N depends only on the cards drawn before N.";
  "A ROUND USES EVERY CARD ONCE, so nobody repeats within a round and the spread lands on its targets at the end of each round. Past the first round the deck is dealt again, so two people may share every fact; that is the price of a cast bigger than the deck, and it is paid only by the people past the deck's size.";
  "One generator runs through every round, so round two follows from round one exactly as each card follows from the one before.";
  let size = list_size(deck);
  let dealt = [];
  while (less_than(list_size(dealt), count)) {
    let round_index = g_profiles_dealt(deck, size, next);
    dealt = list_concat(dealt, round_index);
  }
  let r = list_take(dealt, count);
  return r;
}

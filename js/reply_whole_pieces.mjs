import { reply_pieces_counted } from "./reply_pieces_counted.mjs";
import { reply_cheapest_per_position_fewest_pieces } from "./reply_cheapest_per_position_fewest_pieces.mjs";
import { reply_once_or_more } from "./reply_once_or_more.mjs";
import { reply_last } from "./reply_last.mjs";
import { reply_sequence } from "./reply_sequence.mjs";
export function reply_whole_pieces(choices) {
  "A whole message read as one or more pieces, each piece one of the given choices, ending at the message's end - so a message with any stretch no choice reads is read as nothing at all.";
  let counted = reply_pieces_counted(choices);
  let cheapest = reply_cheapest_per_position_fewest_pieces(counted);
  let room = reply_once_or_more(cheapest);
  let last = reply_last();
  let whole = reply_sequence([room, last]);
  return whole;
}

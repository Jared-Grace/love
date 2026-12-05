import { reply_cheapest_per_position_fewest_pieces } from "./reply_cheapest_per_position_fewest_pieces.mjs";
import { reply_outputs_mapped } from "./reply_outputs_mapped.mjs";
import { list_unique } from "./list_unique.mjs";
import { reply_prayers_closed } from "./reply_prayers_closed.mjs";
import { reply_bible_references_closed } from "./reply_bible_references_closed.mjs";
export function app_shared_message_reply_choices_closed(read_whole) {
  "A reading of a whole message, finished into the reply rules: its cheapest reading kept, each thing said once, prayers and Bible references closed.";
  let with_repeats = reply_cheapest_per_position_fewest_pieces(read_whole);
  let said_once = reply_outputs_mapped(with_repeats, list_unique);
  let prayed = reply_prayers_closed(said_once);
  let r = reply_bible_references_closed(prayed);
  return r;
}

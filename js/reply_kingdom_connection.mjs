import { reply_optional } from "./reply_optional.mjs";
import { reply_phrase_you } from "./reply_phrase_you.mjs";
import { reply_sequence } from "./reply_sequence.mjs";
import { reply_prayer_will_done } from "./reply_prayer_will_done.mjs";
import { reply_on_match_prayer } from "./reply_on_match_prayer.mjs";
export function reply_kingdom_connection() {
  "Somebody saying the Lord convicted them to build a kingdom connection with you. It is answered by praying that the LORD's will be done, in the one prayer that closes the reply.";
  '★ THE SAME PRAYER LINE A VISIT IS ANSWERED WITH (human, 2026-12-05: "reuse DRY reply lord have will done"). Whether the connection grows is the LORD\'s to decide, so the reply neither agrees nor declines - it asks for His will.';
  "★ THESE ARE THE WORDS A REAL MESSAGE USED, with 'the' before Lord allowed. Other ways of saying this are added when somebody really says them, not guessed at here.";
  let o_the = reply_optional("the");
  let you = reply_phrase_you();
  let said = reply_sequence([
    "i",
    "got",
    "the",
    "conviction",
    "from",
    o_the,
    "lord",
    "to",
    "develop",
    "the",
    "kingdom",
    "connection",
    "with",
    you,
  ]);
  let will_done = reply_prayer_will_done();
  let prayed = reply_on_match_prayer(said, will_done);
  return prayed;
}

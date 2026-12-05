import { reply_phrase_you } from "./reply_phrase_you.mjs";
import { reply_sequence } from "./reply_sequence.mjs";
import { reply_response_call_if_god_wills } from "./reply_response_call_if_god_wills.mjs";
import { messenger_calendar_link_code } from "./messenger_calendar_link_code.mjs";
import { reply_on_match_outputs_codes_multiple } from "./reply_on_match_outputs_codes_multiple.mjs";
export function reply_call_pray_asked() {
  "Somebody asking for a call with you to pray together. It is answered that a call can be had if God wills, and keeps a note that their own booking link goes after it.";
  "★ THE LINK IS NOT IN THE WORDS. Each person gets their own booking link, and only a Messenger reply can make one, so the rule keeps the code word for it and the Messenger draft puts the link in. The message app, which makes no links, says only the first line.";
  "★ THESE ARE THE WORDS A REAL MESSAGE USED. Other ways of asking for a call are added when somebody really says them, not guessed at here.";
  let you = reply_phrase_you();
  let asked = reply_sequence([
    "i",
    "want",
    "to",
    "do",
    "a",
    "call",
    "with",
    you,
    "in",
    "which",
    "we",
    "pray",
    "together",
  ]);
  let said = reply_response_call_if_god_wills();
  let code = messenger_calendar_link_code();
  let answered = reply_on_match_outputs_codes_multiple(asked, [said], [code]);
  return answered;
}

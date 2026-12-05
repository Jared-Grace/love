import { app_shared_message_reply_choices_main } from "./app_shared_message_reply_choices_main.mjs";
import { reply_whole_pieces } from "./reply_whole_pieces.mjs";
import { app_shared_message_reply_choices_closed } from "./app_shared_message_reply_choices_closed.mjs";
export function messenger_reply_choices_whole() {
  "The reply rules with no second reading: a message answers only when every part of it is one the rules know, and otherwise reads as nothing.";
  '★ NOTHING IS PASSED OVER (human, 2026-12-05: "each part of his message needs to have handling - the reply generator should reject if unrecognized part"). The message app\'s rules read again skipping what they do not know and say so beside the reply; a Messenger reply is drafted for one person who is waiting on it, so a part nobody handled must stop the draft rather than be skipped.';
  let main = app_shared_message_reply_choices_main();
  let read_whole = reply_whole_pieces(main);
  let r = app_shared_message_reply_choices_closed(read_whole);
  return r;
}

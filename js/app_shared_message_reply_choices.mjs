import { app_shared_message_reply_choices_main } from "./app_shared_message_reply_choices_main.mjs";
import { reply_whole_english_otherwise_skipping } from "./reply_whole_english_otherwise_skipping.mjs";
import { app_shared_message_reply_choices_closed } from "./app_shared_message_reply_choices_closed.mjs";
export function app_shared_message_reply_choices() {
  let choices_main = app_shared_message_reply_choices_main();
  let read_whole = reply_whole_english_otherwise_skipping(choices_main);
  let r = app_shared_message_reply_choices_closed(read_whole);
  return r;
}

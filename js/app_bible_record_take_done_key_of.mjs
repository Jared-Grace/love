import { arguments_assert } from "./arguments_assert.mjs";
import { text_combine } from "./text_combine.mjs";
export function app_bible_record_take_done_key_of(key) {
  "What a passage is remembered as recorded under, on the phone, once its video has been taken off the phone: the key its video was kept under, with done in place of the kind (human 2026-12-16: deleting videos should still keep progress of what was there). Read off the key rather than the chapter and verses, because what takes videos off the phone walks the keys and nothing else.";
  arguments_assert(arguments, 1);
  let dot = key.lastIndexOf(".");
  let bare = key.slice(0, dot + 1);
  let done = text_combine(bare, "done");
  return done;
}

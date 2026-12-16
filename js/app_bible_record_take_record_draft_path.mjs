import { subtract } from "./subtract.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { text_includes } from "./text_includes.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { app_bible_record_draft_path_of } from "./app_bible_record_draft_path_of.mjs";
export function app_bible_record_take_record_draft_path(record) {
  "Where the backup of an unsent take kept on this phone goes in storage, read off the key it is kept under - so a take from another project lands in that project and not the one chosen now - and its ending off the kind of video it is.";
  arguments_assert(arguments, 1);
  let kept_ending = ".take";
  let key = property_get(record, "key");
  let taken = property_get(record, "value");
  let mp = text_includes(taken.type, "mp4");
  let extension = mp ? "mp4" : "webm";
  let difference = subtract(key.length, kept_ending.length);
  let bare = key.slice(0, difference);
  let sent_path = text_combine_multiple([bare, ".", extension]);
  let path = app_bible_record_draft_path_of(sent_path);
  return path;
}

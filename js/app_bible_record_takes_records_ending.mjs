import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { text_ends_with } from "./text_ends_with.mjs";
import { list_filter } from "./list_filter.mjs";
export function app_bible_record_takes_records_ending(records, ending) {
  "$plain ending";
  "The records kept under a key with this ending - .take for an unsent take, .sent for the copy of a sent one.";
  arguments_assert(arguments, 2);
  function ends(record) {
    let key = property_get(record, "key");
    let b = text_ends_with(key, ending);
    return b;
  }
  let r = list_filter(records, ends);
  return r;
}

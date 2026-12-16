import { arguments_assert } from "./arguments_assert.mjs";
import { app_bible_record_takes_indexeddb_name } from "./app_bible_record_takes_indexeddb_name.mjs";
import { app_bible_record_takes_indexeddb_store } from "./app_bible_record_takes_indexeddb_store.mjs";
import { property_get } from "./property_get.mjs";
import { app_bible_record_take_done_key_of } from "./app_bible_record_take_done_key_of.mjs";
import { indexeddb_key_put } from "./indexeddb_key_put.mjs";
import { indexeddb_key_delete } from "./indexeddb_key_delete.mjs";
export async function app_bible_record_take_record_free(record) {
  "Takes one video kept on this phone off it, leaving the mark that its passage was recorded, and answers how much room it held. The mark goes in first, so a phone that stops between the two still remembers the passage.";
  arguments_assert(arguments, 1);
  let name = app_bible_record_takes_indexeddb_name();
  let store = app_bible_record_takes_indexeddb_store();
  let key = property_get(record, "key");
  let taken = property_get(record, "value");
  let done_key = app_bible_record_take_done_key_of(key);
  await indexeddb_key_put(name, store, done_key, true);
  await indexeddb_key_delete(name, store, key);
  let size = taken.size;
  return size;
}

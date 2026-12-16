import { subtract } from "./subtract.mjs";
import { less_than } from "./less_than.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { app_bible_record_takes_indexeddb_name } from "./app_bible_record_takes_indexeddb_name.mjs";
import { app_bible_record_takes_indexeddb_store } from "./app_bible_record_takes_indexeddb_store.mjs";
import { indexeddb_database_open } from "./indexeddb_database_open.mjs";
import { indexeddb_get_all_backend } from "./indexeddb_get_all_backend.mjs";
import { property_get } from "./property_get.mjs";
import { indexeddb_key_put } from "./indexeddb_key_put.mjs";
import { app_bible_record_take_done_key_of } from "./app_bible_record_take_done_key_of.mjs";
import { indexeddb_key_delete } from "./indexeddb_key_delete.mjs";
import { text_ends_with } from "./text_ends_with.mjs";
import { list_filter } from "./list_filter.mjs";
import { text_includes } from "./text_includes.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { app_bible_record_draft_path_of } from "./app_bible_record_draft_path_of.mjs";
import { list_map } from "./list_map.mjs";
import { app_bible_record_drafts_stored_sizes } from "./app_bible_record_drafts_stored_sizes.mjs";
import { list_size } from "./list_size.mjs";
import { list_get } from "./list_get.mjs";
import { null_is } from "./null_is.mjs";
import { equal } from "./equal.mjs";
export async function app_bible_record_takes_uploaded_free() {
  "Takes off the phone every video that is safely in storage - every project, every chapter - and answers {freed, bytes}: how many went and how much room they held (human 2026-12-16: settings should have a button to delete videos locally that have already been uploaded). Each passage is remembered as recorded, so the lists stay green, and opening it fetches its video from storage again. The caller signs in first.";
  "A KEPT TAKE GOES ONLY WHEN STORAGE HOLDS A BACKUP THE SAME SIZE - the same test Back up uses to skip one - so a backup cut short by a lost connection, or none at all, keeps the phone's copy. A sent take's copy here is only ever a copy of what storage holds, so it always goes.";
  arguments_assert(arguments, 0);
  let name = app_bible_record_takes_indexeddb_name();
  let store = app_bible_record_takes_indexeddb_store();
  async function open() {
    let db = await indexeddb_database_open(name, store);
    return db;
  }
  let records = await indexeddb_get_all_backend(open, store);
  let freed = 0;
  let bytes = 0;
  async function free(record) {
    let key = property_get(record, "key");
    let taken = property_get(record, "value");
    let key2 = app_bible_record_take_done_key_of(key);
    await indexeddb_key_put(name, store, key2, true);
    await indexeddb_key_delete(name, store, key);
    freed += 1;
    bytes += taken.size;
  }
  function sent(record) {
    let key = property_get(record, "key");
    let b = text_ends_with(key, ".sent");
    return b;
  }
  let sents = list_filter(records, sent);
  for (let record of sents) {
    await free(record);
  }
  let kept_ending = ".take";
  function kept(record) {
    let key = property_get(record, "key");
    let b = text_ends_with(key, kept_ending);
    return b;
  }
  let takes = list_filter(records, kept);
  function path_of(record) {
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
  let paths = list_map(takes, path_of);
  let sizes = await app_bible_record_drafts_stored_sizes(paths);
  let total = list_size(takes);
  for (let index = 0; less_than(index, total); index++) {
    let record = list_get(takes, index);
    let answer = list_get(sizes, index);
    if (null_is(answer)) {
      continue;
    }
    let stored = property_get(answer, "stored");
    let taken = property_get(record, "value");
    if (equal(stored, taken.size)) {
      await free(record);
    }
  }
  let r = {
    freed,
    bytes,
  };
  return r;
}

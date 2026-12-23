import { arguments_assert } from "./arguments_assert.mjs";
import { app_bible_record_takes_indexeddb_name } from "./app_bible_record_takes_indexeddb_name.mjs";
import { app_bible_record_takes_indexeddb_store } from "./app_bible_record_takes_indexeddb_store.mjs";
import { app_bible_record_storage_done_keys } from "./app_bible_record_storage_done_keys.mjs";
import { indexeddb_keys } from "./indexeddb_keys.mjs";
import { text_suffix_without } from "./text_suffix_without.mjs";
import { text_combine } from "./text_combine.mjs";
import { list_includes } from "./list_includes.mjs";
import { indexeddb_key_put } from "./indexeddb_key_put.mjs";
import { list_size } from "./list_size.mjs";
export async function app_bible_record_storage_done_mark() {
  "Marks recorded, on this phone, every passage storage holds a video of that the phone knows nothing of, and answers {found, added}: how many passages storage holds, and how many were new here (human 2026-12-22: opened from the internet address, the recorder should pick up past work). Each one then shows green, and opening it fetches its video from storage. The caller signs in first.";
  "A PASSAGE THE PHONE ALREADY KNOWS IS LEFT ALONE - kept unsent, sent, or already marked - so a take still waiting here is never covered by a mark.";
  arguments_assert(arguments, 0);
  let name = app_bible_record_takes_indexeddb_name();
  let store = app_bible_record_takes_indexeddb_store();
  let keys = await app_bible_record_storage_done_keys();
  let local = await indexeddb_keys(name, store);
  let added = 0;
  for (let key of keys) {
    let bare = text_suffix_without(key, ".done");
    let known = false;
    for (let ending of [".take", ".sent", ".done"]) {
      let kept = text_combine(bare, ending);
      if (list_includes(local, kept)) {
        known = true;
      }
    }
    if (known) {
      continue;
    }
    await indexeddb_key_put(name, store, key, true);
    added += 1;
  }
  let found = list_size(keys);
  let r = {
    found,
    added,
  };
  return r;
}

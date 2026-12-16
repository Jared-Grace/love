import { arguments_assert } from "./arguments_assert.mjs";
import { app_bible_record_project } from "./app_bible_record_project.mjs";
import { not } from "./not.mjs";
import { app_bible_record_takes_indexeddb_name } from "./app_bible_record_takes_indexeddb_name.mjs";
import { app_bible_record_takes_indexeddb_store } from "./app_bible_record_takes_indexeddb_store.mjs";
import { indexeddb_keys } from "./indexeddb_keys.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { text_starts_with } from "./text_starts_with.mjs";
import { text_prefix_without } from "./text_prefix_without.mjs";
import { text_ends_with } from "./text_ends_with.mjs";
import { text_suffix_without } from "./text_suffix_without.mjs";
import { list_add } from "./list_add.mjs";
import { list_unique } from "./list_unique.mjs";
export async function app_bible_record_passages_done() {
  "The passages of the current project that have a recording on this phone, named the way the shared choosers name a finished passage. A take kept unsent and a sent take whose copy is kept here both count.";
  "REJECTED: also asking storage for sent takes this phone has no copy of - one download per passage just to colour a list, and the phone apps that keep every take on the phone have no storage to ask.";
  arguments_assert(arguments, 0);
  let project = app_bible_record_project();
  if (not(project)) {
    let r = [];
    return r;
  }
  let name = app_bible_record_takes_indexeddb_name();
  let store = app_bible_record_takes_indexeddb_store();
  let keys = await indexeddb_keys(name, store);
  let prefix = text_combine_multiple(["bible_record/", project, "/"]);
  let names = [];
  for (let key of keys) {
    let b = text_starts_with(key, prefix);
    if (not(b)) {
      continue;
    }
    let rest = text_prefix_without(key, prefix);
    ("A passage whose video was taken off the phone to free room is remembered as done, and counts too (human 2026-12-16: deleting should still keep progress of what was there).");
    for (let extension of [".take", ".sent", ".done"]) {
      if (text_ends_with(rest, extension)) {
        let passage = text_suffix_without(rest, extension);
        list_add(names, passage);
      }
    }
  }
  let unique = list_unique(names);
  return unique;
}

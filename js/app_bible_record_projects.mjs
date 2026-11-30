import { arguments_assert } from "./arguments_assert.mjs";
import { app_bible_record_takes_indexeddb_name } from "./app_bible_record_takes_indexeddb_name.mjs";
import { app_bible_record_takes_indexeddb_store } from "./app_bible_record_takes_indexeddb_store.mjs";
import { indexeddb_keys } from "./indexeddb_keys.mjs";
import { not } from "./not.mjs";
import { text_starts_with } from "./text_starts_with.mjs";
import { text_prefix_without } from "./text_prefix_without.mjs";
import { text_split } from "./text_split.mjs";
import { list_first } from "./list_first.mjs";
import { list_add } from "./list_add.mjs";
import { list_unique } from "./list_unique.mjs";
export async function app_bible_record_projects() {
  "The names of the projects that have a recording on this phone, each once, read from where the takes are kept - so offering them needs no network and no sign in.";
  "A project with no take on this phone yet is not among them; its name is typed once.";
  arguments_assert(arguments, 0);
  let name = app_bible_record_takes_indexeddb_name();
  let store = app_bible_record_takes_indexeddb_store();
  let keys = await indexeddb_keys(name, store);
  let prefix = "bible_record/";
  let projects = [];
  for (let key of keys) {
    let b = text_starts_with(key, prefix);
    if (not(b)) {
      continue;
    }
    let rest = text_prefix_without(key, prefix);
    let parts = text_split(rest, "/");
    let project = list_first(parts);
    list_add(projects, project);
  }
  let unique = list_unique(projects);
  return unique;
}

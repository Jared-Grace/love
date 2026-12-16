import { arguments_assert } from "./arguments_assert.mjs";
import { app_bible_record_takes_indexeddb_name } from "./app_bible_record_takes_indexeddb_name.mjs";
import { app_bible_record_takes_indexeddb_store } from "./app_bible_record_takes_indexeddb_store.mjs";
import { indexeddb_database_open } from "./indexeddb_database_open.mjs";
import { indexeddb_get_all_backend } from "./indexeddb_get_all_backend.mjs";
export async function app_bible_record_takes_records() {
  "Everything the recorder keeps on this phone - every project, every chapter - as {key, value} records: the videos and the marks that a passage was recorded.";
  arguments_assert(arguments, 0);
  let name = app_bible_record_takes_indexeddb_name();
  let store = app_bible_record_takes_indexeddb_store();
  async function open() {
    let db = await indexeddb_database_open(name, store);
    return db;
  }
  let records = await indexeddb_get_all_backend(open, store);
  return records;
}

import { arguments_assert } from "./arguments_assert.mjs";
import { indexeddb_database_open } from "./indexeddb_database_open.mjs";
import { indexeddb_keys_backend } from "./indexeddb_keys_backend.mjs";
export async function indexeddb_keys(name, store) {
  "Every key in a browser database's store, and none of the values, so a store of large things - videos - is not pulled into memory to learn what it holds.";
  arguments_assert(arguments, 2);
  async function db_get() {
    let db = await indexeddb_database_open(name, store);
    return db;
  }
  let keys = await indexeddb_keys_backend(db_get, store);
  return keys;
}

import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { catch_null_async } from "./catch_null_async.mjs";
export async function storage_persist_ask() {
  "Asks the browser to keep this site's stored data even when the phone runs short of space, and answers whether it agreed - true or false, or null where the browser has no such question or asking failed. Without it a browser short of space may wipe a site's stored data on its own, with nobody told. Chrome answers by itself, from how much the site is used or whether it is installed; Firefox may ask the person once.";
  arguments_assert(arguments, 0);
  let storage = navigator.storage;
  if (not(storage) || not(storage.persist)) {
    return null;
  }
  async function ask() {
    let agreed = await storage.persist();
    return agreed;
  }
  let r = await catch_null_async(ask);
  return r;
}

import { arguments_assert } from "./arguments_assert.mjs";
import { storage_local_set } from "./storage_local_set.mjs";
import { app_calendar } from "./app_calendar.mjs";
import { storage_local_get } from "./storage_local_get.mjs";
export function app_calendar_host_key(hash) {
  arguments_assert(arguments, 1);
  if (hash.key) {
    storage_local_set(app_calendar, "guest_key", hash.key);
  }
  let host_key = storage_local_get(app_calendar, "host_key");
  return host_key;
}

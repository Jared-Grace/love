import { arguments_assert } from "./arguments_assert.mjs";
import { storage_local_name_get } from "./storage_local_name_get.mjs";
import { fn_name } from "./fn_name.mjs";
import { text_frozen } from "./text_frozen.mjs";
export function app_shared_calendar_guest_key_get() {
  arguments_assert(arguments, 0);
  ("the private key the calendar handed this device at a guest's first booking, or nothing if this device never booked. Any app can ask, because every app runs on the one site and so reads the same browser storage; it is asked by name rather than by importing the calendar, so an app asking does not carry the whole calendar with it.");
  ("The word it is filed under has already been written onto people's phones, so it is frozen.");
  let key2 = text_frozen("guest_key");
  let key = storage_local_name_get(fn_name("app_calendar"), key2);
  return key;
}

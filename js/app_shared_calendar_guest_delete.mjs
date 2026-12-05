import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_api_call } from "./calendar_api_call.mjs";
import { storage_local_name_set } from "./storage_local_name_set.mjs";
import { fn_name } from "./fn_name.mjs";
import { text_frozen } from "./text_frozen.mjs";
export async function app_shared_calendar_guest_delete(guest_key) {
  arguments_assert(arguments, 1);
  ("deletes everything the calendar keeps about the guest holding this key - their number or profile link and every meeting they booked - and, once the calendar says it is gone, forgets the key on this device, since the calendar no longer knows it. Answers whether it was deleted.");
  ("The one way to do it, used by the calendar's own button and by the button in every other app that asks for this device's data to be deleted, so the two cannot come to delete different things.");
  let deleted = await calendar_api_call("POST", "delete_me", {}, guest_key);
  let ok = deleted.body.ok;
  if (ok) {
    let key = text_frozen("guest_key");
    storage_local_name_set(fn_name("app_calendar"), key, null);
  }
  return ok;
}

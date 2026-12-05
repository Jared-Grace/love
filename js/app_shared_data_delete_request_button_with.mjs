import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_data_delete_request_text } from "./app_shared_data_delete_request_text.mjs";
import { app_shared_data_delete_request_send } from "./app_shared_data_delete_request_send.mjs";
import { emoji_check } from "./emoji_check.mjs";
import { text_combine } from "./text_combine.mjs";
import { html_text_set } from "./html_text_set.mjs";
import { app_shared_calendar_guest_key_get } from "./app_shared_calendar_guest_key_get.mjs";
import { app_shared_calendar_guest_delete } from "./app_shared_calendar_guest_delete.mjs";
import { not } from "./not.mjs";
import { app_shared_toast } from "./app_shared_toast.mjs";
import { app_shared_confirm_over_red } from "./app_shared_confirm_over_red.mjs";
export function app_shared_data_delete_request_button_with(
  container,
  button_make,
) {
  arguments_assert(arguments, 2);
  ("the button that asks for everything this phone has sent to be deleted, drawn by the button maker it is handed, so a screen with its own look of button - the game's menu - wears that look while the words, the send and the tick afterwards stay the same everywhere. The tick put on it afterwards is the whole of the answer (human 2026-11-29: a button that only sends the request).");
  let delete_text = app_shared_data_delete_request_text();
  let delete_button = null;
  async function request_send() {
    await app_shared_data_delete_request_send();
    let left = emoji_check();
    let sent_text = text_combine(left, delete_text);
    html_text_set(delete_button, sent_text);
  }
  ("A device that booked on the calendar holds the calendar's key, and the calendar keeps that guest by the key rather than by this device, so the request alone would leave their meetings standing. So on such a device this button deletes the calendar's details too, at once rather than later - and since that cancels every meeting booked, it asks first, in the same words the calendar's own button uses (human 2026-12-05: \"if a user uses calendar + another app, delete data should also delete calendar data?\", then chose to be asked only when there are calendar details). A device that never booked is not asked anything, as before.");
  async function calendar_then_request() {
    let guest_key = app_shared_calendar_guest_key_get();
    let deleted = await app_shared_calendar_guest_delete(guest_key);
    if (not(deleted)) {
      app_shared_toast("Could not delete. Try again.");
      return;
    }
    await request_send();
  }
  async function delete_request() {
    let guest_key = app_shared_calendar_guest_key_get();
    if (not(guest_key)) {
      await request_send();
      return;
    }
    app_shared_confirm_over_red(
      "Delete your calendar number or profile link, every meeting you booked, and everything else this device has sent? This cannot be undone.",
      "Yes, delete everything",
      "Keep everything",
      calendar_then_request,
    );
  }
  delete_button = button_make(container, delete_text, delete_request);
  return delete_button;
}

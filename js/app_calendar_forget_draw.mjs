import { arguments_assert } from "./arguments_assert.mjs";
import { html_clear } from "./html_clear.mjs";
import { not } from "./not.mjs";
import { app_shared_calendar_guest_delete } from "./app_shared_calendar_guest_delete.mjs";
import { app_shared_toast } from "./app_shared_toast.mjs";
import { app_shared_confirm_over_red } from "./app_shared_confirm_over_red.mjs";
import { app_shared_button_red } from "./app_shared_button_red.mjs";
export function app_calendar_forget_draw(
  forget_area,
  guest_key_get,
  on_deleted,
) {
  arguments_assert(arguments, 3);
  ("Draws the guest's Delete your details button in forget_area, when this device holds a guest key; on_deleted() runs once the server has deleted them. guest_key_get and not the key, since the page keeps the key it is handed later.");
  html_clear(forget_area);
  let b = guest_key_get();
  if (not(b)) {
    return;
  }
  async function forget_run() {
    let guest_key = guest_key_get();
    let deleted = await app_shared_calendar_guest_delete(guest_key);
    if (not(deleted)) {
      app_shared_toast("Could not delete. Try again.");
      return;
    }
    await on_deleted();
  }
  ("Asks first, in a box over the page, as cancelling a meeting does: nothing can bring the details back.");
  function forget_ask() {
    app_shared_confirm_over_red(
      "Delete your number or profile link, every meeting you booked, and everything else this device has sent? This cannot be undone.",
      "Yes, delete your details",
      "Keep your details",
      forget_run,
    );
  }
  app_shared_button_red(forget_area, "Delete your details", forget_ask);
}

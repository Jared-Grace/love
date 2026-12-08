import { arguments_assert } from "./arguments_assert.mjs";
import { not } from "./not.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { app_shared_text_deemphasized } from "./app_shared_text_deemphasized.mjs";
import { app_shared_button_uncolored } from "./app_shared_button_uncolored.mjs";
export function app_calendar_guest_rest_draw(
  slug,
  guest_key,
  guest_area,
  host_area,
  host_open,
) {
  arguments_assert(arguments, 5);
  if (not(slug) && not(guest_key)) {
    let hint = html_div_text(
      guest_area,
      "To book a meeting, open the booking link you were sent.",
    );
    app_shared_text_deemphasized(hint);
  }
  app_shared_button_uncolored(host_area, "Host sign in", host_open);
}

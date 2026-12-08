import { arguments_assert } from "./arguments_assert.mjs";
import { html_clear } from "./html_clear.mjs";
import { app_calendar_guest } from "./app_calendar_guest.mjs";
export async function app_calendar_guest_show(
  slug,
  guest_area,
  guest_key,
  lambda,
  booked,
) {
  arguments_assert(arguments, 5);
  if (slug) {
    html_clear(guest_area);
    await app_calendar_guest(guest_area, slug, guest_key, lambda, booked);
  }
}

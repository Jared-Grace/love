import { arguments_assert } from "./arguments_assert.mjs";
import { html_clear } from "./html_clear.mjs";
import { app_calendar_guest } from "./app_calendar_guest.mjs";
export async function app_calendar_guest_redraw(
  parent,
  slug,
  key,
  on_key,
  on_booked,
) {
  arguments_assert(arguments, 5);
  html_clear(parent);
  let r = await app_calendar_guest(parent, slug, key, on_key, on_booked);
  return r;
}

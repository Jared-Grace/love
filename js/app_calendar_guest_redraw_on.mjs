import { arguments_assert } from "./arguments_assert.mjs";
import { storage_local_set } from "./storage_local_set.mjs";
import { app_calendar } from "./app_calendar.mjs";
import { app_calendar_guest_redraw } from "./app_calendar_guest_redraw.mjs";
export function app_calendar_guest_redraw_on(
  parent,
  slug,
  key,
  on_key,
  on_booked,
) {
  arguments_assert(arguments, 5);
  async function redraw_on(v) {
    storage_local_set(app_calendar, "guest_resume", v);
    await app_calendar_guest_redraw(parent, slug, key, on_key, on_booked);
  }
  return redraw_on;
}

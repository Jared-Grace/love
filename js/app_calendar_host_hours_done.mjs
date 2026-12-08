import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_host_openings_current } from "./calendar_host_openings_current.mjs";
import { greater_than } from "./greater_than.mjs";
export function app_calendar_host_hours_done(settings, today) {
  arguments_assert(arguments, 2);
  let openings = calendar_host_openings_current(settings, today);
  let r = greater_than(openings.length, 0);
  return r;
}

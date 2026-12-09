import { arguments_assert } from "./arguments_assert.mjs";
import { app_calendar_host_busy_groups } from "./app_calendar_host_busy_groups.mjs";
import { app_calendar_host_busy_upcoming } from "./app_calendar_host_busy_upcoming.mjs";
import { equal } from "./equal.mjs";
export function app_calendar_host_busy_summary(today, settings) {
  arguments_assert(arguments, 2);
  ("Busy times are optional, so the screen is never unfinished; home says how many are still to come.");
  ("A busy time over several days counts once, as the list shows it.");
  let rows = app_calendar_host_busy_upcoming(today, settings);
  let count = app_calendar_host_busy_groups(rows).length;
  if (equal(count, 0)) {
    let r = "None";
    return r;
  }
  let r3 = count + " coming up";
  return r3;
}

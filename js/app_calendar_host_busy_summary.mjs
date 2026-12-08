import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
export function app_calendar_host_busy_summary(today, settings) {
  arguments_assert(arguments, 2);
  ("Busy times are optional, so the screen is never unfinished; home says how many are still to come.");
  function upcoming(d) {
    let r = equal(d.open, 0) && greater_than_equal(d.day, today);
    return r;
  }
  let count = settings.dated.filter(upcoming).length;
  if (equal(count, 0)) {
    let r2 = "None";
    return r2;
  }
  let r3 = count + " coming up";
  return r3;
}

import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { subtract } from "./subtract.mjs";
import { less_than } from "./less_than.mjs";
export function app_calendar_host_busy_upcoming(today, settings) {
  arguments_assert(arguments, 2);
  function kept(d) {
    let r = equal(d.open, 0) && greater_than_equal(d.day, today);
    return r;
  }
  function by_time(a, b) {
    let r2 = equal(a.day, b.day)
      ? subtract(a.start_minute, b.start_minute)
      : less_than(a.day, b.day)
        ? -1
        : 1;
    return r2;
  }
  let r3 = settings.dated.filter(kept).sort(by_time);
  return r3;
}

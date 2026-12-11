import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { less_than } from "./less_than.mjs";
import { equal } from "./equal.mjs";
import { calendar_hours_default_start } from "./calendar_hours_default_start.mjs";
import { subtract } from "./subtract.mjs";
export function calendar_host_schedule_current(settings, today) {
  arguments_assert(arguments, 2);
  ("The host's set of weekly free hours in force on today, with the day it started: the latest set starting on or before today, or, when none has started, no hours starting on ",
    fn_name("calendar_hours_default_start"),
    ".");
  function started(s) {
    let le = less_than_equal(s.from_day, today);
    return le;
  }
  function by_start(a, b) {
    let r = less_than(a.from_day, b.from_day) ? -1 : 1;
    return r;
  }
  let schedules = settings.schedules.filter(started).sort(by_start);
  if (equal(schedules.length, 0)) {
    let r2 = {
      from_day: calendar_hours_default_start(),
      openings: [],
    };
    return r2;
  }
  let r3 = schedules[subtract(schedules.length, 1)];
  return r3;
}

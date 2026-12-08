import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_host_openings_current } from "./calendar_host_openings_current.mjs";
import { subtract } from "./subtract.mjs";
import { equal } from "./equal.mjs";
import { divide } from "./divide.mjs";
export function app_calendar_host_hours_summary(settings, today) {
  arguments_assert(arguments, 2);
  let openings = calendar_host_openings_current(settings, today);
  let minutes = 0;
  for (let opening of openings) {
    minutes = subtract(minutes + opening.end_minute, opening.start_minute);
  }
  if (equal(minutes, 0)) {
    let r = "No hours yet";
    return r;
  }
  let hours = divide(minutes, 60);
  let r2 = hours + (equal(hours, 1) ? " hour" : " hours") + " a week";
  return r2;
}

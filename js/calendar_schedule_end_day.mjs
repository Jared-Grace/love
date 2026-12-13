import { arguments_assert } from "./arguments_assert.mjs";
import { greater_than } from "./greater_than.mjs";
import { equal } from "./equal.mjs";
import { less_than } from "./less_than.mjs";
export function calendar_schedule_end_day(schedules, from_day) {
  arguments_assert(arguments, 2);
  ("The day the set of hours starting on from_day stops being in force: the earliest start among schedules after from_day, or null when no set comes after it and it lasts with no end.");
  let end_day = null;
  for (let s of schedules) {
    let after = greater_than(s.from_day, from_day);
    if (after && (equal(end_day, null) || less_than(s.from_day, end_day))) {
      end_day = s.from_day;
    }
  }
  return end_day;
}

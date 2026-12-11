import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_host_schedule_current } from "./calendar_host_schedule_current.mjs";
export function calendar_host_openings_current(settings, today) {
  arguments_assert(arguments, 2);
  ("The host's weekly free hours in force on today: the openings of the latest schedule starting on or before it, or none when no schedule has started yet. A schedule only ever starts on a date, so one starting later is not yet in force.");
  let schedule = calendar_host_schedule_current(settings, today);
  let current = schedule.openings;
  return current;
}

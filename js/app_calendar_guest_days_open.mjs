import { arguments_assert } from "./arguments_assert.mjs";
import { greater_than } from "./greater_than.mjs";
export function app_calendar_guest_days_open(days) {
  arguments_assert(arguments, 1);
  function lambda(d) {
    let g = greater_than(d.times.length, 0);
    return g;
  }
  let r = days.some(lambda);
  return r;
}

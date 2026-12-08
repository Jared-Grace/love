import { arguments_assert } from "./arguments_assert.mjs";
import { multiply } from "./multiply.mjs";
import { calendar_slots_by_month_slots } from "./calendar_slots_by_month_slots.mjs";
export function calendar_slots_by_month_first(now_iso, notice_hours, slots) {
  arguments_assert(arguments, 3);
  let months = [];
  let now_ms = new Date(now_iso).getTime();
  let left = multiply(notice_hours, 60);
  let left2 = multiply(left, 60);
  ('The walk starts at the earliest open time when that comes before the notice - the host\'s own instant time - so its date is listed first rather than after every other (human, 2026-12-04: "dec 11 / dec 18 / dec 4 - should be in order?").');
  let first_ms = calendar_slots_by_month_slots(now_ms, left2, slots);
  let first = new Date(first_ms);
  let r = {
    months,
    now_ms,
    first,
  };
  return r;
}

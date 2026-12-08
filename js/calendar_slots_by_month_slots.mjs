import { arguments_assert } from "./arguments_assert.mjs";
import { multiply } from "./multiply.mjs";
import { less_than } from "./less_than.mjs";
export function calendar_slots_by_month_slots(now_ms, left, slots) {
  arguments_assert(arguments, 3);
  let notice_ms = now_ms + multiply(left, 1000);
  function slot_ms(s) {
    let ms = new Date(s.start_utc).getTime();
    return ms;
  }
  let first_ms = notice_ms;
  for (let s of slots) {
    let ms2 = slot_ms(s);
    if (less_than(ms2, first_ms)) {
      first_ms = ms2;
    }
  }
  return first_ms;
}

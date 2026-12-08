import { arguments_assert } from "./arguments_assert.mjs";
import { multiply } from "./multiply.mjs";
import { less_than } from "./less_than.mjs";
import { calendar_slots_by_month_day_get } from "./calendar_slots_by_month_day_get.mjs";
export function calendar_slots_by_month_slot(
  days_ahead,
  now_ms,
  first,
  months,
  slots,
) {
  arguments_assert(arguments, 5);
  let left = multiply(days_ahead, 24);
  let left4 = multiply(left, 60);
  let left5 = multiply(left4, 60);
  let end_ms = now_ms + multiply(left5, 1000);
  let v = first.getFullYear();
  let v2 = first.getMonth();
  let v3 = first.getDate();
  let date = new Date(v, v2, v3);
  while (less_than(date.getTime(), end_ms)) {
    calendar_slots_by_month_day_get(date, months);
    let v4 = date.getFullYear();
    let v5 = date.getMonth();
    date = new Date(v4, v5, date.getDate() + 1);
  }
  for (let slot of slots) {
    let at = new Date(slot.start_utc);
    let time_label = at.toLocaleTimeString(undefined, {
      hour: "numeric",
      minute: "2-digit",
    });
    calendar_slots_by_month_day_get(at, months).times.push({
      label: time_label,
      slot,
    });
  }
}

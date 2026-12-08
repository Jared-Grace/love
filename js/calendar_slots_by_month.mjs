import { property_get } from "./property_get.mjs";
import { calendar_slots_by_month_first } from "./calendar_slots_by_month_first.mjs";
import { calendar_slots_by_month_slot } from "./calendar_slots_by_month_slot.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export function calendar_slots_by_month(
  slots,
  now_iso,
  notice_hours,
  days_ahead,
) {
  arguments_assert(arguments, 4);
  ('The open hours grouped for picking in three steps - month, then date, then time - each said in the reader\'s own clock and language: [{label: "November 2026", days: [{label: "Sun, Nov 15", number: 0, weekday: "Sunday", times: [{label: "1:00 PM", slot}]}]}].');
  ("Grouped by the reader's own date, not the host's, since that is the day the reader will be on the call. slots come soonest first, so months, days and times keep that order.");
  ("Every date the booking window touches is listed - from notice_hours after now_iso to days_ahead days after it, the host's window the server offers - even one with no open hour, whose times is empty, so the page can say that date is unavailable rather than leave it out.");
  let r = calendar_slots_by_month_first(now_iso, notice_hours, slots);
  let first = property_get(r, "first");
  let now_ms = property_get(r, "now_ms");
  let months = property_get(r, "months");
  calendar_slots_by_month_slot(days_ahead, now_ms, first, months, slots);
  return months;
}

import { calendar_slots_by_month_slots } from "./calendar_slots_by_month_slots.mjs";
import { calendar_slots_by_month_slot } from "./calendar_slots_by_month_slot.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { multiply } from "./multiply.mjs";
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
  let months = [];
  let now_ms = new Date(now_iso).getTime();
  let left = multiply(notice_hours, 60);
  let left2 = multiply(left, 60);
  ('The walk starts at the earliest open time when that comes before the notice - the host\'s own instant time - so its date is listed first rather than after every other (human, 2026-12-04: "dec 11 / dec 18 / dec 4 - should be in order?").');
  let first_ms = calendar_slots_by_month_slots(now_ms, left2, slots);
  let first = new Date(first_ms);
  calendar_slots_by_month_slot(days_ahead, now_ms, first, months, slots);
  return months;
}

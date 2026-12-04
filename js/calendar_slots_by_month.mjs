import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { multiply } from "./multiply.mjs";
import { less_than } from "./less_than.mjs";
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
  function day_get(at) {
    let month_label = at.toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
    });
    let day_label = at.toLocaleDateString(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
    function lambda(m) {
      let eq = equal(m.label, month_label);
      return eq;
    }
    let month = months.find(lambda);
    if (equal(month, undefined)) {
      month = {
        label: month_label,
        days: [],
      };
      months.push(month);
    }
    function lambda2(d) {
      let eq2 = equal(d.label, day_label);
      return eq2;
    }
    let day = month.days.find(lambda2);
    if (equal(day, undefined)) {
      day = {
        label: day_label,
        number: at.getDay(),
        weekday: at.toLocaleDateString(undefined, {
          weekday: "long",
        }),
        times: [],
      };
      month.days.push(day);
    }
    return day;
  }
  let now_ms = new Date(now_iso).getTime();
  let left = multiply(notice_hours, 60);
  let left2 = multiply(left, 60);
  ('The walk starts at the earliest open time when that comes before the notice - the host\'s own instant time - so its date is listed first rather than after every other (human, 2026-12-04: "dec 11 / dec 18 / dec 4 - should be in order?").');
  let notice_ms = now_ms + multiply(left2, 1000);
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
  let first = new Date(first_ms);
  let left3 = multiply(days_ahead, 24);
  let left4 = multiply(left3, 60);
  let left5 = multiply(left4, 60);
  let end_ms = now_ms + multiply(left5, 1000);
  let v = first.getFullYear();
  let v2 = first.getMonth();
  let v3 = first.getDate();
  let date = new Date(v, v2, v3);
  while (less_than(date.getTime(), end_ms)) {
    day_get(date);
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
    day_get(at).times.push({
      label: time_label,
      slot,
    });
  }
  return months;
}

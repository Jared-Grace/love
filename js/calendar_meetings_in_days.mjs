import { multiply } from "./multiply.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { date_local_iso } from "./date_local_iso.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { equal } from "./equal.mjs";
import { less_than } from "./less_than.mjs";
import { not } from "./not.mjs";
export function calendar_meetings_in_days(meetings, start_day, end_day) {
  arguments_assert(arguments, 3);
  ('The meetings, as the upcoming route sends them, that still happen on a day from start_day up to but not including end_day, both local days like "2026-12-24"; end_day null means no end. A host going away is told who is still booked then, since being away stops new bookings but keeps the ones made (human, 2026-12-11: "would need to message them for a vacation").');
  ("A one-time meeting falls in when its day does. A weekly one falls in when any of its weeks does, counting a week from its next time seven days at a time and skipping a week it already lists as not happening. With no end, a weekly meeting always falls in.");
  ("A week is stepped as seven days of clock time, so across a change of summer time a meeting near midnight can read as falling on the next or the day before; the server knows its real weeks, and this only says whom to message.");
  let week = multiply(7, 86400000);
  function day_of(ms) {
    let d = new Date(ms);
    let r = date_local_iso(d);
    return r;
  }
  function inside(day) {
    let after = less_than_equal(start_day, day);
    let before = equal(end_day, null) || less_than(day, end_day);
    let r2 = after && before;
    return r2;
  }
  function falls(meeting) {
    let first = Date.parse(meeting.next_utc);
    if (not(meeting.weekly)) {
      let v = day_of(first);
      let r3 = inside(v);
      return r3;
    }
    if (equal(end_day, null)) {
      return true;
    }
    let skipped = meeting.unavailable_utc.map(Date.parse);
    for (let ms = first; less_than(day_of(ms), end_day); ms += week) {
      let b = skipped.includes(ms);
      let open = not(b);
      if (open && inside(day_of(ms))) {
        return true;
      }
    }
    return false;
  }
  let r4 = meetings.filter(falls);
  return r4;
}

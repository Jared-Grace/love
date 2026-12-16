import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { equal } from "./equal.mjs";
import { calendar_meeting_minutes_overlap } from "./calendar_meeting_minutes_overlap.mjs";
import { greater_than } from "./greater_than.mjs";
import { less_than } from "./less_than.mjs";
import { calendar_meeting_next_utc } from "./calendar_meeting_next_utc.mjs";
import { list_map } from "./list_map.mjs";
export function calendar_slots_weekly_clashes(
  slots,
  meetings,
  timezone,
  meeting_minutes,
) {
  arguments_assert(arguments, 4);
  ("A meeting is in the way when it overlaps the slot's minutes, meeting_minutes long, not only when it starts at the same minute (see ",
    fn_name("calendar_meeting_minutes_overlap"),
    ").");
  (text_combine_multiple([
    "Each open slot with weekly_clashes added: the meetings already booked on the same weekday, overlapping its minutes, on a later day, soonest first, each {day, start_utc, weekly} - day is the host's day, which ",
    fn_name("calendar_weekly_series_plan"),
    " works in. These are exactly the meetings an every-week booking has to step around, skipping a single one's week or stopping at a repeating one (",
  ]),
    fn_name("calendar_db_book"),
    ': weekly, same weekday and start minute, day on or after), so the page can shut the every-week choice before a guest presses Book, and say which dates are in the way (human, 2026-11-25: "if others have scheduled meetings at this time in the future, then the future meetings that are not available should be listed").');
  ("weekly is true for a meeting that itself repeats - from its day on, every week is taken - and false for a single one, which takes only its own date.");
  function slot_clashes(s) {
    let weekday = new Date(s.day + "T00:00:00Z").getUTCDay();
    function later_same(m) {
      let r =
        equal(m.weekday, weekday) &&
        calendar_meeting_minutes_overlap(
          m.start_minute,
          s.start_minute,
          meeting_minutes,
        ) &&
        greater_than(m.day, s.day);
      return r;
    }
    function by_day(a, b) {
      let r2 = less_than(a.day, b.day)
        ? -1
        : greater_than(a.day, b.day)
          ? 1
          : 0;
      return r2;
    }
    function clash_of(m) {
      let at = calendar_meeting_next_utc(
        {
          day: m.day,
          host_timezone: timezone,
          start_minute: m.start_minute,
          weekly: 0,
        },
        s.start_utc,
      );
      let r3 = {
        day: m.day,
        start_utc: at,
        weekly: equal(m.weekly, 1),
      };
      return r3;
    }
    let later = meetings.filter(later_same).sort(by_day);
    let r4 = {
      ...s,
      weekly_clashes: list_map(later, clash_of),
    };
    return r4;
  }
  let r5 = list_map(slots, slot_clashes);
  return r5;
}

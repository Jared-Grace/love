import { subtract } from "./subtract.mjs";
import { multiply } from "./multiply.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { less_than } from "./less_than.mjs";
import { calendar_meeting_next_utc } from "./calendar_meeting_next_utc.mjs";
import { equal } from "./equal.mjs";
export function calendar_weekly_unavailable_utc(meeting, taken_days, now_iso) {
  arguments_assert(arguments, 3);
  ("The weeks a weekly meeting skips, worked out from what is booked rather than saved (human, 2026-11-29: \"if they choose weekly but some date(s) are unavailable, then those should be listed clearly as unavailable when they see their upcoming meetings ... it can't remember this as a weekly request, consider what's booked on the server already, and generate unavailable dates?\"). A weekly booking over taken weeks is stored as one-time meetings and then a weekly meeting starting after the last taken week, so the taken weeks are the earlier same-weekday dates, from now up to that start, on which someone else holds this time: taken_days is those other meetings' days. Worked out on each read, so a date someone frees stops being listed. Answers the starts as UTC instants, soonest first; a week already past is left out.");
  let unavailable = [];
  let at = Date.parse(meeting.day + "T00:00:00Z");
  let weeks = 0;
  while (less_than(weeks, 60)) {
    weeks = weeks + 1;
    let right = multiply(7, 86400000);
    at = subtract(at, right);
    let day = new Date(at).toISOString().slice(0, 10);
    let single = {
      host_timezone: meeting.host_timezone,
      day,
      weekday: meeting.weekday,
      start_minute: meeting.start_minute,
      weekly: 0,
    };
    let start_utc = calendar_meeting_next_utc(single, now_iso);
    if (equal(start_utc, null)) {
      break;
    }
    if (taken_days.includes(day)) {
      unavailable.unshift(start_utc);
    }
  }
  return unavailable;
}

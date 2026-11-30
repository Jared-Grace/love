import { less_than } from "./less_than.mjs";
import { not_equal } from "./not_equal.mjs";
import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_meeting_next_utc } from "./calendar_meeting_next_utc.mjs";
export function calendar_weekly_closed_utc(
  meeting,
  meeting_minutes,
  busy,
  now_iso,
) {
  arguments_assert(arguments, 4);
  ("The weeks of a weekly meeting still ahead that fall on time the host has closed, soonest first, as UTC instants (human, 2026-11-30, chose \"show host closed days as unavailable\"). busy is the host's closed stretches, each {day, start_minute, end_minute} in the host's own zone and day. A week is closed when a stretch on that day touches any minute of the meeting - a stretch from 10:15 takes away a 10:00 meeting, since it would still be running - the same rule the free hours use. Only days on the meeting's weekday, from its first day on, count; a closed stretch earlier than the series is not a week of it.");
  let closed = [];
  for (let stretch of busy) {
    let weekday = new Date(stretch.day + "T00:00:00Z").getUTCDay();
    let touches =
      less_than(stretch.start_minute, meeting.start_minute + meeting_minutes) &&
      less_than(meeting.start_minute, stretch.end_minute);
    if (
      not_equal(weekday, meeting.weekday) ||
      less_than(stretch.day, meeting.day) ||
      not(touches)
    ) {
      continue;
    }
    let once = {
      ...meeting,
      day: stretch.day,
      weekly: 0,
    };
    let start_utc = calendar_meeting_next_utc(once, now_iso);
    if (not_equal(start_utc, null) && not(closed.includes(start_utc))) {
      closed.push(start_utc);
    }
  }
  closed.sort();
  return closed;
}

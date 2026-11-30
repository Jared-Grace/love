import { fn_name } from "./fn_name.mjs";
import { less_than } from "./less_than.mjs";
import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_meeting_next_utc } from "./calendar_meeting_next_utc.mjs";
export function calendar_meeting_next_utcs(meeting, now_iso, count) {
  arguments_assert(arguments, 3);
  ('The next count times a meeting starts, soonest first, as UTC instants: one for a one-time meeting still ahead, none for one that is over, and count for a weekly one (human, 2026-11-30, chose to send the phone alarms "more than one week ahead", so a phone that cannot reach the server for a while still rings). Each later week is asked of ',
    fn_name("calendar_meeting_next_utc"),
    " from a minute after the one before, rather than by adding seven days, so a week that crosses a clock change in the host's zone still starts at the host's own hour.");
  let starts = [];
  let from_iso = now_iso;
  while (less_than(starts.length, count)) {
    let start_utc = calendar_meeting_next_utc(meeting, from_iso);
    if (equal(start_utc, null) || starts.includes(start_utc)) {
      break;
    }
    starts.push(start_utc);
    if (not(meeting.weekly)) {
      break;
    }
    from_iso = new Date(Date.parse(start_utc) + 60000).toISOString();
  }
  return starts;
}

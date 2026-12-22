import { multiply } from "./multiply.mjs";
import { less_than } from "./less_than.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export function calendar_reminders_due(meetings, now_iso) {
  arguments_assert(arguments, 2);
  ("The host's meetings worth a reminder now: confirmed, hosted by the reader, and starting within the next 24 hours - soonest first, as the upcoming route already sorts them (human, 2026-12-22, chose a daily list the host sends by hand over paid WhatsApp messages).");
  ("A waiting meeting is left out, since its guest has not sent their code and may never come; a weekly meeting's next_utc already skips the weeks the host is away.");
  let now = new Date(now_iso).getTime();
  let left = multiply(24, 60);
  let day_later = now + multiply(left, 60000);
  function due(meeting) {
    let start = new Date(meeting.next_utc).getTime();
    let r =
      meeting.hosting &&
      not(meeting.waiting) &&
      less_than(now, start) &&
      less_than_equal(start, day_later);
    return r;
  }
  let r2 = meetings.filter(due);
  return r2;
}

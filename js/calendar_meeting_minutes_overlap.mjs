import { arguments_assert } from "./arguments_assert.mjs";
import { less_than } from "./less_than.mjs";
export function calendar_meeting_minutes_overlap(start_a, start_b, minutes) {
  arguments_assert(arguments, 3);
  ("Whether two meetings of the same length, starting start_a and start_b minutes into the same day, share any minute. Meetings that only touch - one ends the minute the other starts - do not.");
  ("★ CLASHES ARE BY OVERLAP, NEVER BY EQUAL START (found 2026-12-14: a host who made meetings 60 minutes long after guests had booked 10:00 and 10:30 was offered 11:00, inside the 10:30 meeting). A start can sit off the grid of times offered now - booked under a shorter block, or moved by a time-zone change of half an hour - so an equal-start test lets an overlapping time through.");
  let r =
    less_than(start_a, start_b + minutes) &&
    less_than(start_b, start_a + minutes);
  return r;
}

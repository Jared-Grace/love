import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { multiply } from "./multiply.mjs";
import { not } from "./not.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { equal } from "./equal.mjs";
import { less_than } from "./less_than.mjs";
export function calendar_meetings_overlapping(meetings) {
  arguments_assert(arguments, 1);
  ("The meetings, as the upcoming route sends them, that share some minute with another of them, each counted at its own meeting_minutes as the host now sets it. Booking never offers an overlapping time, but a host who makes meetings longer, or moves to a zone half an hour off, can turn meetings already booked into ones that overlap; this finds those so the host can be told (human, 2026-12-18, chose warning the host over refusing the change).");
  ("A one-time meeting happens once, at next_utc. A weekly one happens every seven days from next_utc, skipping any week it lists in unavailable_utc, the same weeks ",
    fn_name("calendar_meetings_in_days"),
    " counts. Weeks are walked up to a week past the latest next_utc of all of them: past that, two weekly meetings only repeat what an earlier week already showed, and every one-time meeting is behind.");
  ("A week is stepped as seven days of clock time, as in ",
    fn_name("calendar_meetings_in_days"),
    ", so across a change of summer time two meetings that touch can read as an hour apart or as overlapping; the server knows their real weeks.");
  let week = multiply(7, 86400000);
  let minute = 60000;
  function lambda(m) {
    let r2 = Date.parse(m.next_utc);
    return r2;
  }
  let starts = meetings.map(lambda);
  let horizon = Math.max(...starts) + week;
  function times(m) {
    let first = Date.parse(m.next_utc);
    if (not(m.weekly)) {
      let r3 = [first];
      return r3;
    }
    let skipped = m.unavailable_utc.map(Date.parse);
    let list = [];
    for (let ms = first; less_than_equal(ms, horizon); ms += week) {
      let b2 = skipped.includes(ms);
      if (not(b2)) {
        list.push(ms);
      }
    }
    return list;
  }
  function timed_of(m) {
    let r4 = {
      m,
      at: times(m),
    };
    return r4;
  }
  let timed = meetings.map(timed_of);
  function clashes(m, i) {
    let length_a = multiply(m.meeting_minutes, minute);
    let mine = timed.at(i).at;
    for (let [j, other] of timed.entries()) {
      if (equal(i, j)) {
        continue;
      }
      let length_b = multiply(other.m.meeting_minutes, minute);
      for (let a of mine) {
        for (let b of other.at) {
          if (less_than(a, b + length_b) && less_than(b, a + length_a)) {
            return true;
          }
        }
      }
    }
    return false;
  }
  let r = meetings.filter(clashes);
  return r;
}

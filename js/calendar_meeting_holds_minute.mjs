import { equal } from "./equal.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { multiply } from "./multiply.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_meeting_minutes_overlap } from "./calendar_meeting_minutes_overlap.mjs";
export function calendar_meeting_holds_minute(m, day, minute, minutes) {
  arguments_assert(arguments, 4);
  ("Whether meeting m - a row with day, weekday, start_minute and weekly, in the host's days - is running at some moment of a meeting starting on day at minute and lasting minutes, each counted at that length (",
    fn_name("calendar_meeting_minutes_overlap"),
    "). m holds a day when it is on that day, or is weekly on that weekday from a day not after it.");
  ("★ THE DAY BEFORE AND THE DAY AFTER COUNT TOO. A meeting at 23:30 that now lasts an hour runs to 00:30, and a quick call at 23:50 runs past midnight; checking the same day only let a second meeting be booked on top of either (human, 2026-12-23, chose fixing meetings that cross midnight). m on the day before starts 1440 minutes earlier, on the day after 1440 later.");
  ("A day is taken as 1440 minutes, so on the night the clocks change, a meeting that touches midnight is counted an hour off; the booking grid fits each meeting inside one day, so only a lengthened meeting or a quick call can reach that far.");
  for (let shift of [-1, 0, 1]) {
    let moment = new Date(day + "T00:00:00Z");
    moment.setUTCDate(moment.getUTCDate() + shift);
    let day_shifted = moment.toISOString().slice(0, 10);
    let weekday = moment.getUTCDay();
    let on =
      equal(m.day, day_shifted) ||
      (equal(m.weekly, 1) &&
        equal(m.weekday, weekday) &&
        less_than_equal(m.day, day_shifted));
    if (
      on &&
      calendar_meeting_minutes_overlap(
        m.start_minute + multiply(shift, 1440),
        minute,
        minutes,
      )
    ) {
      return true;
    }
  }
  return false;
}

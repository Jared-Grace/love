import { arguments_assert } from "./arguments_assert.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { equal } from "./equal.mjs";
import { list_add } from "./list_add.mjs";
import { date_add_days } from "./date_add_days.mjs";
export function calendar_busy_rows(
  start_day,
  start_minute,
  end_day,
  end_minute,
) {
  arguments_assert(arguments, 4);
  ("One busy time from start_day at start_minute to end_day at end_minute, as the rows a host's dated hours are kept in: one per day, each inside its own day. The first runs from its start to midnight, any day between is whole, and the last runs from midnight to its end; a busy time on one day is one row.");
  ("Kept as rows of one day each because that is what the store already holds and the free hours already leave out, so a busy time over several days needs nothing new from the server.");
  let rows = [];
  let day = start_day;
  while (less_than_equal(day, end_day)) {
    let from = equal(day, start_day) ? start_minute : 0;
    let to = equal(day, end_day) ? end_minute : 1440;
    list_add(rows, {
      day,
      start_minute: from,
      end_minute: to,
    });
    day = date_add_days(day, 1);
  }
  return rows;
}

import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { list_empty_is } from "./list_empty_is.mjs";
import { list_last } from "./list_last.mjs";
import { equal } from "./equal.mjs";
import { date_add_days } from "./date_add_days.mjs";
import { list_add } from "./list_add.mjs";
export function app_calendar_host_busy_groups(rows) {
  arguments_assert(arguments, 1);
  ("The host's busy rows, sorted by time, joined back into the busy times they were saved as: a row that runs to midnight and a row starting at midnight the next day are one busy time. Each is {start_day, start_minute, end_day, end_minute, rows}, rows being what Remove takes away.");
  ("Read from the rows rather than kept beside them, so nothing new is stored. Two busy times saved apart that happen to meet at midnight read as one; they leave the same hours closed either way.");
  let groups = [];
  for (let row of rows) {
    let joins = false;
    let b = list_empty_is(groups);
    if (not(b)) {
      let last = list_last(groups);
      joins =
        equal(last.end_minute, 1440) &&
        equal(row.start_minute, 0) &&
        equal(row.day, date_add_days(last.end_day, 1));
    }
    if (joins) {
      let last = list_last(groups);
      last.end_day = row.day;
      last.end_minute = row.end_minute;
      list_add(last.rows, row);
      continue;
    }
    list_add(groups, {
      start_day: row.day,
      start_minute: row.start_minute,
      end_day: row.day,
      end_minute: row.end_minute,
      rows: [row],
    });
  }
  return groups;
}

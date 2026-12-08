import { arguments_assert } from "./arguments_assert.mjs";
import { math_min } from "./math_min.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { math_max } from "./math_max.mjs";
import { list_get_or } from "./list_get_or.mjs";
import { week_calendar_range_add } from "./week_calendar_range_add.mjs";
import { property_get } from "./property_get.mjs";
export function week_calendar_ranges_add_days(
  dates,
  day_a,
  day_b,
  a,
  b,
  ranges,
) {
  arguments_assert(arguments, 6);
  ("Answers ranges with the slots a through b added on every day from day_a to day_b, either order, as the week grid draws a block of days in two clicks.");
  let i = dates.indexOf(day_a);
  let j = dates.indexOf(day_b);
  for (let k = math_min(i, j); less_than_equal(k, math_max(i, j)); k++) {
    let day = list_get_or(dates, k, undefined);
    let answer = week_calendar_range_add(day, a, b, ranges);
    ranges = property_get(answer, "ranges");
  }
  return ranges;
}

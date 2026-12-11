import { arguments_assert } from "./arguments_assert.mjs";
import { html_value_get } from "./html_value_get.mjs";
import { not } from "./not.mjs";
import { html_text_content_set } from "./html_text_content_set.mjs";
import { less_than } from "./less_than.mjs";
export function app_calendar_host_hours_day_read(input, problem, today) {
  arguments_assert(arguments, 3);
  ("The day typed in a host's date input when it is today or later; otherwise says what is wrong on the problem line and answers null.");
  let day = html_value_get(input);
  if (not(day)) {
    html_text_content_set(problem, "Pick a day first.");
    return null;
  }
  if (less_than(day, today)) {
    html_text_content_set(problem, "Pick today or a day after it.");
    return null;
  }
  return day;
}

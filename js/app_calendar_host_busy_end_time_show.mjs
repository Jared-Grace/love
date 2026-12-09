import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { calendar_minute_text } from "./calendar_minute_text.mjs";
import { calendar_day_text } from "./calendar_day_text.mjs";
import { app_calendar_host_busy_screen } from "./app_calendar_host_busy_screen.mjs";
import { app_shared_input_time } from "./app_shared_input_time.mjs";
import { app_shared_input_style } from "./app_shared_input_style.mjs";
import { app_calendar_host_busy_problem_line } from "./app_calendar_host_busy_problem_line.mjs";
import { html_value_get } from "./html_value_get.mjs";
import { app_calendar_host_busy_minute_read } from "./app_calendar_host_busy_minute_read.mjs";
import { html_text_content_set } from "./html_text_content_set.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
export function app_calendar_host_busy_end_time_show(
  day,
  start_minute,
  end_day,
  area,
  back,
  chosen,
) {
  arguments_assert(arguments, 6);
  ("The time a busy time ends on end_day; chosen(end_minute) takes it on. Only a busy time inside one day has to end after it starts.");
  let same_day = equal(end_day, day);
  let title = same_day
    ? "What time does it end? It starts at " +
      calendar_minute_text(start_minute) +
      "."
    : "What time does it end on " + calendar_day_text(end_day) + "?";
  let field = app_calendar_host_busy_screen(title, back, area);
  let input = app_shared_input_time(field, "Ends at");
  app_shared_input_style(input);
  let problem = app_calendar_host_busy_problem_line(field);
  function next() {
    let value = html_value_get(input);
    let end_minute = app_calendar_host_busy_minute_read(value);
    if (equal(end_minute, null)) {
      html_text_content_set(problem, "Pick a time first.");
      return;
    }
    ("Midnight as an end is the end of that day, so a busy time may run to it.");
    if (equal(end_minute, 0)) {
      end_minute = 1440;
    }
    if (same_day && less_than_equal(end_minute, start_minute)) {
      html_text_content_set(
        problem,
        "Pick a time after " + calendar_minute_text(start_minute) + ".",
      );
      return;
    }
    chosen(end_minute);
  }
  app_shared_button_green(field, "Next", next);
}

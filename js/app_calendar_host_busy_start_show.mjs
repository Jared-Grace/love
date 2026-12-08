import { arguments_assert } from "./arguments_assert.mjs";
import { app_calendar_host_busy_screen } from "./app_calendar_host_busy_screen.mjs";
import { calendar_day_text } from "./calendar_day_text.mjs";
import { app_shared_input_time } from "./app_shared_input_time.mjs";
import { app_shared_input_style } from "./app_shared_input_style.mjs";
import { app_calendar_host_busy_problem_line } from "./app_calendar_host_busy_problem_line.mjs";
import { html_value_get } from "./html_value_get.mjs";
import { app_calendar_host_busy_minute_read } from "./app_calendar_host_busy_minute_read.mjs";
import { equal } from "./equal.mjs";
import { html_text_content_set } from "./html_text_content_set.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
export function app_calendar_host_busy_start_show(
  day,
  day_show,
  area,
  end_show,
) {
  arguments_assert(arguments, 4);
  function back() {
    day_show();
  }
  let field = app_calendar_host_busy_screen(
    "What time does it start on " + calendar_day_text(day) + "?",
    back,
    area,
  );
  let input = app_shared_input_time(field, "Starts at");
  app_shared_input_style(input);
  let problem = app_calendar_host_busy_problem_line(field);
  function next() {
    let value = html_value_get(input);
    let start_minute = app_calendar_host_busy_minute_read(value);
    if (equal(start_minute, null)) {
      html_text_content_set(problem, "Pick a time first.");
      return;
    }
    end_show(day, start_minute);
  }
  app_shared_button_green(field, "Next", next);
}

import { arguments_assert } from "./arguments_assert.mjs";
import { app_calendar_host_busy_screen } from "./app_calendar_host_busy_screen.mjs";
import { calendar_day_text } from "./calendar_day_text.mjs";
import { app_shared_input_date } from "./app_shared_input_date.mjs";
import { app_shared_input_style } from "./app_shared_input_style.mjs";
import { html_value_set } from "./html_value_set.mjs";
import { html_attribute_set } from "./html_attribute_set.mjs";
import { app_calendar_host_busy_problem_line } from "./app_calendar_host_busy_problem_line.mjs";
import { html_value_get } from "./html_value_get.mjs";
import { not } from "./not.mjs";
import { html_text_content_set } from "./html_text_content_set.mjs";
import { less_than } from "./less_than.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
export function app_calendar_host_busy_end_day_show(
  day,
  start_minute,
  area,
  back,
  end_show,
) {
  arguments_assert(arguments, 5);
  ('The day a busy time ends, asked after its start, so one busy time can run over several days - a trip (human, 2026-12-09: "should allow choosing of an end date for busy time, and end date is initially the same as the start date"). It opens on the start day, so a busy time inside one day is one press of Next.');
  let field = app_calendar_host_busy_screen(
    "What day does it end? It starts on " + calendar_day_text(day) + ".",
    back,
    area,
  );
  let input = app_shared_input_date(field, "Ends on");
  app_shared_input_style(input);
  html_value_set(input, day);
  html_attribute_set(input, "min", day);
  let problem = app_calendar_host_busy_problem_line(field);
  function next() {
    let end_day = html_value_get(input);
    if (not(end_day)) {
      html_text_content_set(problem, "Pick a day first.");
      return;
    }
    if (less_than(end_day, day)) {
      html_text_content_set(
        problem,
        "Pick " + calendar_day_text(day) + " or a day after it.",
      );
      return;
    }
    end_show(day, start_minute, end_day);
  }
  app_shared_button_green(field, "Next", next);
}

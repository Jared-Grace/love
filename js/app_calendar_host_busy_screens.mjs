import { arguments_assert } from "./arguments_assert.mjs";
import { app_calendar_host_busy_list_and_day } from "./app_calendar_host_busy_list_and_day.mjs";
import { property_get } from "./property_get.mjs";
import { app_calendar_host_busy_start_show } from "./app_calendar_host_busy_start_show.mjs";
import { app_calendar_host_busy_screen } from "./app_calendar_host_busy_screen.mjs";
import { calendar_minute_text } from "./calendar_minute_text.mjs";
import { app_shared_input_time } from "./app_shared_input_time.mjs";
import { app_shared_input_style } from "./app_shared_input_style.mjs";
import { app_calendar_host_busy_problem_line } from "./app_calendar_host_busy_problem_line.mjs";
import { html_value_get } from "./html_value_get.mjs";
import { app_calendar_host_busy_minute_read } from "./app_calendar_host_busy_minute_read.mjs";
import { equal } from "./equal.mjs";
import { html_text_content_set } from "./html_text_content_set.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { app_calendar_host_busy_confirm_show } from "./app_calendar_host_busy_confirm_show.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
export function app_calendar_host_busy_screens(
  area,
  today,
  settings,
  range_text,
  key,
) {
  arguments_assert(arguments, 5);
  let r = app_calendar_host_busy_list_and_day(
    area,
    today,
    settings,
    range_text,
    key,
    end_show,
  );
  let day_show = property_get(r, "day_show");
  let list_show = property_get(r, "list_show");
  function end_show(day, start_minute) {
    function back() {
      app_calendar_host_busy_start_show(day, day_show, area, end_show);
    }
    let field = app_calendar_host_busy_screen(
      "What time does it end? It starts at " +
        calendar_minute_text(start_minute) +
        ".",
      back,
      area,
    );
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
      ("Midnight as an end is the end of the day, so a busy time may run to it.");
      if (equal(end_minute, 0)) {
        end_minute = 1440;
      }
      if (less_than_equal(end_minute, start_minute)) {
        html_text_content_set(
          problem,
          "Pick a time after " + calendar_minute_text(start_minute) + ".",
        );
        return;
      }
      app_calendar_host_busy_confirm_show({
        day,
        start_minute,
        end_minute,
        end_show,
        area,
        range_text,
        key,
        settings,
        list_show,
      });
    }
    app_shared_button_green(field, "Next", next);
  }
  return list_show;
}

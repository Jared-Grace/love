import { property_get } from "./property_get.mjs";
import { app_calendar_host_busy_input } from "./app_calendar_host_busy_input.mjs";
import { app_calendar_host_busy_start_show } from "./app_calendar_host_busy_start_show.mjs";
import { app_calendar_host_busy_confirm_show } from "./app_calendar_host_busy_confirm_show.mjs";
import { app_calendar_host_busy_problem_line } from "./app_calendar_host_busy_problem_line.mjs";
import { app_calendar_host_busy_minute_read } from "./app_calendar_host_busy_minute_read.mjs";
import { app_calendar_host_busy_screen } from "./app_calendar_host_busy_screen.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { date_today_iso } from "./date_today_iso.mjs";
import { equal } from "./equal.mjs";
import { calendar_day_text } from "./calendar_day_text.mjs";
import { calendar_minute_text } from "./calendar_minute_text.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
import { app_shared_input_style } from "./app_shared_input_style.mjs";
import { html_value_get } from "./html_value_get.mjs";
import { html_text_content_set } from "./html_text_content_set.mjs";
import { app_shared_input_time } from "./app_shared_input_time.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
export function app_calendar_host_busy(area, key, settings) {
  arguments_assert(arguments, 3);
  ('Times the host is busy on one date - an appointment, a trip - when no guest may book, though the weekly free hours say they are free (human, 2026-12-06: "host needs to be able to add items to their calendar - these items would make them unavailable at that time").');
  ('★ ONE QUESTION PER SCREEN, like the rest of the page (human, 2026-12-06: "should be like a wizard - only one step at a time like the rest of the ui"): the list, then the day, then the start, then the end, then a last look and Save. Each has Back at its top, to the screen before it.');
  ("A busy time is an openings_dated row with open false, which the free hours already leave out; it is saved and removed through the dated_save and dated_delete routes, keyed by its day and start minute. Meetings already booked in it stay booked.");
  let today = date_today_iso();
  function range_text(day, start_minute, end_minute) {
    let r =
      calendar_day_text(day) +
      " · " +
      calendar_minute_text(start_minute) +
      " – " +
      calendar_minute_text(end_minute);
    return r;
  }
  let r2 = app_calendar_host_busy_input(
    area,
    today,
    settings,
    range_text,
    key,
    end_show,
  );
  let day_show = property_get(r2, "day_show");
  let list_show = property_get(r2, "list_show");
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
      app_calendar_host_busy_confirm_show(
        day,
        start_minute,
        end_minute,
        end_show,
        area,
        range_text,
        key,
        settings,
        list_show,
      );
    }
    app_shared_button_green(field, "Next", next);
  }
  list_show();
}

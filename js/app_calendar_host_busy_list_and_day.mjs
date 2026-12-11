import { arguments_assert } from "./arguments_assert.mjs";
import { app_calendar_host_busy_screen } from "./app_calendar_host_busy_screen.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { app_shared_text_deemphasized } from "./app_shared_text_deemphasized.mjs";
import { app_calendar_host_busy_groups } from "./app_calendar_host_busy_groups.mjs";
import { app_calendar_host_busy_upcoming } from "./app_calendar_host_busy_upcoming.mjs";
import { equal } from "./equal.mjs";
import { html_div } from "./html_div.mjs";
import { app_calendar_host_busy_remove } from "./app_calendar_host_busy_remove.mjs";
import { app_shared_button_uncolored } from "./app_shared_button_uncolored.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
import { app_shared_input_date } from "./app_shared_input_date.mjs";
import { app_shared_input_style } from "./app_shared_input_style.mjs";
import { app_calendar_host_busy_problem_line } from "./app_calendar_host_busy_problem_line.mjs";
import { html_value_get } from "./html_value_get.mjs";
import { not } from "./not.mjs";
import { html_text_content_set } from "./html_text_content_set.mjs";
import { less_than } from "./less_than.mjs";
import { app_calendar_host_busy_start_show } from "./app_calendar_host_busy_start_show.mjs";
export function app_calendar_host_busy_list_and_day(
  area,
  today,
  settings,
  range_text,
  key,
  after_start_show,
) {
  "The host's busy times step as two screens: the list of busy times still to come, each with Remove, and the screen that asks the first day of a new one, handing on to after_start_show once a day is picked.";
  arguments_assert(arguments, 6);
  function list_show() {
    let field = app_calendar_host_busy_screen("Times you are busy", null, area);
    let about = html_div_text(
      field,
      "Guests can't book a meeting during a busy time. Meetings already booked then stay booked.",
    );
    app_shared_text_deemphasized(about);
    let rows = app_calendar_host_busy_upcoming(today, settings);
    let items = app_calendar_host_busy_groups(rows);
    if (equal(items.length, 0)) {
      let none = html_div_text(field, "No busy times yet.");
      app_shared_text_deemphasized(none);
    }
    for (let item of items) {
      let row = html_div(field);
      let text = range_text(
        item.start_day,
        item.start_minute,
        item.end_day,
        item.end_minute,
      );
      html_div_text(row, text);
      async function remove() {
        let r5 = await app_calendar_host_busy_remove(
          item,
          key,
          settings,
          list_show,
        );
        return r5;
      }
      app_shared_button_uncolored(row, "Remove", remove);
    }
    app_shared_button_green(field, "Add a busy time", day_show);
  }
  function day_show() {
    let field = app_calendar_host_busy_screen(
      "What day are you busy?",
      list_show,
      area,
    );
    let input = app_shared_input_date(field, "Day");
    app_shared_input_style(input);
    let problem = app_calendar_host_busy_problem_line(field);
    function next() {
      let day = html_value_get(input);
      if (not(day)) {
        html_text_content_set(problem, "Pick a day first.");
        return;
      }
      if (less_than(day, today)) {
        html_text_content_set(problem, "Pick today or a day after it.");
        return;
      }
      app_calendar_host_busy_start_show(day, day_show, area, after_start_show);
    }
    app_shared_button_green(field, "Next", next);
  }
  let r = {
    list_show,
    day_show,
  };
  return r;
}

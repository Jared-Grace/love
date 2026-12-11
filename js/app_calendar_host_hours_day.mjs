import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { app_calendar_host_busy_screen } from "./app_calendar_host_busy_screen.mjs";
import { app_shared_input_date } from "./app_shared_input_date.mjs";
import { app_shared_input_style } from "./app_shared_input_style.mjs";
import { app_calendar_host_busy_problem_line } from "./app_calendar_host_busy_problem_line.mjs";
import { html_value_get } from "./html_value_get.mjs";
import { not } from "./not.mjs";
import { html_text_content_set } from "./html_text_content_set.mjs";
import { less_than } from "./less_than.mjs";
import { equal } from "./equal.mjs";
import { calendar_host_openings_current } from "./calendar_host_openings_current.mjs";
import { app_calendar_host_hours_grid } from "./app_calendar_host_hours_grid.mjs";
import { app_calendar_host_hours_save } from "./app_calendar_host_hours_save.mjs";
import { app_shared_toast_saving } from "./app_shared_toast_saving.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
import { app_shared_button_uncolored } from "./app_shared_button_uncolored.mjs";
export function app_calendar_host_hours_day(hours) {
  arguments_assert(arguments, 1);
  ("Asks the day a new set of hours starts, today or later, then either opens the grid for it - starting from the hours already in force that day - or saves it with no hours, for a time away. hours is as ",
    fn_name("app_calendar_host_hours"),
    " builds it.");
  let today = hours.today;
  let field = app_calendar_host_busy_screen(
    "From what day?",
    hours.list_show,
    hours.area,
  );
  let input = app_shared_input_date(field, "Day");
  app_shared_input_style(input);
  let problem = app_calendar_host_busy_problem_line(field);
  function day_read() {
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
  function hours_choose() {
    let day = day_read();
    if (equal(day, null)) {
      return;
    }
    let openings = calendar_host_openings_current(hours.settings, day);
    app_calendar_host_hours_grid(hours, day, openings);
  }
  async function none_choose() {
    let day = day_read();
    if (equal(day, null)) {
      return;
    }
    async function none_save() {
      let r = await app_calendar_host_hours_save(hours, day, []);
      return r;
    }
    await app_shared_toast_saving(none_save);
    hours.list_show();
  }
  app_shared_button_green(field, "Set hours", hours_choose);
  app_shared_button_uncolored(field, "No hours (away)", none_choose);
}
